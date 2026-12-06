import { useState, type ReactNode } from 'react'
import portrait from '../assets/teacher-triet.png'
import { DraftSite } from './PortfolioBuildGuide'
import { PracticeStartPrompt } from './PracticeStartPrompt'
import type { Introduction } from './practice-introduction-copy'
import './portfolio-planning-guide.css'
import './portfolio-build-guide.css'
import './portfolio-release-guide.css'

// Mirrors the Module 3 guide: one illustrated window, one tab per Practice step.
const scenes = [
  ['Đưa lên Vercel', 'Codex / Portfolio'],
  ['Kiểm tra website', 'Trình duyệt / Vercel'],
  ['Nộp bài', 'Course Companion / Practice']
] as const

export function PortfolioReleaseGuide({ introduction, controls, prompt }: {
  introduction: Introduction
  controls: ReactNode
  prompt?: string
}) {
  const [step, setStep] = useState(0)
  const previousScene = scenes[step - 1]
  const nextScene = scenes[step + 1]
  return (
    <div className="planning-guide build-guide release-guide">
      <h1 id="practiceObjective">{introduction.title}</h1>
      <nav aria-label="Chọn hình hướng dẫn">
        {scenes.map(([label], index) => <button key={label} type="button" className="step"
          aria-current={index === step ? 'step' : undefined} onClick={() => setStep(index)}>
          <span>{index + 1}</span>{label}
        </button>)}
      </nav>
      <figure>
        <div className="desk"><div className="window">
          <div className="bar"><i /><i /><i /><span>{scenes[step]?.[1]}</span><small>Minh họa</small></div>
          {step === 0 && <div className="chat">
            <p className="bubble">Mình muốn đưa portfolio lên mạng.</p>
            <div className="speaker"><span className="logo" aria-hidden="true">›_</span>Codex</div>
            <p className="question">Bạn đồng ý đưa phiên bản này lên Vercel chứ?</p>
          </div>}
          {step === 1 && <div className="browser-view release-devices">
            <DraftSite />
            <div className="release-phone"><DraftSite compact /></div>
          </div>}
          {step === 2 && <div className="submit-view">
            <DraftSite compact />
            <div className="review"><img className="portrait" src={portrait} alt="Triết" /><b>Chấp nhận portfolio trên mạng và nộp bài</b></div>
          </div>}
        </div>
          <div className="build-scene-arrows">
            <button type="button" className="previous" aria-label={previousScene?.[0] ?? scenes[0][0]}
              disabled={!previousScene} onClick={() => setStep(step - 1)} />
            <button type="button" className="next" aria-label={nextScene?.[0] ?? scenes[2][0]}
              disabled={!nextScene} onClick={() => setStep(step + 1)} />
          </div>
        </div>
        <figcaption aria-live="polite">{introduction.steps[step]}</figcaption>
      </figure>
      <PracticeStartPrompt practiceId="m4-portfolio-release" prompt={prompt} guideActions={controls} detailsFirst />
      {!prompt && controls}
    </div>
  )
}
