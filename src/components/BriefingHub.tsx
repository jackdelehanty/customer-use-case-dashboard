import { ArrowRight, ChevronRight, ExternalLink } from 'lucide-react'
import { useMemo, useState } from 'react'
import { BeforeAfterComparison } from './BeforeAfterComparison'
import { ChallengeCard } from './ChallengeCard'
import { CustomerRecap } from './CustomerRecap'
import { DecisionQuestions } from './DecisionQuestions'
import { KPIGrid } from './KPIGrid'
import { PhaseRoadmap } from './PhaseRoadmap'
import { RoadmapIcon } from './RoadmapIcon'
import { SectionHeading } from './SectionHeading'
import { WorkflowStep } from './WorkflowStep'
import {
  challenges,
  customerEngagements,
  decisionQuestions,
  discoveryInsights,
  heroChips,
  kpis,
  openAssumptions,
  opportunityProfile,
  phases,
  referenceStory,
  workflowSteps,
  type IconName,
  type PhaseId,
} from '../data/roadmap'

type ModuleId =
  | 'roadmap'
  | 'value'
  | 'discovery'
  | 'reference'
  | 'recap'
  | 'current-state'
  | 'workflow'
  | 'operating-model'
  | 'inputs'
  | 'recommendation'

interface BriefingModule {
  id: ModuleId
  eyebrow: string
  title: string
  summary: string
  meta: string
  icon: IconName
  tone: 'orange' | 'sky' | 'emerald' | 'slate'
}

const briefingModules: BriefingModule[] = [
  {
    id: 'roadmap',
    eyebrow: 'Recommended path',
    title: 'Three-phase roadmap',
    summary: 'Scope, guardrails, and success measures for each phase.',
    meta: 'Phase 1 selected',
    icon: 'workflow',
    tone: 'orange',
  },
  {
    id: 'value',
    eyebrow: 'Business case',
    title: 'Value calculator',
    summary: 'Capacity return, program cost, and payback assumptions.',
    meta: 'Editable model',
    icon: 'barChart',
    tone: 'emerald',
  },
  {
    id: 'discovery',
    eyebrow: 'Discovery signals',
    title: 'Opportunity insights',
    summary: 'Key operating assumptions from customer discovery.',
    meta: `${discoveryInsights.length} insights`,
    icon: 'message',
    tone: 'sky',
  },
  {
    id: 'reference',
    eyebrow: 'Proof point',
    title: 'Reference story',
    summary: 'Relevant story, demo, or asset supporting the roadmap.',
    meta: 'Customer-ready',
    icon: 'video',
    tone: 'orange',
  },
  {
    id: 'recap',
    eyebrow: 'Context',
    title: 'Customer recap',
    summary: 'Important conversations, outcomes, and agreed next steps.',
    meta: `${customerEngagements.length} touchpoints`,
    icon: 'users',
    tone: 'sky',
  },
  {
    id: 'current-state',
    eyebrow: 'Problem shape',
    title: 'Current-state challenge',
    summary: 'Manual work, risks, exceptions, and visibility gaps.',
    meta: `${challenges.length} challenge areas`,
    icon: 'gauge',
    tone: 'slate',
  },
  {
    id: 'workflow',
    eyebrow: 'Phase 1',
    title: 'Assisted workflow',
    summary: 'How automation preparation and validation fit together.',
    meta: opportunityProfile.validationLabel,
    icon: 'userCheck',
    tone: 'orange',
  },
  {
    id: 'operating-model',
    eyebrow: 'Change story',
    title: 'Before vs. Phase 1',
    summary: 'Current manual work compared with the first release.',
    meta: 'Operating shift',
    icon: 'split',
    tone: 'emerald',
  },
  {
    id: 'inputs',
    eyebrow: 'Assumptions',
    title: 'Customer inputs',
    summary: 'Answered questions and open items for proposal readiness.',
    meta: `${decisionQuestions.filter((question) => question.status === 'answered').length} answered`,
    icon: 'message',
    tone: 'sky',
  },
  {
    id: 'recommendation',
    eyebrow: 'Close',
    title: 'Recommendation',
    summary: 'Suggested next move and why it is the right first step.',
    meta: 'Next step',
    icon: 'check',
    tone: 'slate',
  },
]

const toneClasses: Record<BriefingModule['tone'], string> = {
  orange: 'border-orange-200 bg-orange-50 text-orange-700',
  sky: 'border-sky-200 bg-sky-50 text-sky-700',
  emerald: 'border-emerald-200 bg-emerald-50 text-emerald-700',
  slate: 'border-slate-200 bg-slate-50 text-slate-700',
}

