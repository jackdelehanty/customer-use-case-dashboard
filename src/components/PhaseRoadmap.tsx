import type { Phase, PhaseId } from '../data/roadmap'
import { RoadmapIcon } from './RoadmapIcon'

interface PhaseRoadmapProps {
  phases: Phase[]
  selectedPhaseId: PhaseId
  onSelectPhase: (phaseId: PhaseId) => void
}

const phaseAccent: Record<PhaseId, string> = {
  'phase-1': 'border-orange-500 bg-orange-50 text-orange-800',
  'phase-2': 'border-sky-500 bg-sky-50 text-sky-800',
  'phase-3': 'border-emerald-500 bg-emerald-50 text-emerald-800',
}

export function PhaseRoadmap({ phases, selectedPhaseId, onSelectPhase }: PhaseRoadmapProps) {
  const selectedPhase = phases.find((phase) => phase.id === selectedPhaseId) ?? phases[0]

  return (
    <div className="app-rail">
      <div className="grid gap-4 lg:grid-cols-3">
        {phases.map((phase) => {
          const selected = phase.id === selectedPhaseId
          return (
            <button
              key={phase.id}
              type="button"
              aria-pressed={selected}
              onClick={() => onSelectPhase(phase.id)}
              className={`rounded-lg border bg-white p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 ${
                selected ? phaseAccent[phase.id] : 'border-slate-200'
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm font-semibold">{phase.phase}</span>
                {phase.recommended && (
                  <span className="rounded-full bg-orange-600 px-3 py-1 text-xs font-semibold text-white">
                    Recommended start
                  </span>
                )}
              </div>
              <h3 className="mt-3 text-xl font-semibold text-slate-950">{phase.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{phase.summary}</p>
            </button>
          )
        })}
      </div>

      <article className="mt-6 rounded-lg border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-200 p-5 md:p-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-semibold text-slate-700">
              {selectedPhase.phase}
            </span>
            {selectedPhase.recommended && (
              <span className="rounded-full bg-orange-100 px-3 py-1 text-sm font-semibold text-orange-700">
                100% human validation
              </span>
            )}
          </div>
          <h3 className="mt-4 text-2xl font-semibold text-slate-950">{selectedPhase.title}</h3>
          <p className="mt-3 max-w-4xl text-base leading-7 text-slate-600">
            {selectedPhase.objective}
          </p>
        </div>

        <div className="grid gap-0 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="border-b border-slate-200 p-5 md:p-6 lg:border-b-0 lg:border-r">
            <div className="rounded-lg border border-orange-200 bg-orange-50 p-4">
              <p className="text-sm font-semibold text-orange-900">Key message</p>
              <p className="mt-2 text-sm leading-6 text-orange-800">{selectedPhase.keyMessage}</p>
            </div>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <div>
                <h4 className="text-sm font-semibold uppercase text-slate-500">In scope</h4>
                <ul className="mt-3 space-y-2">
                  {selectedPhase.inScope.map((item) => (
                    <li key={item} className="flex gap-2 text-sm leading-6 text-slate-700">
                      <RoadmapIcon name="check" className="mt-1 h-4 w-4 shrink-0 text-emerald-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-sm font-semibold uppercase text-slate-500">
                  Not in scope yet
                </h4>
                <ul className="mt-3 space-y-2">
                  {selectedPhase.notInScope.map((item) => (
                    <li key={item} className="flex gap-2 text-sm leading-6 text-slate-700">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="p-5 md:p-6">
            <div className="grid gap-4">
              <div>
                <h4 className="text-sm font-semibold uppercase text-slate-500">
                  Primary value driver
                </h4>
                <p className="mt-2 text-sm leading-6 text-slate-700">
                  {selectedPhase.primaryValue}
                </p>
              </div>
              <div>
                <h4 className="text-sm font-semibold uppercase text-slate-500">
                  Complexity level
                </h4>
                <p className="mt-2 text-sm leading-6 text-slate-700">{selectedPhase.complexity}</p>
              </div>
              <div>
                <h4 className="text-sm font-semibold uppercase text-slate-500">
                  Key success metrics
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {selectedPhase.successMetrics.map((metric) => (
                    <span
                      key={metric}
                      className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-700"
                    >
                      {metric}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>
    </div>
  )
}
