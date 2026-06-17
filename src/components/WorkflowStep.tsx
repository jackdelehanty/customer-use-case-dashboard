import type { WorkflowStep as WorkflowStepData } from '../data/roadmap'
import { RoadmapIcon } from './RoadmapIcon'

interface WorkflowStepProps {
  step: WorkflowStepData
  index: number
}

export function WorkflowStep({ step, index }: WorkflowStepProps) {
  return (
    <article
      className={`workflow-step-card relative z-10 flex h-full flex-col rounded-lg border p-4 shadow-sm ${
        step.emphasis
          ? 'border-orange-300 bg-orange-50 ring-2 ring-orange-100'
          : 'border-slate-200 bg-white'
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div
          className={`workflow-step-icon flex h-11 w-11 shrink-0 items-center justify-center rounded-lg ${
            step.emphasis ? 'bg-orange-600 text-white' : 'bg-sky-50 text-sky-700'
          }`}
        >
          <RoadmapIcon name={step.icon} className="h-5 w-5" />
        </div>
        <p className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold uppercase text-slate-500">
          {String(index + 1).padStart(2, '0')}
        </p>
      </div>
      <h3 className="mt-4 text-base font-semibold leading-6 text-slate-950">{step.title}</h3>
      <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">{step.description}</p>
      <span
        className={`mt-4 inline-flex w-fit rounded-full px-3 py-1 text-xs font-semibold ${
          step.emphasis ? 'bg-white text-orange-700' : 'bg-slate-100 text-slate-700'
        }`}
      >
        {step.validation}
      </span>
    </article>
  )
}
