import { ArrowRight } from 'lucide-react'
import { heroChips, opportunityProfile } from '../data/roadmap'
import { RoadmapIcon } from './RoadmapIcon'

export function Hero() {
  return (
    <section id="overview" className="bg-white">
      <div className="app-rail grid min-h-[620px] gap-8 py-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:py-12">
        <div>
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-3 py-1.5 text-sm font-semibold text-orange-700">
            <RoadmapIcon name="shield" className="h-4 w-4" />
            {opportunityProfile.customerTeam}
          </div>
          <h1 className="max-w-5xl text-4xl font-semibold leading-tight text-slate-950 md:text-5xl">
            {opportunityProfile.opportunityName}
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">
            {opportunityProfile.summary}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            {heroChips.map((chip) => (
              <span
                key={chip}
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-700"
              >
                <RoadmapIcon name="check" className="h-4 w-4 text-emerald-600" />
                {chip}
              </span>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#roadmap"
              className="inline-flex items-center gap-2 rounded-lg bg-orange-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-orange-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600"
            >
              View recommended roadmap
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </a>
            <a
              href="#decisions"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600"
            >
              Review customer inputs
            </a>
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 shadow-sm">
          <div className="rounded-lg border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <p className="text-sm font-semibold text-slate-500">Recommended start</p>
                <h2 className="mt-1 text-2xl font-semibold text-slate-950">
                  Phase 1: Assisted Validation
                </h2>
              </div>
              <span className="rounded-full bg-orange-100 px-3 py-1 text-sm font-semibold text-orange-700">
                Governed start
              </span>
            </div>
            <div className="mt-5 grid gap-3">
              {[
                ['12k', 'monthly work items'],
                ['8 min', 'baseline handle time'],
                ['4 min', 'target handle time'],
                ['100%', 'validation retained in Phase 1'],
              ].map(([value, label]) => (
                <div
                  key={value}
                  className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-4 py-3"
                >
                  <span className="text-2xl font-semibold text-slate-950">{value}</span>
                  <span className="max-w-44 text-right text-sm leading-5 text-slate-600">
                    {label}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-5 rounded-lg border border-sky-200 bg-sky-50 p-4">
              <p className="text-sm font-semibold text-sky-900">Core operating model</p>
              <p className="mt-2 text-sm leading-6 text-sky-800">
                Staff still review risk-sensitive outputs. The work starts from prepared evidence,
                extracted data, and staged actions instead of a blank slate.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
