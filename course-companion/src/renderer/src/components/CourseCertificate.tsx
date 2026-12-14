import { useCallback, useEffect, useId, useMemo, useRef, useState, type FormEvent } from 'react'
import type { LearnerProgress } from '../../../../shared/contracts'
import '@fontsource-variable/dancing-script'
import '@fontsource-variable/playpen-sans'
import teacherImage from '../assets/teacher-triet.png'
import './course-certificate.css'

const CERT_WIDTH = 1600
const CERT_HEIGHT = 1130
const CERT_GOLD = '#ffd666'
const CERT_FONT = '"Be Vietnam Pro", system-ui, sans-serif'

const SPARKLES = Array.from({ length: 26 }, (_, index) => {
  const left = ((index * 37.3 + 11) % 94) + 3
  const top = ((index * 53.7 + 7) % 90) + 5
  const delay = ((index * 0.43) % 2.8).toFixed(2)
  const size = 3 + ((index * 1.9) % 5)
  return { id: index, left: `${left.toFixed(1)}%`, top: `${top.toFixed(1)}%`, delay: `${delay}s`, size: `${size.toFixed(1)}px` }
})

type CertificateDateProgress = Pick<
  LearnerProgress,
  'courseRunId' | 'moduleFourPublication' | 'practiceCompletions'
>

function resolveCourseCompletionDate(
  progress: CertificateDateProgress,
  fallbackNow: Date = new Date()
): Date {
  if (progress.moduleFourPublication?.courseRunId === progress.courseRunId) {
    const parsed = new Date(progress.moduleFourPublication.checkedAt)
    if (!Number.isNaN(parsed.getTime())) return parsed
  }
  const releaseReceipt = [...progress.practiceCompletions]
    .reverse()
    .find((receipt) =>
      receipt.courseRunId === progress.courseRunId
      && receipt.practiceId === 'm4-portfolio-release'
      && receipt.practiceVersion === '1.0.0'
      && receipt.destination.sceneId === 'module-4-complete'
    )
  if (releaseReceipt) {
    const parsed = new Date(releaseReceipt.completedAt)
    if (!Number.isNaN(parsed.getTime())) return parsed
  }
  return fallbackNow
}

function formatVietnameseCompletionDate(date: Date): string {
  return `Ngày ${date.getDate()} tháng ${date.getMonth() + 1} năm ${date.getFullYear()}`
}

function cleanLearnerName(raw: string): string {
  return raw.replace(/\s+/g, ' ').trim()
}

function slugifyName(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

function traceRoundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
): void {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.arcTo(x + w, y, x + w, y + h, r)
  ctx.arcTo(x + w, y + h, x, y + h, r)
  ctx.arcTo(x, y + h, x, y, r)
  ctx.arcTo(x, y, x + w, y, r)
  ctx.closePath()
}

function drawSpacedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  spacing: number
): void {
  const chars = [...text]
  const widths = chars.map((char) => ctx.measureText(char).width)
  const total = widths.reduce((sum, width) => sum + width, 0) + spacing * Math.max(0, chars.length - 1)
  let cx = x - total / 2
  const previousAlign = ctx.textAlign
  ctx.textAlign = 'left'
  chars.forEach((char, index) => {
    ctx.fillText(char, cx, y)
    cx += widths[index]! + spacing
  })
  ctx.textAlign = previousAlign
}

function wrapCertificateLines(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const words = text.split(' ')
  const lines: string[] = []
  let line = ''
  for (const word of words) {
    const candidate = line ? `${line} ${word}` : word
    if (ctx.measureText(candidate).width > maxWidth && line) {
      lines.push(line)
      line = word
    } else {
      line = candidate
    }
  }
  if (line) lines.push(line)
  return lines
}

