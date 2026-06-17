import type { Challenge } from '../data/roadmap'
import { RoadmapIcon } from './RoadmapIcon'

interface ChallengeCardProps {
  challenge: Challenge
}

export function ChallengeCard({ challenge }: ChallengeCardProps) {
  return (
    <article className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-sky-50 text-sky-700">
        <RoadmapIcon name={challenge.icon} className="h-5 w-5" />
      </div>
      <h3 className="text-lg font-semibold text-slate-950">{challenge.title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-600">{challenge.description}</p>
    </article>
  )
}
