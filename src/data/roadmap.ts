export type PhaseId = 'phase-1' | 'phase-2' | 'phase-3'
export type PhaseLabel = 'Phase 1' | 'Phase 2' | 'Phase 3'
export type IconName =
  | 'activity'
  | 'barChart'
  | 'check'
  | 'clipboard'
  | 'fileCheck'
  | 'fileSearch'
  | 'gauge'
  | 'heartPulse'
  | 'inbox'
  | 'layers'
  | 'lineChart'
  | 'lock'
  | 'message'
  | 'network'
  | 'panel'
  | 'searchCheck'
  | 'shield'
  | 'split'
  | 'stethoscope'
  | 'table'
  | 'upload'
  | 'userCheck'
  | 'users'
  | 'video'
  | 'workflow'

export interface SnapshotMetric {
  label: string
  value: string
}

export interface OpportunityProfile {
  customerName: string
  customerTeam: string
  opportunityName: string
  eyebrow: string
  summary: string
  validationLabel: string
  snapshotMetrics: SnapshotMetric[]
  recommendationTitle: string
  recommendationSummary: string
}

export interface Challenge {
  title: string
  description: string
  icon: IconName
}

export interface Phase {
  id: PhaseId
  phase: PhaseLabel
  title: string
  shortTitle: string
  summary: string
  objective: string
  keyMessage: string
  inScope: string[]
  notInScope: string[]
  primaryValue: string
  complexity: string
  successMetrics: string[]
  recommended?: boolean
}

export interface WorkflowStep {
  title: string
  description: string
  validation: string
  icon: IconName
  emphasis?: boolean
}

export interface CustomerEngagement {
  title: string
  date: string
  status: 'Completed'
  description: string
  outcome: string
  icon: IconName
  sections?: {
    title: string
    items: string[]
  }[]
}

export interface Kpi {
  label: string
  value: string
  note: string
  icon: IconName
}

export interface DiscoveryInsight {
  eyebrow: string
  title: string
  body: string
  value: string
  icon: IconName
}

export interface ReferenceStory {
  eyebrow: string
  title: string
  summary: string
  proofPoints: string[]
  url: string
}

export type DecisionQuestion =
  | {
      question: string
      status: 'answered'
      response: string
    }
  | {
      question: string
      status: 'open'
    }

export const opportunityProfile: OpportunityProfile = {
  customerName: 'Customer Name',
  customerTeam: 'Customer Team or Buying Group',
  opportunityName: 'Customer Opportunity Dashboard',
  eyebrow: 'Customer alignment workspace',
  summary:
    'A focused briefing for aligning the account team and customer on the use case, phased roadmap, operating model, value assumptions, and next decisions.',
  validationLabel: 'Human validation retained',
  snapshotMetrics: [
    { value: '12k', label: 'monthly work items' },
    { value: '8 min', label: 'baseline handle time' },
    { value: '3 phase', label: 'recommended roadmap' },
  ],
  recommendationTitle:
    'Start with a governed Phase 1 that proves value while keeping the customer in control.',
  recommendationSummary:
    'The first release should reduce manual preparation work, preserve human review for risk-sensitive steps, and generate the performance data needed to expand with confidence.',
}

export const navItems = [
  { label: 'Overview', href: '#overview' },
  { label: 'Modules', href: '#briefing-hub' },
  { label: 'Detail', href: '#module-detail' },
]

export const heroChips = [
  'Use customer-provided volume and effort inputs',
  'Separate quick wins from governed expansion',
  'Preserve human control in the first release',
  'Show value, risk, and next decisions in one place',
]