const activeToneClasses: Record<BriefingModule['tone'], string> = {
  orange: 'border-orange-500 bg-orange-50 shadow-orange-100',
  sky: 'border-sky-500 bg-sky-50 shadow-sky-100',
  emerald: 'border-emerald-500 bg-emerald-50 shadow-emerald-100',
  slate: 'border-slate-500 bg-slate-50 shadow-slate-100',
}

const detailCopy: Record<ModuleId, Pick<BriefingModule, 'eyebrow' | 'title' | 'summary'>> = {
  roadmap: {
    eyebrow: 'Recommended roadmap',
    title: 'Start with a governed first release, then expand where evidence supports it.',
    summary:
      'The roadmap separates immediate value from longer-term expansion so the account team can align on scope without overpromising.',
  },
  value: {
    eyebrow: 'KPI and business value',
    title: 'Size the value story using visible assumptions.',
    summary:
      'The calculator keeps volume, effort, cost, and payback assumptions visible so the customer can challenge and refine the model.',
  },
  discovery: {
    eyebrow: 'Discovery insights',
    title: 'The strongest opportunities connect work reduction, control, and visibility.',
    summary:
      'Use this section to capture what discovery taught the team and what still needs to be confirmed.',
  },
  reference: {
    eyebrow: referenceStory.eyebrow,
    title: referenceStory.title,
    summary: referenceStory.summary,
  },
  recap: {
    eyebrow: 'Customer recap',
    title: `What we have learned with ${opportunityProfile.customerName}.`,
    summary:
      'Completed touchpoints should show how the recommendation was shaped by customer input.',
  },
  'current-state': {
    eyebrow: 'Current-state challenge',
    title: 'The opportunity is clearest when the operating pain is explicit.',
    summary:
      'Capture the manual work, system friction, exception patterns, and visibility gaps that UiPath can improve.',
  },
  workflow: {
    eyebrow: 'Phase 1 workflow',
    title: 'UiPath prepares the work. The customer validates before completion.',
    summary:
      'The first release should change what people review, not remove people from accountable decisions.',
  },
  'operating-model': {
    eyebrow: 'Before vs. Phase 1',
    title: 'The operating model shifts from blank-slate manual work to prepared validation.',
    summary: 'Phase 1 makes the work easier to review, measure, and improve.',
  },
  inputs: {
    eyebrow: 'Customer inputs',
    title: 'Responses shaping scope, value, controls, and proposal readiness.',
    summary:
      'Keep assumptions visible so the account team knows what is confirmed and what still needs customer input.',
  },
  recommendation: {
    eyebrow: 'Closing recommendation',
    title: opportunityProfile.recommendationTitle,
    summary: opportunityProfile.recommendationSummary,
  },
}

