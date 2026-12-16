import { execFile } from 'node:child_process'
import { access } from 'node:fs/promises'
import { homedir } from 'node:os'
import { posix, win32 } from 'node:path'
import { promisify } from 'node:util'

const execute = promisify(execFile)
const options = { encoding: 'utf8' as const, windowsHide: true, timeout: 5000, maxBuffer: 16 * 1024 }

type RuntimeDependencies = {
  packaged?: boolean
  platform: NodeJS.Platform
  env: NodeJS.ProcessEnv
  home: string
  exists: (path: string) => Promise<boolean>
  run: (command: string, args: string[]) => Promise<string>
}

const defaults: RuntimeDependencies = {
  packaged: Boolean(process.versions.electron && !process.defaultApp),
  platform: process.platform,
  env: process.env,
  home: homedir(),
  exists: (path) => access(path).then(() => true, () => false),
  run: async (command, args) => (await execute(command, args, options)).stdout
}

export class CodexRuntimeError extends Error {
  constructor(result: CodexRuntimeFailure) {
    super('Codex CLI compatibility check failed: ' + result.status)
    this.result = result
  }

  readonly result: CodexRuntimeFailure
  readonly code = 'CODEX_RUNTIME_INCOMPATIBLE'
}

export const minimumCodexVersion = '0.164.0'
type RuntimeSource = 'codex-desktop' | 'chatgpt-desktop' | 'inherited' | 'standalone'
type RuntimeCandidate = { command: string; source: RuntimeSource }
type RuntimeResult = (RuntimeCandidate & { status: 'ready'; version: string }) | CodexRuntimeFailure
type CodexRuntimeFailure = { source: RuntimeSource } & (
  { status: 'outdated'; version: string } | { status: 'missing' | 'unverified'; version?: never }
)

// Resolve afresh on each connection: the desktop updater can replace its runtime
// while Course Companion remains open. Never assume PATH tracks desktop updates.
async function findDesktop(deps: RuntimeDependencies): Promise<RuntimeCandidate | undefined> {
  if (deps.platform === 'win32') {
    try {
      const location = (await deps.run('powershell.exe', ['-NoProfile', '-NonInteractive', '-Command',
        "Get-AppxPackage -Name OpenAI.Codex | Select-Object -First 1 -ExpandProperty InstallLocation"
      ])).trim()
      const candidate = location ? win32.join(location, 'app', 'resources', 'codex.exe') : ''
      if (candidate && await deps.exists(candidate)) return { command: candidate, source: 'codex-desktop' }
    } catch { /* A standalone CLI installation may be the only available runtime. */ }
  }
  if (deps.platform === 'darwin') {
    for (const root of ['/Applications', posix.join(deps.home, 'Applications')]) {
      for (const name of ['Codex.app', 'ChatGPT.app']) {
        const paths = ['codex']
        if (deps.packaged) paths.push('codex-cli/CodexCLI.app/Contents/MacOS/codex', 'codex-cli/bin/codex')
        for (const path of paths) {
          const candidate = posix.join(root, name, 'Contents', 'Resources', path)
          if (await deps.exists(candidate)) {
            return { command: candidate, source: name === 'Codex.app' ? 'codex-desktop' : 'chatgpt-desktop' }
          }
        }
      }
    }
  }
}

// Explorer has no agent-provided CLI path. Only accept a Desktop-managed
// copy matching the installed package or bearing a valid OpenAI signature.
async function windowsDesktopCopy(deps: RuntimeDependencies): Promise<string | undefined> {
  const local = deps.env.LOCALAPPDATA
  if (!local || !win32.isAbsolute(local)) return
  const base = win32.join(local, 'OpenAI', 'Codex', 'bin')
  if (!await deps.exists(base)) return
  try {
    const build = (await deps.run('powershell.exe', ['-NoProfile', '-NonInteractive', '-Command', String.raw`
      $root = Join-Path $env:LOCALAPPDATA 'OpenAI\Codex\bin'
      $package = Get-AppxPackage -Name OpenAI.Codex | Select-Object -First 1
      $hash = $null
      if ($package) {
        $exe = Join-Path $package.InstallLocation 'app\resources\codex.exe'
        try { $hash = (Get-FileHash -LiteralPath $exe -ErrorAction Stop).Hash } catch {}
      }
      foreach ($dir in (Get-ChildItem -LiteralPath $root -Directory | Sort-Object LastWriteTime -Descending | Select-Object -First 4)) {
        $file = Join-Path $dir.FullName 'codex.exe'
        if (!(Test-Path -LiteralPath $file -PathType Leaf)) { continue }
        if ($hash -and (Get-FileHash -LiteralPath $file).Hash -eq $hash) { $dir.Name; break }
        $sig = Get-AuthenticodeSignature -LiteralPath $file
        if ($sig.Status -eq 'Valid' -and $sig.SignerCertificate.Subject -match '^CN="?OpenAI(,| )') { $dir.Name; break }
      }`])).trim()
    if (/^[a-z0-9_-][a-z0-9._-]*$/i.test(build)) return win32.join(base, build, 'codex.exe')
  } catch { /* The standard CLI lookup remains available. */ }
}

