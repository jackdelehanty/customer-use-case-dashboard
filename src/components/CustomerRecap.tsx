import { ChevronDown } from 'lucide-react'
import type { CustomerEngagement } from '../data/roadmap'
import { RoadmapIcon } from './RoadmapIcon'

interface CustomerRecapProps {
  engagements: CustomerEngagement[]
}

const statusClasses: Record<CustomerEngagement['status'], string> = {
  Completed: 'border-emerald-200 bg-emerald-100 text-emerald-800',
}

export function CustomerRecap({ engagements }: CustomerRecapProps) {
  return (
    <div className="app-rail">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase text-sky-700">Engagement timeline</p>
          <h3 className="mt-2 text-2xl font-semibold text-slate-950">
            Customer conversations and next-step alignment
          </h3>
        </div>
        <span className="inline-flex rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm font-semibold text-slate-600">
          {engagements.length} completed touchpoints
        </span>
      </div>

      <ol className="relative grid gap-4">
        {engagements.map((engagement, index) => (
          <li key={engagement.title} className="relative pl-12">
            {index < engagements.length - 1 && (
              <span
                aria-hidden="true"
                className="absolute left-5 top-12 h-[calc(100%+1rem)] w-px bg-slate-200"
              />
            )}
            <div className="absolute left-0 top-5 z-10 flex h-10 w-10 items-center justify-center rounded-lg border border-sky-100 bg-white text-sky-700 shadow-sm">
              <RoadmapIcon name={engagement.icon} className="h-5 w-5" />
            </div>

            <details
              className="group rounded-lg border border-slate-200 bg-white p-5 shadow-sm transition hover:border-sky-200 hover:shadow-md"
              open={index === engagements.length - 1}
            >
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-500">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-semibold text-slate-500">
                      {engagement.date}
                    </span>
                    <StatusBadge status={engagement.status} />
                  </div>
                  <h4 className="mt-2 text-lg font-semibold leading-7 text-slate-950">
                    {engagement.title}
                  </h4>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {engagement.description}
                  </p>
                </div>
                <ChevronDown
                  aria-hidden="true"
                  className="mt-1 h-5 w-5 shrink-0 text-slate-400 transition group-open:rotate-180"
                />
              </summary>

              <div className="mt-5 border-t border-slate-200 pt-5">
                <p className="rounded-lg border border-sky-100 bg-sky-50 p-4 text-sm leading-6 text-slate-700">
                  <span className="font-semibold text-slate-950">Outcome: </span>
                  {engagement.outcome}
                </p>

                {engagement.sections && (
                  <div className="mt-5 grid gap-5 lg:grid-cols-2">
                    {engagement.sections.map((section) => (
                      <section key={section.title} className="min-w-0">
                        <h5 className="text-sm font-semibold uppercase text-slate-500">
                          {section.title}
                        </h5>
                        <ul className="mt-3 grid gap-2 text-sm leading-6 text-slate-700">
                          {section.items.map((item) => (
                            <li key={item} className="flex gap-2">
                              <span
                                aria-hidden="true"
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </section>
                    ))}
                  </div>
                )}
              </div>
            </details>
          </li>
        ))}
      </ol>
    </div>
  )
}

interface StatusBadgeProps {
  status: CustomerEngagement['status']
}

function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-semibold ${statusClasses[status]}`}>
      {status}
    </span>
  )
}
