import { useId, useRef, useState, type FormEvent, type ReactNode } from 'react'
import type { CourseCompanionApi, LearnerProgress, PublishedPortfolioCheckResult } from '../../../../shared/contracts'
import publishVideo from '../assets/lesson-visuals/module-4/vercel-portfolio-captioned.mp4'
import teacherImage from '../assets/teacher-triet.png'
import './github-practice-guide.css'
import './portfolio-publish-guide.css'
import { ExternalLink } from './ExternalLink'
import {
  publishApprovalText, publishCheckErrorMessage, publishCheckLines, publishInvalidLinkMessage,
  publishRecheckFailedMessage, publishStepText, publishStepTitles, publishSubmitErrorMessage
} from './portfolio-publish-copy'

type GuideApi = Pick<CourseCompanionApi, 'checkPublishedPortfolio' | 'completeModuleFourPublication'>
type StepNumber = 1 | 2 | 3 | 4
type CheckState = { link: string; result: PublishedPortfolioCheckResult } | { link: string; result: 'error' } | null
const stepNumbers: readonly StepNumber[] = [1, 2, 3, 4]

function Step({ number, open, done, onToggle, children }: {
  number: StepNumber
  open: boolean
  done: boolean
  onToggle: () => void
  children: ReactNode
}) {
  const bodyId = useId()
  return (
    <li className={`github-practice-step${open ? ' is-open' : ''}${done ? ' is-done' : ''}`} data-publish-step={number}>
      <button type="button" className="github-practice-step__head" aria-expanded={open} aria-controls={bodyId} onClick={onToggle}>
        <span className="github-practice-step__number" aria-hidden="true">{done ? '✓' : number}</span>
        <span className="github-practice-step__title">{publishStepTitles[number - 1]}</span>
        <span className="github-practice-step__tag">{done ? 'Xong' : open ? 'Đang làm' : ''}</span>
      </button>
      <div className="github-practice-step__body" id={bodyId} hidden={!open}>{children}</div>
    </li>
  )
}

/**
 * Module 4 practice page. The learner publishes the portfolio on their own, pastes the link, and the
 * app checks it from outside. Submitting asks the main process to check again and complete Module 4.
 */