async function* runtimeCandidates(deps: RuntimeDependencies): AsyncGenerator<RuntimeCandidate> {
  const desktop = await findDesktop(deps)
  if (desktop) yield desktop

  const inherited = deps.env.CODEX_APP_RUNTIME_CLI_PATH
  if (inherited && (!desktop || win32.relative(desktop.command, inherited) !== '') && await deps.exists(inherited)) {
    yield { command: inherited, source: 'inherited' }
  }
  if (deps.packaged && deps.platform === 'win32') {
    const copy = await windowsDesktopCopy(deps)
    if (copy && copy !== inherited) yield { command: copy, source: 'codex-desktop' }
  }
  yield { command: 'codex', source: 'standalone' }
}

export async function inspectCodexRuntime(deps: RuntimeDependencies = defaults): Promise<RuntimeResult> {
  let blockedDesktop = false
  for await (const { command, source } of runtimeCandidates(deps)) {
    let output: string
    try {
      output = await deps.run(command, ['--version'])
    } catch (error) {
      const code = (error as NodeJS.ErrnoException)?.code
      // A WindowsApps file can exist while Windows refuses to spawn it.
      // Only that denial permits switching away from an installed desktop.
      if (deps.platform === 'win32' && (code === 'EPERM' || code === 'EACCES')
        && (source === 'codex-desktop' || blockedDesktop)) {
        blockedDesktop = true
        continue
      }
      if (source === 'standalone' && code === 'ENOENT') {
        if (blockedDesktop) break
        return { status: 'missing', source }
      }
      return { status: 'unverified', source }
    }
    return checkVersion(output, { command, source })
  }
  return { status: 'unverified', source: 'codex-desktop' }
}

function checkVersion(output: string, { command, source }: RuntimeCandidate): RuntimeResult {
  const match = /^codex-cli ((\d+)\.(\d+)\.\d+(?:[-+][\w.-]+)?)\s*$/m.exec(output)
  if (!match?.[1]) return { status: 'unverified', source }
  const version = match[1]
  const minimumMinor = Number(minimumCodexVersion.split('.')[1])
  if (Number(match[2]) === 0 && Number(match[3]) < minimumMinor) {
    return { status: 'outdated', source, version }
  }
  return { status: 'ready', source, version, command }
}

export async function resolveCodexRuntimeCommand(deps: RuntimeDependencies = defaults): Promise<string> {
  const result = await inspectCodexRuntime(deps)
  if (result.status !== 'ready') throw new CodexRuntimeError(result)
  return result.command
}

export function codexPracticeRecovery(error: unknown): string | undefined {
  if (!(error instanceof CodexRuntimeError)) return undefined
  const { status, source, version } = error.result
  const application = source === 'chatgpt-desktop' ? 'ChatGPT' : 'Codex'
  if (status === 'missing') {
    return 'Chưa tìm thấy Codex để mở phần thực hành. Bạn hãy nhờ Codex trong cuộc trò chuyện thiết lập khóa học hướng dẫn cài bản phù hợp, rồi quay lại thử.'
  }
  if (status === 'outdated') {
    const nextStep = source === 'standalone' || source === 'inherited'
      ? 'Bạn hãy nhờ Codex trong cuộc trò chuyện thiết lập khóa học cập nhật đúng bản đang dùng'
      : `Bạn hãy cập nhật ứng dụng ${application}`
    return `Course Companion đang dùng Codex CLI ${version} để kết nối với Codex. Phần thực hành cần phiên bản ${minimumCodexVersion} trở lên. ${nextStep}, rồi quay lại thử.`
  }
  return 'Course Companion chưa kiểm tra được phiên bản Codex để mở phần thực hành. Bạn hãy nhờ Codex trong cuộc trò chuyện thiết lập khóa học kiểm tra lại, rồi quay lại thử.'
}
