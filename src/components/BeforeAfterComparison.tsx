import { phaseOneWork, todayWork } from '../data/roadmap'
import { RoadmapIcon } from './RoadmapIcon'

export function BeforeAfterComparison() {
  return (
    <div className="app-rail">
      <div className="grid gap-5 lg:grid-cols-2">
        <ComparisonColumn
          title="Today"
          tone="manual"
          items={todayWork}
          icon="fileSearch"
        />
        <ComparisonColumn
          title="Phase 1"
          tone="assisted"
          items={phaseOneWork}
          icon="workflow"
        />
      </div>
      <div className="mt-5 rounded-lg border border-sky-200 bg-sky-50 p-5">
        <p className="text-base font-semibold text-sky-950">
          The human is still reviewing every case, but the review starts from prepared automation
          output instead of a blank slate.
        </p>
      </div>
    </div>
  )
}

interface ComparisonColumnProps {
  title: string
  items: string[]
  tone: 'manual' | 'assisted'
  icon: 'fileSearch' | 'workflow'
}

function ComparisonColumn({ title, items, tone, icon }: ComparisonColumnProps) {
  const toneClasses =
    tone === 'manual'
      ? 'border-slate-200 bg-white text-slate-700'
      : 'border-emerald-200 bg-emerald-50 text-emerald-800'

  return (
    <article className={`rounded-lg border p-5 shadow-sm ${toneClasses}`}>
      <div className="mb-5 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-slate-800">
          <RoadmapIcon name={icon} className="h-5 w-5" />
        </div>
        <h3 className="text-2xl font-semibold text-slate-950">{title}</h3>
      </div>
      <ul className="space-y-3">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-sm leading-6">
            <RoadmapIcon
              name={tone === 'manual' ? 'fileCheck' : 'check'}
              className={`mt-1 h-4 w-4 shrink-0 ${
                tone === 'manual' ? 'text-slate-400' : 'text-emerald-700'
              }`}
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </article>
  )
}