function drawCertificateCanvas(
  ctx: CanvasRenderingContext2D,
  learnerName: string,
  dateText: string,
  sealImg: HTMLImageElement | null
): void {
  ctx.clearRect(0, 0, CERT_WIDTH, CERT_HEIGHT)
  ctx.textBaseline = 'alphabetic'
  ctx.textAlign = 'center'

  const bg = ctx.createRadialGradient(
    CERT_WIDTH / 2,
    CERT_HEIGHT * 0.42,
    80,
    CERT_WIDTH / 2,
    CERT_HEIGHT / 2,
    CERT_WIDTH * 0.75
  )
  bg.addColorStop(0, '#1a1609')
  bg.addColorStop(1, '#050505')
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, CERT_WIDTH, CERT_HEIGHT)

  ctx.strokeStyle = CERT_GOLD
  ctx.lineWidth = 4
  traceRoundRect(ctx, 48, 48, CERT_WIDTH - 96, CERT_HEIGHT - 96, 28)
  ctx.stroke()
  ctx.globalAlpha = 0.45
  ctx.lineWidth = 1.5
  traceRoundRect(ctx, 72, 72, CERT_WIDTH - 144, CERT_HEIGHT - 144, 18)
  ctx.stroke()
  ctx.globalAlpha = 1

  ctx.fillStyle = CERT_GOLD
  ctx.font = `700 26px ${CERT_FONT}`
  drawSpacedText(ctx, 'VIBECODE WITH TRIẾT', CERT_WIDTH / 2, 200, 10)

  ctx.fillStyle = '#fff'
  ctx.font = `800 72px ${CERT_FONT}`
  ctx.fillText('CHỨNG NHẬN HOÀN THÀNH', CERT_WIDTH / 2, 300)

  ctx.fillStyle = 'rgba(255,255,255,.65)'
  ctx.font = `400 30px ${CERT_FONT}`
  ctx.fillText('Chứng nhận này được trao cho', CERT_WIDTH / 2, 390)

  let fontSize = 104
  const maxNameWidth = 1240
  const displayName = learnerName || 'Tên của bạn'
  ctx.font = `700 ${fontSize}px ${CERT_FONT}`
  while (ctx.measureText(displayName).width > maxNameWidth && fontSize > 48) {
    fontSize -= 4
    ctx.font = `700 ${fontSize}px ${CERT_FONT}`
  }
  ctx.fillStyle = learnerName ? CERT_GOLD : 'rgba(255,214,102,.28)'
  ctx.fillText(displayName, CERT_WIDTH / 2, 530)

  const lineGrad = ctx.createLinearGradient(CERT_WIDTH / 2 - 520, 0, CERT_WIDTH / 2 + 520, 0)
  lineGrad.addColorStop(0, 'rgba(255,214,102,0)')
  lineGrad.addColorStop(0.5, 'rgba(255,214,102,.9)')
  lineGrad.addColorStop(1, 'rgba(255,214,102,0)')
  ctx.fillStyle = lineGrad
  ctx.fillRect(CERT_WIDTH / 2 - 520, 572, 1040, 2)

  ctx.fillStyle = 'rgba(255,255,255,.82)'
  ctx.font = `400 32px ${CERT_FONT}`
  const description = 'đã hoàn thành khoá học vibecoding và có khả năng tự vibecode một website từ đầu đến cuối!'
  wrapCertificateLines(ctx, description, 1040).forEach((line, index) => {
    ctx.fillText(line, CERT_WIDTH / 2, 650 + index * 48)
  })

  const sealY = 880
  ctx.save()
  ctx.beginPath()
  ctx.arc(CERT_WIDTH / 2, sealY, 68, 0, Math.PI * 2)
  const sealBg = ctx.createRadialGradient(CERT_WIDTH / 2, sealY - 14, 6, CERT_WIDTH / 2, sealY, 68)
  sealBg.addColorStop(0, 'rgba(255, 214, 102, .18)')
  sealBg.addColorStop(1, 'rgba(12, 10, 5, .94)')
  ctx.fillStyle = sealBg
  ctx.fill()
  if (sealImg && sealImg.complete && sealImg.naturalWidth > 0) {
    ctx.clip()
    const previousSmoothing = ctx.imageSmoothingEnabled
    ctx.imageSmoothingEnabled = false
    ctx.drawImage(sealImg, 236, 36, 616, 616, CERT_WIDTH / 2 - 68, sealY - 68, 136, 136)
    ctx.imageSmoothingEnabled = previousSmoothing
  }
  ctx.restore()
  ctx.strokeStyle = CERT_GOLD
  ctx.lineWidth = 3
  ctx.beginPath()
  ctx.arc(CERT_WIDTH / 2, sealY, 70, 0, Math.PI * 2)
  ctx.stroke()
  ctx.globalAlpha = 0.4
  ctx.lineWidth = 1.5
  ctx.beginPath()
  ctx.arc(CERT_WIDTH / 2, sealY, 82, 0, Math.PI * 2)
  ctx.stroke()
  ctx.globalAlpha = 1

  const colY = 900
  const leftX = 380
  const rightX = CERT_WIDTH - 380
  ctx.fillStyle = '#fff'
  ctx.font = `600 32px ${CERT_FONT}`
  ctx.fillText(dateText, leftX, colY)
  ctx.font = `italic 600 46px ${CERT_FONT}`
  ctx.fillText('Triết', rightX, colY)

  ctx.fillStyle = 'rgba(255,255,255,.3)'
  ctx.fillRect(leftX - 190, colY + 26, 380, 1.5)
  ctx.fillRect(rightX - 190, colY + 26, 380, 1.5)

  ctx.fillStyle = 'rgba(255,255,255,.55)'
  ctx.font = `700 18px ${CERT_FONT}`
  drawSpacedText(ctx, 'NGÀY HOÀN THÀNH', leftX, colY + 66, 4)
  drawSpacedText(ctx, 'NGƯỜI HƯỚNG DẪN', rightX, colY + 66, 4)
}

