import type { Kpi } from '../data/roadmap'
import { RoadmapIcon } from './RoadmapIcon'
import { ValueCalculator } from './ValueCalculator'

interface KPIGridProps {
  kpis: Kpi[]
}

export function KPIGrid({ kpis }: KPIGridProps) {
  return (
    <div className="app-rail">
      <div className="mb-5 grid gap-4 md:grid-cols-4">
        <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm md:col-span-2">
          <p className="text-sm font-semibold text-slate-500">Value dashboard</p>
          <h3 className="mt-2 text-2xl font-semibold text-slate-950">
            Phase 1 measurement model
          </h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Values reflect customer-provided inputs where available; implementation and program
            costs remain editable planning assumptions.
          </p>
          <ValueCalculator />
        </div>
        <MetricPill label="Review model" value="100%" detail="human validation" />
        <MetricPill label="Rollout posture" value="Safe" detail="governed first phase" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {kpis.map((kpi) => (
          <article key={kpi.label} className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-slate-50 text-sky-700">
              <RoadmapIcon name={kpi.icon} className="h-5 w-5" />
            </div>
            <h3 className="text-sm font-semibold text-slate-950">{kpi.label}</h3>
            <p className="mt-3 text-lg font-semibold leading-6 text-slate-800">{kpi.value}</p>
            <p className="mt-2 text-xs leading-5 text-slate-500">{kpi.note}</p>
          </article>
        ))}
      </div>
    </div>
  )
}

interface MetricPillProps {
  label: string
  value: string
  detail: string
}

function MetricPill({ label, value, detail }: MetricPillProps) {
  return (
    <article className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <p className="text-sm font-semibold text-slate-500">{label}</p>
      <p className="mt-2 text-3xl font-semibold text-orange-600">{value}</p>
      <p className="mt-1 text-sm text-slate-600">{detail}</p>
    </article>
  )
}
