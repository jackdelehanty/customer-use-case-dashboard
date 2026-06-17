import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import type { DecisionQuestion } from '../data/roadmap'
import { RoadmapIcon } from './RoadmapIcon'

interface DecisionQuestionsProps {
  questions: DecisionQuestion[]
}

export function DecisionQuestions({ questions }: DecisionQuestionsProps) {
  const [showAnswered, setShowAnswered] = useState(false)
  const answeredCount = questions.filter((question) => question.status === 'answered').length
  const openCount = questions.length - answeredCount
  const visibleQuestions = questions
    .map((item, index) => ({ index, item }))
    .filter(({ item }) => item.status === 'open' || showAnswered)

  return (
    <div className="app-rail">
      <div className="mb-5 flex flex-wrap items-center gap-3 text-sm font-semibold">
        <button
          type="button"
          aria-expanded={showAnswered}
          className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-emerald-800 transition hover:border-emerald-300 hover:bg-emerald-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500"
          onClick={() => setShowAnswered((current) => !current)}
        >
          <RoadmapIcon name="check" className="h-4 w-4" />
          {showAnswered ? 'Hide' : 'Show'} {answeredCount} answered
          <ChevronDown
            aria-hidden="true"
            className={`h-4 w-4 transition ${showAnswered ? 'rotate-180' : ''}`}
          />
        </button>
        <span className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3 py-1.5 text-amber-800">
          <RoadmapIcon name="message" className="h-4 w-4" />
          {openCount} open
        </span>
      </div>

      {visibleQuestions.length > 0 ? (
        <div className="grid gap-4 lg:grid-cols-2">
          {visibleQuestions.map(({ item, index }) =>
            item.status === 'answered' ? (
              <details
                key={item.question}
                className="group rounded-lg border border-emerald-200 bg-white p-5 shadow-sm transition hover:border-emerald-300 hover:shadow-md"
                open={showAnswered}
              >
                <summary className="flex cursor-pointer list-none gap-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-500">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
                    <RoadmapIcon name="check" className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-4">
                      <p className="text-xs font-semibold uppercase text-emerald-700">
                        Question {index + 1} answered
                      </p>
                      <ChevronDown
                        aria-hidden="true"
                        className="mt-0.5 h-4 w-4 shrink-0 text-slate-400 transition group-open:rotate-180"
                      />
                    </div>
                    <h3 className="mt-1 text-base font-semibold leading-6 text-slate-950">
                      {item.question}
                    </h3>
                  </div>
                </summary>
                <div className="mt-4 border-t border-emerald-100 pt-4 pl-14">
                  <p className="text-xs font-semibold uppercase text-slate-500">
                    Customer response
                  </p>
                  <p className="mt-2 text-sm leading-6 text-slate-700">{item.response}</p>
                </div>
              </details>
            ) : (
              <article
                key={item.question}
                className="rounded-lg border border-amber-200 bg-amber-50/60 p-5 shadow-sm"
              >
                <div className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-800">
                    <RoadmapIcon name="message" className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase text-amber-800">
                      Question {index + 1} open
                    </p>
                    <h3 className="mt-1 text-base font-semibold leading-6 text-slate-950">
                      {item.question}
                    </h3>
                  </div>
                </div>
              </article>
            ),
          )}
        </div>
      ) : null}
    </div>
  )
}
