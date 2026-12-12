import type { LearnerProgress, ModuleFourPublicationResult, ProgressLoadResult, PublishedPortfolioCheckResult } from '../../shared/contracts'
import type { PublicPortfolioUrlVerifier } from './public-portfolio-url'

export async function checkPublishedPortfolio(
  link: string,
  verifier: Pick<PublicPortfolioUrlVerifier, 'verify'>
): Promise<PublishedPortfolioCheckResult> {
  const observation = await verifier.verify(link.trim())
  if (observation.error === 'invalid-public-url' || observation.error === 'non-public-destination') {
    return { status: 'invalid-link' }
  }
  const passed = observation.reachable && Boolean(observation.finalUrl)
  return {
    status: 'checked', url: observation.finalUrl ?? observation.url, checkedAt: observation.checkedAt, passed,
    publicAccess: passed ? { status: 'passed' } : {
      status: 'failed', reason: observation.error === 'authentication-required' ? 'needs-login' : 'unreachable'
    }
  }
}

export type ModuleFourPublicationDependencies = {
  check: (link: string) => Promise<PublishedPortfolioCheckResult>
  progress: {
    load: () => Promise<ProgressLoadResult>
    recordModuleFourPublication: (courseRunId: string, url: string, checkedAt: string) => Promise<LearnerProgress>
  }
}

/**
 * "Chấp nhận portfolio trên mạng và nộp bài" on the Module 4 practice page. The link is checked again
 * here rather than trusting the page's earlier result, and nothing is saved unless the link opens.
 */
export async function completeModuleFourPublication(link: unknown, approved: unknown, deps: ModuleFourPublicationDependencies):
  Promise<ModuleFourPublicationResult> {
  if (approved !== true) return { status: 'unavailable' }
  if (typeof link !== 'string' || link.length > 2048) return { status: 'not-passed', check: { status: 'invalid-link' } }
  try {
    const loaded = await deps.progress.load()
    if (loaded.status !== 'returning' && loaded.status !== 'recovered') return { status: 'unavailable' }
    const check = await deps.check(link)
    if (check.status !== 'checked' || !check.passed) return { status: 'not-passed', check }
    const progress = await deps.progress.recordModuleFourPublication(loaded.progress.courseRunId, check.url, check.checkedAt)
    return { status: 'completed', progress, check }
  } catch {
    return { status: 'unavailable' }
  }
}
