import { RoadmapIcon } from './RoadmapIcon'
import { opportunityProfile } from '../data/roadmap'

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="app-rail flex flex-col gap-3 py-7 text-sm text-slate-600 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-2 font-semibold text-slate-800">
          <RoadmapIcon name="workflow" className="h-4 w-4 text-orange-600" />
          {opportunityProfile.opportunityName}
        </div>
        <p>Prepared as a UiPath Coded Web App briefing experience.</p>
      </div>
    </footer>
  )
}