export const customerEngagements: CustomerEngagement[] = [
  {
    title: 'Initial account team alignment',
    date: 'Early alignment',
    status: 'Completed',
    description:
      'Aligned on the customer objective, business sponsor, current pain, and why the use case matters now.',
    outcome:
      'Confirmed the opportunity should be framed around measurable work reduction, better visibility, and a practical first release.',
    icon: 'users',
    sections: [
      {
        title: 'Focus',
        items: [
          'Identify the process owner, executive sponsor, and key operational reviewers.',
          'Capture the customer outcome in business language before moving into solution design.',
        ],
      },
    ],
  },
  {
    title: 'Discovery session with process owners',
    date: 'Discovery',
    status: 'Completed',
    description:
      'Reviewed current-state steps, handoffs, systems, exceptions, approvals, and measurable friction.',
    outcome:
      'Documented the process shape and separated high-confidence automation candidates from steps that need governance or deeper scoping.',
    icon: 'fileSearch',
    sections: [
      {
        title: 'What was learned',
        items: [
          'The current process depends on manual intake, interpretation, data entry, status checks, and exception handling.',
          'The first release should focus on preparing work for human validation instead of promising touchless automation too early.',
        ],
      },
    ],
  },
  {
    title: 'Solution walkthrough',
    date: 'Demo',
    status: 'Completed',
    description:
      'Demonstrated how UiPath can coordinate intake, extraction, validation, downstream updates, and operational reporting.',
    outcome:
      'Created shared language for the phased roadmap and the customer data still needed to complete the business case.',
    icon: 'panel',
    sections: [
      {
        title: 'What was shown',
        items: [
          'Classification, extraction, guided validation, queue visibility, and downstream update patterns.',
          'A Phase 1 operating model where staff validate prepared outputs instead of starting from a blank slate.',
        ],
      },
    ],
  },
  {
    title: 'Business value working session',
    date: 'Value validation',
    status: 'Completed',
    description:
      'Reviewed volume, handle time, labor cost, exception rate, quality controls, and measurable operational outcomes.',
    outcome:
      'Refined the value model and agreed on the assumptions that should remain visible to the customer.',
    icon: 'barChart',
    sections: [
      {
        title: 'Validated inputs',
        items: [
          'Monthly volume, baseline effort, target effort, loaded labor cost, and expected first-release scope.',
          'Controls, policies, and exception categories that should shape implementation sequencing.',
        ],
      },
    ],
  },
]

export const challenges: Challenge[] = [
  {
    title: 'Fragmented intake channels',
    description:
      'Work arrives through multiple channels and formats, making prioritization and status visibility inconsistent.',
    icon: 'inbox',
  },
  {
    title: 'Manual document and data review',
    description:
      'Teams spend time inspecting, classifying, and extracting information before they can make progress.',
    icon: 'fileSearch',
  },
  {
    title: 'Duplicate system entry',
    description:
      'Important data is rekeyed across systems, increasing effort and creating avoidable quality risk.',
    icon: 'clipboard',
  },
  {
    title: 'Exception-heavy workflow',
    description:
      'Missing information, policy variation, and edge cases require judgment and clear escalation paths.',
    icon: 'split',
  },
  {
    title: 'Approval and validation burden',
    description:
      'Risk-sensitive work still needs human review, but reviewers need prepared evidence and clear recommendations.',
    icon: 'shield',
  },
  {
    title: 'Limited operating visibility',
    description:
      'Leaders need better insight into volume, aging work, exception themes, automation impact, and value realization.',
    icon: 'gauge',
  },
]

