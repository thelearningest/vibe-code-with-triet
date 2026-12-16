import { useEffect, useId, useRef, useState } from 'react'
import type { CourseCompanionApi, PracticeWorkspaceView } from '../../../../shared/contracts'
import { PracticeReviewElapsed } from './PracticeReviewElapsed'

type Props = {
  workspace: PracticeWorkspaceView
  api?: CourseCompanionApi
  disabled: boolean
  onWorkspaceChange: (workspace: PracticeWorkspaceView) => void
  onBusyChange: (busy: boolean) => void
}

export function PlanningSubmitAction({ workspace, api, disabled, onWorkspaceChange, onBusyChange }: Props) {
  const description = useId()
  const pending = useRef(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [blocked, setBlocked] = useState(false)
  const notice = useRef<HTMLParagraphElement>(null)
  const files = workspace.portfolioPackage
  const issue = files?.issues[0] ?? (files?.unexpectedPaths.length
    ? 'Ngoài phạm vi: ' + files.unexpectedPaths[0] : 'Hãy kiểm tra và lưu đủ sáu tệp.')
  const message = blocked && !files?.ready ? 'Chưa nộp được bài. ' + issue : error
  useEffect(() => {
    if (!message) return
    notice.current?.focus({ preventScroll: true })
    notice.current?.scrollIntoView({ block: 'nearest', behavior: 'instant' })
  }, [message])
  const active = workspace.activePractice
  if (!active || (workspace.review?.status === 'passed' && workspace.review.canReturn)) return null

  const submit = async () => {
    if (!api?.approvePortfolioPackage || pending.current || disabled) return
    pending.current = true
    setBusy(true)
    onBusyChange(true)
    setError('')
    setBlocked(false)
    try {
      const fresh = await api.loadPracticeWorkspace()
      const current = fresh.activePractice
      const updated = fresh.portfolioPackage
      onWorkspaceChange(fresh)
      if (fresh.error) return setError(fresh.error)
      if (current?.runId !== active.runId || current.generation !== active.generation
        || current.practiceId !== 'm2-portfolio-planning' || current.practiceVersion !== active.practiceVersion
        || fresh.phase !== 'active' || !fresh.review?.canReview || updated?.kind !== 'planning') {
        return setError('Bài thực hành đã thay đổi. Hãy mở lại bài lập kế hoạch trong Module 2.')
      }
      if (fresh.review.status === 'passed' && fresh.review.canReturn) return
      if (!updated.ready) return setBlocked(true)
      if (!updated.sourceDigest || fresh.review.status === 'reviewing') {
        return setError('Chưa thể xác nhận phiên bản hiện tại. Hãy đợi quá trình kiểm tra kết thúc rồi nộp lại.')
      }
      const loaded = await api.loadProgress()
      if (loaded.status !== 'returning' && loaded.status !== 'recovered') {
        return setError('Chưa đọc được tiến độ. Hãy mở lại khóa học rồi nộp bài.')
      }
      const confirmed = await api.approvePortfolioPackage({
        runId: current.runId, generation: current.generation, practiceId: current.practiceId,
        practiceVersion: current.practiceVersion, courseRunId: loaded.progress.courseRunId,
        sourceDigest: updated.sourceDigest, approvePrd: true, approvePlan: true
      })
      onWorkspaceChange(confirmed)
      if (confirmed.activePractice?.runId !== current.runId || confirmed.activePractice.generation !== current.generation
        || !confirmed.portfolioPackage?.approved || confirmed.portfolioPackage.sourceDigest !== updated.sourceDigest) {
        return setError('Tài liệu đã thay đổi. Hãy xem lại PRD và kế hoạch rồi nộp bài.')
      }
      const reviewed = await api.reviewPractice()
      if ('error' in reviewed) setError(reviewed.error.message)
      else onWorkspaceChange(reviewed.workspace)
    } catch {
      setError('Chưa thể kiểm tra bài. Hãy kiểm tra các tệp trong thư mục portfolio, lưu lại rồi bấm “Nộp bài”.')
    } finally {
      pending.current = false
      setBusy(false)
      onBusyChange(false)
    }
  }

  return <>
    <p id={description}>Bấm “Nộp bài” để xác nhận bạn đã đọc và duyệt PRD cùng kế hoạch triển khai hiện tại.</p>
    <button type="button" className={'pixel-review-primary' + (busy ? ' is-busy' : '')}
      aria-describedby={description} aria-busy={busy}
      disabled={disabled || busy || workspace.review?.status === 'reviewing' || !api?.approvePortfolioPackage} onClick={() => void submit()}>
      {busy ? <><span className="pixel-review-spinner" aria-hidden="true" />Đang kiểm tra bài…<PracticeReviewElapsed /></> : 'Nộp bài'}
    </button>
    {message ? <p ref={notice} tabIndex={-1} role="alert" className="practice-package-notice">{message}</p> : null}
  </>
}