// Keep each word intact so the handwriting joins correctly as the lines wrap.
function letterWords(text: string, startMs: number, durationMs: number) {
  const words = text.split(' ')
  return words.map((word, index) => (
    <span key={index} style={{ animationDelay: `${startMs + durationMs * index / words.length}ms` }}>
      {index > 0 ? ' ' : ''}{word}
    </span>
  ))
}

export function CourseCertificate({ progress }: { progress: CertificateDateProgress }) {
  const [stage, setStage] = useState<'celebrate' | 'claim'>('celebrate')
  const [letterFinished, setLetterFinished] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [rawName, setRawName] = useState('')
  const [statusMessage, setStatusMessage] = useState('')
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const nameInputRef = useRef<HTMLInputElement>(null)
  const toClaimRef = useRef<HTMLButtonElement>(null)
  const sealImgRef = useRef<HTMLImageElement | null>(null)
  const nameInputId = useId()
  const hintId = useId()
  const celebrateTitleId = useId()
  const claimTitleId = useId()

  const cleanedName = useMemo(() => cleanLearnerName(rawName), [rawName])
  const completionDateText = useMemo(
    () => formatVietnameseCompletionDate(resolveCourseCompletionDate(progress)),
    [progress]
  )

  const renderCanvas = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    drawCertificateCanvas(ctx, cleanedName, completionDateText, sealImgRef.current)
  }, [cleanedName, completionDateText])

  useEffect(() => {
    const img = new Image()
    img.src = teacherImage
    sealImgRef.current = img
    const handleLoad = () => renderCanvas()
    img.addEventListener('load', handleLoad)
    return () => img.removeEventListener('load', handleLoad)
  }, [renderCanvas])

  useEffect(() => {
    if (stage !== 'claim') return
    const frame = requestAnimationFrame(renderCanvas)
    return () => cancelAnimationFrame(frame)
  }, [stage, renderCanvas])

  useEffect(() => {
    if (stage !== 'claim' || !document.fonts) return
    let active = true
    void Promise.all([
      document.fonts.load(`400 30px ${CERT_FONT}`),
      document.fonts.load(`600 30px ${CERT_FONT}`),
      document.fonts.load(`700 30px ${CERT_FONT}`),
      document.fonts.load(`800 30px ${CERT_FONT}`)
    ]).then(() => {
      if (active) renderCanvas()
    }).catch(() => undefined)
    return () => { active = false }
  }, [stage, renderCanvas])

  const openClaimStage = () => {
    setStage('claim')
    requestAnimationFrame(() => nameInputRef.current?.focus())
  }

  const returnToCelebrateStage = () => {
    setStage('celebrate')
    requestAnimationFrame(() => toClaimRef.current?.focus({ preventScroll: true }))
  }

  const handleDownload = (event: FormEvent) => {
    event.preventDefault()
    if (!cleanedName) {
      nameInputRef.current?.focus()
      return
    }
    renderCanvas()
    const canvas = canvasRef.current
    if (!canvas) {
      setStatusMessage('Chưa tạo được ảnh. Bạn thử lại nhé.')
      return
    }
    canvas.toBlob((blob) => {
      if (!blob) {
        setStatusMessage('Chưa tạo được ảnh. Bạn thử lại nhé.')
        return
      }
      const url = URL.createObjectURL(blob)
      const anchor = document.createElement('a')
      const suffix = slugifyName(cleanedName)
      anchor.href = url
      anchor.download = `chung-nhan-vibecode-with-triet${suffix ? `-${suffix}` : ''}.png`
      document.body.appendChild(anchor)
      anchor.click()
      anchor.remove()
      window.setTimeout(() => URL.revokeObjectURL(url), 1000)
      setStatusMessage('Đã tải chứng nhận về máy.')
    }, 'image/png')
  }

  if (stage === 'celebrate') {
    return (
      <section
        className="course-cert-stage course-cert-celebrate"
        data-writing={!letterFinished}
        aria-labelledby={celebrateTitleId}
      >
        {!letterFinished && (
          <button
            type="button"
            className="course-cert-skip"
            aria-label="Hiện toàn bộ thư"
            onClick={() => setLetterFinished(true)}
          />
        )}
        <div className="course-cert-sparkles" aria-hidden="true">
          {SPARKLES.map((sparkle) => (
            <span
              key={sparkle.id}
              style={{
                left: sparkle.left,
                top: sparkle.top,
                width: sparkle.size,
                height: sparkle.size,
                animationDelay: sparkle.delay
              }}
            />
          ))}
        </div>
        <div className="course-cert-celebrate__inner">
          <div className="course-cert-celebrate__seal course-cert-reveal course-cert-reveal--1" aria-hidden="true">
            <img src={teacherImage} alt="" />
          </div>
          <p className="course-cert-celebrate__eyebrow course-cert-reveal course-cert-reveal--2">
            VIBECODE WITH TRIẾT
          </p>
          <h1 className="course-cert-celebrate__title course-cert-reveal course-cert-reveal--3" id={celebrateTitleId}>
            Chúc mừng bạn đã hoàn thành <em>khóa học</em>!
          </h1>
          <div className="course-cert-letter">
            <p>{letterWords('Vậy là chúng ta đã cùng nhau hoàn thành hết chặng đường của khoá học. Cảm ơn bạn đã kiên nhẫn đồng hành cùng mình.', 1500, 2300)}</p>
            <p>
              {letterWords('Những kỹ năng bạn học trong khoá có thể giúp bạn tạo bất kỳ dạng website nào mình muốn,', 4100, 1600)}{' '}
              <strong>{letterWords('không chỉ mỗi portfolio.', 5700, 500)}</strong>
            </p>
            <p>{letterWords('Chúc bạn sẽ sử dụng những kiến thức đã học được trong khoá để tạo nên những website thật đẹp, nhớ tránh xa AI slop nhen!', 6500, 2200)}</p>
            <p className="course-cert-signature" onAnimationEnd={() => setLetterFinished(true)}>Triết</p>
          </div>
          <div className="course-cert-claim-action">
            <button
              ref={toClaimRef}
              className="course-cert-btn course-cert-btn--primary"
              type="button"
              onClick={openClaimStage}
            >
              Nhận chứng nhận
            </button>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="course-cert-stage" aria-labelledby={claimTitleId}>
      <div className="course-cert-claim">
        <form className="course-cert-panel course-cert-form course-cert-reveal course-cert-reveal--a" onSubmit={handleDownload} noValidate>
          <p className="course-cert-form__eyebrow">CHỨNG NHẬN</p>
          <h2 className="course-cert-form__title" id={claimTitleId}>Điền tên để nhận chứng nhận</h2>
          <div className="course-cert-field">
            <label htmlFor={nameInputId}>Tên của bạn</label>
            <input
              ref={nameInputRef}
              id={nameInputId}
              name="learner-name"
              type="text"
              autoComplete="name"
              maxLength={60}
              placeholder="Ví dụ: Nguyễn Thị Lan"
              aria-describedby={hintId}
              value={rawName}
              onChange={(event) => {
                setRawName(event.target.value)
                setStatusMessage('')
              }}
            />
            <p className="course-cert-field__hint" id={hintId}>
              Tên này sẽ hiện trên chứng nhận. Chứng nhận xem trước sẽ đổi ngay khi bạn gõ.
            </p>
          </div>
          <div className="course-cert-form__actions">
            <button
              className="course-cert-btn course-cert-btn--primary"
              type="submit"
              disabled={cleanedName.length === 0}
            >
              Tải chứng nhận
            </button>
            <button
              className="course-cert-btn course-cert-btn--ghost"
              type="button"
              onClick={returnToCelebrateStage}
            >
              Quay lại trang trước
            </button>
          </div>
          <p className="course-cert-status" role="status" aria-live="polite">{statusMessage}</p>
        </form>
        <div className="course-cert-panel course-cert-preview course-cert-reveal course-cert-reveal--b">
          <canvas
            ref={canvasRef}
            width={CERT_WIDTH}
            height={CERT_HEIGHT}
            role="img"
            aria-label="Xem trước chứng nhận hoàn thành khóa học Vibecode with Triết"
          />
        </div>
      </div>
    </section>
  )
}