export const phases: Phase[] = [
  {
    id: 'phase-1',
    phase: 'Phase 1',
    title: 'Assisted Intake and Validation',
    shortTitle: 'Assisted Intake',
    recommended: true,
    summary:
      'UiPath prepares the work and routes it for human validation before downstream completion.',
    objective:
      'Reduce manual preparation and data-entry effort by having UiPath classify, extract, summarize, and stage the work while the customer validates every risk-sensitive output.',
    keyMessage:
      'Phase 1 proves value without removing control. UiPath prepares the work, and the customer validates before completion.',
    inScope: [
      'Work item ingestion',
      'Document and request classification',
      'Key data extraction',
      '100% validation for risk-sensitive outputs',
      'Downstream update or transaction staging after approval',
      'Exception routing',
      'Initial performance reporting',
    ],
    notInScope: [
      'Touchless processing for high-risk steps',
      'Autonomous policy or clinical decisions',
      'Unapproved customer communications',
      'Broad expansion beyond the agreed first population',
    ],
    primaryValue:
      'Shift staff time from manual discovery and rekeying to guided review, exception resolution, and higher-value follow-up.',
    complexity:
      'Medium, because the release touches real operational work but controls risk through human validation.',
    successMetrics: [
      'Average handle time',
      'Validation time',
      'Classification accuracy',
      'Extraction accuracy',
      'Exception rate',
      'Queue aging',
      'Manual rework avoided',
    ],
  },
  {
    id: 'phase-2',
    phase: 'Phase 2',
    title: 'Exception-Led Scaling',
    shortTitle: 'Exception Scaling',
    summary:
      'Use Phase 1 evidence to reduce review where confidence, policy, and risk profile support it.',
    objective:
      'Expand automation coverage and selectively reduce review for low-risk, high-confidence steps while preserving controls for exceptions.',
    keyMessage:
      'Phase 2 earns less review through measured accuracy, not optimism.',
    inScope: [
      'Confidence-based routing',
      'Reduced validation for low-risk fields or steps',
      'Exception queue management',
      'Expanded reporting and quality sampling',
      'Additional systems or work populations',
    ],
    notInScope: [
      'Removing review from high-risk decisions without governance',
      'Broad autonomous decisioning',
      'Expansion without measurable Phase 1 performance data',
    ],
    primaryValue:
      'Return more capacity by automating routine work while concentrating people on exceptions and judgment-heavy decisions.',
    complexity: 'Medium, with governance, reporting, and change-management dependencies.',
    successMetrics: [
      'Auto-accept rate',
      'Exception queue volume',
      'Human review reduction',
      'Quality sample pass rate',
      'SLA recovery',
      'User adoption',
    ],
  },
  {
    id: 'phase-3',
    phase: 'Phase 3',
    title: 'Connected Operating Model',
    shortTitle: 'Connected Model',
    summary:
      'Turn the proven workflow into a broader operating model across teams, systems, and decisions.',
    objective:
      'Use the first two phases as a foundation for cross-process orchestration, richer intelligence, and executive visibility.',
    keyMessage:
      'Phase 3 connects the workflow to adjacent teams and uses automation data to run the process better.',
    inScope: [
      'Cross-team process orchestration',
      'Additional customer journeys or work types',
      'Advanced summaries and decision support',
      'Executive value tracking',
      'Continuous improvement backlog',
    ],
    notInScope: [
      'Replacing accountable business owners',
      'Autonomous decisions where regulation or policy requires review',
      'Unbounded scope expansion without operating ownership',
    ],
    primaryValue:
      'Create a reusable automation operating model that can expand beyond the first use case.',
    complexity:
      'High, because it depends on governance, ownership, integrations, and broader change adoption.',
    successMetrics: [
      'Process cycle time',
      'Work transferred across teams',
      'Automation coverage',
      'Value realized',
      'Customer or employee experience lift',
      'Expansion backlog health',
    ],
  },
]

export const workflowSteps: WorkflowStep[] = [
  {
    title: 'Work Item Received',
    description:
      'A request, document set, queue item, or case enters the agreed first-release population.',
    validation: 'Ready for preparation',
    icon: 'inbox',
  },
  {
    title: 'UiPath Classifies the Work',
    description:
      'Automation identifies the request type, needed evidence, priority, and routing path.',
    validation: 'Suggested structure',
    icon: 'split',
  },
  {
    title: 'UiPath Extracts Key Data',
    description:
      'Required fields and supporting context are extracted and normalized for review.',
    validation: 'Suggested values',
    icon: 'searchCheck',
  },
  {
    title: 'Team Validates in Action Center',
    description:
      'A reviewer confirms the evidence, corrects data, and approves the next action.',
    validation: 'Human control retained',
    icon: 'userCheck',
    emphasis: true,
  },
  {
    title: 'UiPath Completes or Stages Updates',
    description:
      'Approved outputs are written to the target system or staged for final confirmation.',
    validation: 'After approval',
    icon: 'clipboard',
  },
  {
    title: 'Exceptions Route to Owners',
    description:
      'Missing data, policy exceptions, or low-confidence cases are routed with context.',
    validation: 'Governed escalation',
    icon: 'upload',
  },
  {
    title: 'Dashboard Tracks Performance',
    description:
      'The team measures volume, cycle time, accuracy, exceptions, adoption, and realized value.',
    validation: 'Measured for expansion',
    icon: 'barChart',
  },
]

export const todayWork = [
  'Teams inspect every request manually',
  'Teams decide the work type and priority',
  'Teams search for required fields',
  'Teams rekey data into downstream systems',
  'Teams chase missing information',
  'Teams update status outside a shared dashboard',
  'Leaders infer value from manual reporting',
]

export const phaseOneWork = [
  'UiPath proposes request type and priority',
  'UiPath extracts required fields',
  'UiPath prepares evidence for review',
  'Staff validates risk-sensitive outputs',
  'UiPath stages or completes approved updates',
  'Exceptions route with context and owner',
  'Dashboard captures cycle time, quality, and value',
]