export function BriefingHub() {
  const [activeModuleId, setActiveModuleId] = useState<ModuleId>('roadmap')
  const [selectedPhaseId, setSelectedPhaseId] = useState<PhaseId>('phase-1')
  const activeModule = useMemo(
    () => briefingModules.find((module) => module.id === activeModuleId) ?? briefingModules[0],
    [activeModuleId],
  )
  const activeCopy = detailCopy[activeModule.id]

  const selectModule = (moduleId: ModuleId) => {
    setActiveModuleId(moduleId)
    window.requestAnimationFrame(() => {
      document.getElementById('module-detail')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }

  return (
    <>
      <section id="overview" className="border-b border-slate-200 bg-white">
        <div className="app-rail grid gap-8 py-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-start lg:py-10">
          <div className="min-w-0">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-3 py-1.5 text-sm font-semibold text-orange-700">
              <RoadmapIcon name="shield" className="h-4 w-4" />
              {opportunityProfile.eyebrow}
            </div>
            <h1 className="max-w-4xl text-3xl font-semibold leading-tight text-slate-950 md:text-5xl">
              {opportunityProfile.opportunityName}
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600 md:text-lg md:leading-8">
              {opportunityProfile.summary}
            </p>
            <div className="mt-6 grid grid-cols-3 gap-2 sm:gap-3">
              {opportunityProfile.snapshotMetrics.map((metric) => (
                <SnapshotMetric key={metric.label} value={metric.value} label={metric.label} />
              ))}
            </div>
            <div className="mt-6 hidden flex-wrap gap-3 sm:flex">
              {heroChips.map((chip) => (
                <span
                  key={chip}
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 sm:text-sm"
                >
                  <RoadmapIcon name="check" className="h-4 w-4 text-emerald-600" />
                  {chip}
                </span>
              ))}
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                className="inline-flex items-center gap-2 rounded-lg bg-orange-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-orange-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600"
                onClick={() => selectModule('roadmap')}
              >
                Open roadmap
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </button>
              <button
                type="button"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600"
                onClick={() => selectModule('value')}
              >
                Open calculator
              </button>
            </div>
          </div>

          <div id="briefing-hub" className="min-w-0">
            <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-sm font-semibold uppercase text-sky-700">Briefing modules</p>
                <h2 className="mt-1 text-2xl font-semibold text-slate-950">
                  Choose what to explore
                </h2>
              </div>
              <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-semibold text-slate-600">
                {briefingModules.length} modules
              </span>
            </div>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {briefingModules.map((module) => {
                const active = module.id === activeModule.id

                return (
                  <button
                    key={module.id}
                    type="button"
                    aria-pressed={active}
                    className={`group rounded-lg border p-3 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 ${
                      active ? activeToneClasses[module.tone] : 'border-slate-200 bg-white'
                    }`}
                    onClick={() => selectModule(module.id)}
                  >
                    <div className="flex min-w-0 items-start gap-3">
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${toneClasses[module.tone]}`}
                      >
                        <RoadmapIcon name={module.icon} className="h-4 w-4" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex min-w-0 items-center justify-between gap-2">
                          <p className="truncate text-xs font-semibold uppercase text-slate-500">
                            {module.eyebrow}
                          </p>
                          <ChevronRight
                            aria-hidden="true"
                            className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-slate-700"
                          />
                        </div>
                        <h3 className="mt-1 truncate text-base font-semibold leading-6 text-slate-950">
                          {module.title}
                        </h3>
                        <p className="module-card-summary mt-1 text-sm leading-6 text-slate-600">
                          {module.summary}
                        </p>
                      </div>
                    </div>
                    <span className="mt-3 inline-flex max-w-full rounded-full border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-600">
                      {module.meta}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      <section id="module-detail" className="bg-slate-50 py-10 lg:py-12">
        <SectionHeading
          eyebrow={activeCopy.eyebrow}
          title={activeCopy.title}
          description={activeCopy.summary}
        >
          <span className={`inline-flex rounded-full border px-3 py-1.5 text-sm font-semibold ${toneClasses[activeModule.tone]}`}>
            Active module
          </span>
        </SectionHeading>
        <ModuleDetail
          moduleId={activeModule.id}
          selectedPhaseId={selectedPhaseId}
          onSelectPhase={setSelectedPhaseId}
        />
      </section>
    </>
  )
}

interface ModuleDetailProps {
  moduleId: ModuleId
  selectedPhaseId: PhaseId
  onSelectPhase: (phaseId: PhaseId) => void
}

function ModuleDetail({ moduleId, selectedPhaseId, onSelectPhase }: ModuleDetailProps) {
  switch (moduleId) {
    case 'roadmap':
      return (
        <PhaseRoadmap
          phases={phases}
          selectedPhaseId={selectedPhaseId}
          onSelectPhase={onSelectPhase}
        />
      )
    case 'value':
      return <KPIGrid kpis={kpis} />
    case 'discovery':
      return <DiscoveryInsightsModule />
    case 'reference':
      return <ReferenceStoryModule />
    case 'recap':
      return <CustomerRecap engagements={customerEngagements} />
    case 'current-state':
      return (
        <div className="app-rail grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {challenges.map((challenge) => (
            <ChallengeCard key={challenge.title} challenge={challenge} />
          ))}
        </div>
      )
    case 'workflow':
      return <WorkflowModule />
    case 'operating-model':
      return <BeforeAfterComparison />
    case 'inputs':
      return <DecisionQuestions questions={decisionQuestions} />
    case 'recommendation':
      return <RecommendationModule />
    default:
      return null
  }
}

interface SnapshotMetricProps {
  value: string
  label: string
}

function SnapshotMetric({ value, label }: SnapshotMetricProps) {
  return (
    <article className="min-w-0 rounded-lg border border-slate-200 bg-slate-50 p-3 sm:p-4">
      <p className="text-xl font-semibold text-slate-950 sm:text-2xl">{value}</p>
      <p className="mt-1 text-xs leading-5 text-slate-600 sm:text-sm">{label}</p>
    </article>
  )
}

function WorkflowModule() {
  return (
    <div className="app-rail">
      <div className="workflow-diagram">
        <div className="workflow-case-tracer" aria-hidden="true">
          <span className="workflow-case-dot" />
          <span className="workflow-case-label">Work item</span>
        </div>
        {workflowSteps.map((step, index) => (
          <WorkflowStep key={step.title} step={step} index={index} />
        ))}
      </div>
      <div className="mt-5 rounded-lg border border-orange-200 bg-orange-50 p-5">
        <div className="flex gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-orange-600 text-white">
            <RoadmapIcon name="userCheck" className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-slate-950">
              Human validation stays visible in the first release.
            </h3>
            <p className="mt-2 text-sm leading-6 text-orange-900">
              UiPath reduces the work required to prepare and complete each item, while the
              customer validates the outputs that carry risk, policy, or business accountability.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

function DiscoveryInsightsModule() {
  return (
    <div className="app-rail">
      <div className="mb-5 rounded-lg border border-sky-200 bg-sky-50 p-5">
        <div className="grid gap-5 lg:grid-cols-[1fr_18rem] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase text-sky-700">
              Discovery-backed assumptions
            </p>
            <h3 className="mt-2 text-2xl font-semibold text-slate-950">
              Make the opportunity specific enough to act on.
            </h3>
            <p className="mt-2 text-sm leading-6 text-slate-700">
              The best dashboard version names the first process owner, the first work population,
              the controls that stay in place, and the assumptions the customer has already
              validated.
            </p>
          </div>
          <div className="rounded-lg border border-white/80 bg-white p-4">
            <p className="text-xs font-bold uppercase text-slate-500">Proposal readiness</p>
            <p className="mt-2 text-3xl font-semibold text-slate-950">4 inputs</p>
            <p className="mt-1 text-xs leading-5 text-slate-500">
              Volume, effort, cost, and validation policy usually determine whether the first value
              story is credible.
            </p>
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {discoveryInsights.map((card) => (
          <article key={card.title} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-4 flex items-start justify-between gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-50 text-sky-700">
                <RoadmapIcon name={card.icon} className="h-5 w-5" />
              </div>
              <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-600">
                {card.value}
              </span>
            </div>
            <p className="text-xs font-semibold uppercase text-sky-700">{card.eyebrow}</p>
            <h3 className="mt-2 text-base font-semibold leading-6 text-slate-950">
              {card.title}
            </h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">{card.body}</p>
          </article>
        ))}
      </div>

      <section className="mt-5 rounded-lg border border-amber-200 bg-amber-50 p-5">
        <p className="text-sm font-semibold uppercase text-amber-800">Open inputs</p>
        <h3 className="mt-2 text-xl font-semibold text-slate-950">
          Items to confirm before proposal finalization.
        </h3>
        <ul className="mt-3 grid gap-2 md:grid-cols-2">
          {openAssumptions.map((item) => (
            <li key={item} className="flex gap-2 text-sm leading-6 text-amber-950">
              <RoadmapIcon name="message" className="mt-1 h-4 w-4 shrink-0 text-amber-700" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

function ReferenceStoryModule() {
  return (
    <div className="app-rail">
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start">
        <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm md:p-8">
          <p className="text-sm font-semibold uppercase text-orange-700">
            {referenceStory.eyebrow}
          </p>
          <h3 className="mt-3 text-3xl font-semibold text-slate-950">{referenceStory.title}</h3>
          <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600">
            {referenceStory.summary}
          </p>
          <div className="mt-6 grid gap-3 md:grid-cols-3">
            {referenceStory.proofPoints.map((point) => (
              <article key={point} className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                <RoadmapIcon name="check" className="h-5 w-5 text-emerald-600" />
                <p className="mt-3 text-sm font-semibold leading-6 text-slate-800">{point}</p>
              </article>
            ))}
          </div>
        </section>

        <aside className="rounded-lg border border-orange-200 bg-orange-50 p-5">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-orange-600 text-white">
            <RoadmapIcon name="video" className="h-5 w-5" />
          </div>
          <p className="mt-4 text-sm font-semibold uppercase text-orange-700">
            Customer evidence
          </p>
          <h3 className="mt-2 text-xl font-semibold text-slate-950">
            Anchor the story in proof.
          </h3>
          <p className="mt-2 text-sm leading-6 text-orange-950">
            Link to the most relevant case study, demo recording, architecture walkthrough, or
            internal proof point for this customer.
          </p>
          <a
            href={referenceStory.url}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex items-center justify-center gap-2 rounded-lg border border-orange-300 bg-white px-4 py-2.5 text-sm font-semibold text-orange-800 transition hover:bg-orange-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600"
          >
            Open resource
            <ExternalLink aria-hidden="true" className="h-4 w-4" />
          </a>
        </aside>
      </div>
    </div>
  )
}

function RecommendationModule() {
  return (
    <div className="app-rail">
      <div className="rounded-lg border border-slate-800 bg-slate-950 p-6 text-white md:p-8">
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase text-orange-300">
              Recommended next move
            </p>
            <h3 className="mt-3 text-3xl font-semibold">
              {opportunityProfile.recommendationTitle}
            </h3>
            <p className="mt-4 max-w-4xl text-base leading-7 text-slate-300">
              {opportunityProfile.recommendationSummary}
            </p>
          </div>
          <a
            href="#briefing-hub"
            className="inline-flex items-center justify-center rounded-lg bg-orange-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400"
          >
            Return to modules
          </a>
        </div>
      </div>
    </div>
  )
}