export function PortfolioPublishGuide({ dialogue, savedUrl, onCompleted, api }: {
  dialogue: string
  /** Link already saved for this course run, for example when the learner reviews this page. */
  savedUrl?: string
  onCompleted: (progress: LearnerProgress) => void
  api?: GuideApi
}) {
  const [open, setOpen] = useState<StepNumber | 0>(savedUrl ? 0 : 1)
  const [manualDone, setManualDone] = useState<ReadonlySet<StepNumber>>(() => new Set(savedUrl ? [1, 2] : []))
  const [link, setLink] = useState(savedUrl ?? '')
  const [checking, setChecking] = useState(false)
  const [checked, setChecked] = useState<CheckState>(null)
  const [approved, setApproved] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const dialog = useRef<HTMLDialogElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const videoButton = useRef<HTMLButtonElement>(null)
  const linkId = useId()
  const resultId = useId()

  const result = checked && checked.link === link ? checked.result : null
  const passed = Boolean(savedUrl && link === savedUrl) || (result !== null && result !== 'error' && result.status === 'checked' && result.passed)
  const done = new Set<StepNumber>(manualDone)
  if (passed) done.add(3)
  if (savedUrl) done.add(4)

  const focusStep = (step: StepNumber) => requestAnimationFrame(() => document
    .querySelector<HTMLButtonElement>(`[data-publish-step="${step}"] .github-practice-step__head`)?.focus())
  const openFirstUnfinished = (finished: ReadonlySet<StepNumber>) => {
    const following = stepNumbers.find((item) => !finished.has(item)) ?? 4
    setOpen(following)
    // The finished step closes, so keyboard focus moves to the step that opens next.
    focusStep(following)
  }
  const markDone = (step: StepNumber) => {
    const next = new Set(manualDone).add(step)
    setManualDone(next)
    openFirstUnfinished(new Set([...next, ...(passed ? [3 as const] : [])]))
  }
  const toggle = (step: StepNumber) => setOpen((current) => current === step ? 0 : step)

  const check = async (event: FormEvent) => {
    event.preventDefault()
    if (!link.trim() || checking || submitting) return
    const checkedLink = link
    setChecking(true)
    setChecked(null)
    setApproved(false)
    setSubmitError('')
    try {
      const outcome = api ? await api.checkPublishedPortfolio(checkedLink) : null
      setChecked({ link: checkedLink, result: outcome ?? 'error' })
      if (outcome?.status === 'checked' && outcome.passed) {
        // Submitting needs only a passed link, so a pass opens step 4 even if steps 1 and 2 were skipped.
        setOpen(4)
        focusStep(4)
      }
    } catch {
      setChecked({ link: checkedLink, result: 'error' })
    } finally {
      setChecking(false)
    }
  }

  const submit = async () => {
    if (!passed || !approved || submitting || savedUrl || !api) return
    setSubmitting(true)
    setSubmitError('')
    try {
      const outcome = await api.completeModuleFourPublication(link, approved)
      if (outcome.status === 'completed') {
        onCompleted(outcome.progress)
        return
      }
      if (outcome.status === 'not-passed') {
        setChecked({ link, result: outcome.check })
        setApproved(false)
        setSubmitError(publishRecheckFailedMessage)
        setOpen(3)
        return
      }
      setSubmitError(publishSubmitErrorMessage)
    } catch {
      setSubmitError(publishSubmitErrorMessage)
    } finally {
      setSubmitting(false)
    }
  }

  const lines = result && result !== 'error' && result.status === 'checked' ? publishCheckLines(result) : []
  const fieldMessage = result === 'error' ? publishCheckErrorMessage
    : result?.status === 'invalid-link' ? publishInvalidLinkMessage : ''

  return (
    <section className="github-practice portfolio-publish" aria-labelledby="portfolioPublishTitle">
      <h1 id="portfolioPublishTitle">Đưa portfolio lên mạng</h1>

      <section className="portfolio-publish__teacher" aria-label="Lời nhắn của Triết">
        <img src={teacherImage} alt="" />
        <span className="portfolio-publish__who">Triết</span>
        <div className="portfolio-publish__says">
          {dialogue.split('\n\n').map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
        <div className="portfolio-publish__teacher-actions">
          <button ref={videoButton} type="button" className="github-practice__button" onClick={() => dialog.current?.showModal()}>
            Xem lại video hướng dẫn
          </button>
        </div>
      </section>

      <div className="github-practice__progress">
        <div className="github-practice__bar" aria-hidden="true"><i style={{ width: `${(done.size / 4) * 100}%` }} /></div>
        <span>{done.size}/4 bước</span>
      </div>

      <ol className="github-practice__steps">
        <Step number={1} open={open === 1} done={done.has(1)} onToggle={() => toggle(1)}>
          <p>{publishStepText[0]}</p>
          <div className="github-practice__actions">
            <ExternalLink className="github-practice__button" href="https://vercel.com/new">Mở Vercel</ExternalLink>
            <button type="button" className="github-practice__button is-primary" onClick={() => markDone(1)}>Đã publish xong</button>
          </div>
        </Step>

        <Step number={2} open={open === 2} done={done.has(2)} onToggle={() => toggle(2)}>
          <p>{publishStepText[1]}</p>
          <div className="github-practice__actions">
            <button type="button" className="github-practice__button is-primary" onClick={() => markDone(2)}>Đã kiểm tra xong</button>
          </div>
        </Step>

        <Step number={3} open={open === 3} done={done.has(3)} onToggle={() => toggle(3)}>
          <p>{publishStepText[2]}</p>
          <form className="github-practice__field" noValidate onSubmit={(event) => void check(event)}>
            <label htmlFor={linkId}>Link portfolio đã publish</label>
            <div>
              <input
                id={linkId}
                type="url"
                inputMode="url"
                autoComplete="off"
                spellCheck={false}
                placeholder="https://"
                value={link}
                readOnly={Boolean(savedUrl)}
                aria-invalid={Boolean(fieldMessage)}
                aria-describedby={resultId}
                onChange={(event) => {
                  setLink(event.target.value)
                  setApproved(false)
                  setSubmitError('')
                }}
              />
              {savedUrl ? null : (
                <button type="submit" className="github-practice__button is-primary" disabled={!link.trim() || checking || submitting}>
                  {checking ? 'Đang kiểm tra…' : 'Kiểm tra link'}
                </button>
              )}
            </div>
          </form>
          <p className={`github-practice__result${fieldMessage ? ' is-error' : ''}`} id={resultId} aria-live="polite">
            {checking ? <><span className="github-practice__spinner" aria-hidden="true" />Đang mở link từ bên ngoài…</> : fieldMessage}
          </p>
          {lines.length ? (
            <ul className="portfolio-publish__checks" aria-label="Kết quả kiểm tra">
              {lines.map((line) => (
                <li key={line.id} data-result={line.result}>
                  <b>{line.label}</b>
                  {line.detail ? <p>{line.detail}</p> : null}
                </li>
              ))}
            </ul>
          ) : null}
        </Step>

        <Step number={4} open={open === 4} done={done.has(4)} onToggle={() => toggle(4)}>
          <p>{publishStepText[3]}</p>
          {passed ? null : <p className="github-practice__status">Hoàn thành bước 3 trước khi nộp bài.</p>}
          <label className="portfolio-publish__approval">
            <input
              type="checkbox"
              checked={approved || Boolean(savedUrl)}
              disabled={!passed || submitting || Boolean(savedUrl)}
              onChange={(event) => setApproved(event.target.checked)}
            />
            <span>{publishApprovalText}</span>
          </label>
          {savedUrl ? null : (
            <div className="github-practice__actions">
              <button
                type="button"
                className="github-practice__button is-primary"
                aria-busy={submitting}
                disabled={!passed || !approved || submitting || !api}
                onClick={() => void submit()}
              >
                {submitting ? 'Đang kiểm tra website…' : 'Chấp nhận portfolio trên mạng và nộp bài'}
              </button>
            </div>
          )}
          {submitError ? <p className="github-practice__result is-error" role="alert">{submitError}</p> : null}
        </Step>
      </ol>

      <dialog
        ref={dialog}
        className="portfolio-publish__video"
        aria-label="Video hướng dẫn đưa portfolio lên Vercel"
        onClose={() => { video.current?.pause(); videoButton.current?.focus() }}
      >
        <header>
          <h2>Video hướng dẫn đưa portfolio lên Vercel</h2>
          <button type="button" className="github-practice__button" onClick={() => dialog.current?.close()}>Đóng</button>
        </header>
        <video
          ref={video}
          src={publishVideo}
          controls
          playsInline
          preload="metadata"
          aria-label="Video hướng dẫn đưa portfolio lên Vercel, có phụ đề tiếng Việt"
        />
      </dialog>
    </section>
  )
}