export const decisionQuestions: DecisionQuestion[] = [
  {
    question: 'Which customer team owns the first-release process?',
    status: 'answered',
    response:
      'Use the team closest to day-to-day execution and confirm the executive sponsor separately.',
  },
  {
    question: 'Which work population should be included first?',
    status: 'answered',
    response:
      'Start with the highest-volume population that has clear inputs, repeatable decisions, and a process owner willing to validate results.',
  },
  {
    question: 'Which fields or decisions require 100% human validation?',
    status: 'answered',
    response:
      'Keep customer identity, financial, regulated, policy-sensitive, and irreversible updates under review until accuracy and governance support expansion.',
  },
  {
    question: 'Which systems should UiPath update or stage updates for in Phase 1?',
    status: 'answered',
    response:
      'Choose one primary downstream system for the first release. Stage updates when direct write-back adds unnecessary delivery risk.',
  },
  {
    question: 'What reporting questions matter on day one?',
    status: 'answered',
    response:
      'Volume, handle time, queue aging, exception rate, validation time, automation accuracy, rework, and value realized.',
  },
  {
    question: 'What accuracy threshold would justify reducing review later?',
    status: 'open',
  },
  {
    question: 'Which exception categories should route to which owners?',
    status: 'open',
  },
  {
    question: 'What implementation, license, and services costs should be loaded into the calculator?',
    status: 'open',
  },
]

export const kpis: Kpi[] = [
  {
    label: 'Monthly volume',
    value: '12,000',
    note: 'Replace with the customer-provided monthly work-item count',
    icon: 'inbox',
  },
  {
    label: 'Baseline handle time',
    value: '8 min',
    note: 'Current average effort from start to completion',
    icon: 'activity',
  },
  {
    label: 'Target handle time',
    value: '4 min',
    note: 'Expected effort after Phase 1 preparation and validation',
    icon: 'lineChart',
  },
  {
    label: 'Review model',
    value: '100%',
    note: 'Human validation retained for risk-sensitive outputs',
    icon: 'userCheck',
  },
  {
    label: 'Exception rate',
    value: '15%',
    note: 'Planning assumption for cases needing extra handling',
    icon: 'split',
  },
  {
    label: 'Primary value lever',
    value: 'Capacity',
    note: 'Returned time for exception resolution and higher-value work',
    icon: 'barChart',
  },
  {
    label: 'Phase 1 posture',
    value: 'Governed',
    note: 'Prove the workflow before reducing review',
    icon: 'shield',
  },
  {
    label: 'Expansion signal',
    value: 'Accuracy',
    note: 'Measured performance determines Phase 2 automation coverage',
    icon: 'searchCheck',
  },
]

export const discoveryInsights: DiscoveryInsight[] = [
  {
    eyebrow: 'Work mix',
    title: 'Separate routine work from exceptions.',
    body:
      'The value story is stronger when high-volume repeatable work is modeled separately from edge cases that need policy or judgment.',
    value: 'Segmented',
    icon: 'split',
  },
  {
    eyebrow: 'Control point',
    title: 'Keep validation visible in the first release.',
    body:
      'Human review makes the proposal easier to trust while UiPath proves accuracy, speed, and user adoption.',
    value: '100%',
    icon: 'userCheck',
  },
  {
    eyebrow: 'Value driver',
    title: 'Returned capacity is the first measurable benefit.',
    body:
      'The calculator should focus first on handle-time reduction and then add quality, SLA, or revenue impacts only when the customer can support them.',
    value: 'Capacity',
    icon: 'barChart',
  },
  {
    eyebrow: 'Next step',
    title: 'Define the first operating owner.',
    body:
      'A template dashboard becomes much more credible when each phase has an owner, decision date, and measurable success criteria.',
    value: 'Owner',
    icon: 'users',
  },
]

export const openAssumptions = [
  'Confirmed monthly volume and seasonal variation',
  'Loaded hourly labor cost and implementation cost',
  'Accuracy threshold for reducing validation after Phase 1',
  'Exception owner mapping and escalation policy',
]

export const referenceStory: ReferenceStory = {
  eyebrow: 'Reference story',
  title: 'Bring one relevant proof point into the customer conversation.',
  summary:
    'Use this module for a short customer story, internal demo link, video, architecture reference, or before-and-after outcome that supports the proposed roadmap.',
  proofPoints: [
    'What was automated',
    'How human review was preserved',
    'What value or risk reduction was measured',
  ],
  url: 'https://www.uipath.com/resources/automation-case-studies',
}
