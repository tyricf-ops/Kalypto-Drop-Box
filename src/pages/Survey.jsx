import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { surveyQuestions } from '../data/surveyQuestions'
import './Survey.css'

export default function Survey({ onComplete }) {
  const navigate = useNavigate()
  const [currentStep, setCurrentStep] = useState(0)
  const [answers, setAnswers] = useState({})
  const [isComplete, setIsComplete] = useState(false)
  const total = surveyQuestions.length
  const question = surveyQuestions[currentStep]
  const progress = ((currentStep + (answers[question?.id] ? 1 : 0)) / total) * 100

  const handleSelect = (optionId) => {
    const q = surveyQuestions[currentStep]
    setAnswers((prev) => ({ ...prev, [q.id]: optionId }))
  }

  const handleNext = () => {
    if (currentStep < total - 1) {
      setCurrentStep((s) => s + 1)
    } else {
      // Build profile from answers
      const allTags = []
      const categories = []
      Object.entries(answers).forEach(([qId, optId]) => {
        const q = surveyQuestions.find((sq) => sq.id === Number(qId))
        if (q) {
          categories.push(q.category)
          const opt = q.options.find((o) => o.id === optId)
          if (opt) allTags.push(...opt.tags)
        }
      })
      const profile = {
        answers,
        tags: allTags,
        categories,
        createdAt: new Date().toISOString(),
      }
      onComplete(profile)
      setIsComplete(true)
    }
  }

  const handleBack = () => {
    if (currentStep > 0) setCurrentStep((s) => s - 1)
  }

  if (isComplete) {
    return (
      <div className="survey-complete">
        <div className="container text-center">
          <div className="complete-icon">&#10003;</div>
          <h2>Profile Built.</h2>
          <p className="text-mid" style={{ maxWidth: '420px', margin: '1rem auto 2rem' }}>
            Your political interest profile is ready. We've matched you with
            officials and actions aligned to what matters to you.
          </p>
          <button className="btn btn-gold btn-lg" onClick={() => navigate('/dashboard')}>
            View Your Dashboard
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="survey">
      <div className="container">
        {/* Progress */}
        <div className="survey-progress">
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progress}%` }} />
          </div>
          <div className="progress-meta">
            <span className="label">
              {question.icon} {question.category}
            </span>
            <span className="label">
              {currentStep + 1} of {total}
            </span>
          </div>
        </div>

        {/* Question */}
        <div className="survey-question fade-in" key={question.id}>
          <h2>{question.question}</h2>

          <div className="survey-options">
            {question.options.map((opt) => (
              <button
                key={opt.id}
                className={`survey-option ${answers[question.id] === opt.id ? 'selected' : ''}`}
                onClick={() => handleSelect(opt.id)}
              >
                <span className="option-radio">
                  {answers[question.id] === opt.id && <span className="radio-dot" />}
                </span>
                <span className="option-label">{opt.label}</span>
              </button>
            ))}
          </div>

          {/* Navigation */}
          <div className="survey-nav">
            <button
              className="btn btn-ghost"
              onClick={handleBack}
              disabled={currentStep === 0}
              style={{ opacity: currentStep === 0 ? 0.3 : 1 }}
            >
              Back
            </button>
            <button
              className="btn btn-primary"
              onClick={handleNext}
              disabled={!answers[question.id]}
              style={{ opacity: !answers[question.id] ? 0.4 : 1 }}
            >
              {currentStep === total - 1 ? 'Build My Profile' : 'Continue'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
