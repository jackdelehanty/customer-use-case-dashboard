import {
  Activity,
  BarChart3,
  CheckCircle2,
  ClipboardCheck,
  FileCheck2,
  FileSearch,
  Gauge,
  HeartPulse,
  Inbox,
  Layers3,
  LineChart,
  LockKeyhole,
  MessageSquareText,
  Network,
  PanelTop,
  SearchCheck,
  ShieldCheck,
  SplitSquareHorizontal,
  Stethoscope,
  Table2,
  UploadCloud,
  UserCheck,
  Users,
  Video,
  Workflow,
  type LucideIcon,
} from 'lucide-react'
import type { IconName } from '../data/roadmap'

const icons: Record<IconName, LucideIcon> = {
  activity: Activity,
  barChart: BarChart3,
  check: CheckCircle2,
  clipboard: ClipboardCheck,
  fileCheck: FileCheck2,
  fileSearch: FileSearch,
  gauge: Gauge,
  heartPulse: HeartPulse,
  inbox: Inbox,
  layers: Layers3,
  lineChart: LineChart,
  lock: LockKeyhole,
  message: MessageSquareText,
  network: Network,
  panel: PanelTop,
  searchCheck: SearchCheck,
  shield: ShieldCheck,
  split: SplitSquareHorizontal,
  stethoscope: Stethoscope,
  table: Table2,
  upload: UploadCloud,
  userCheck: UserCheck,
  users: Users,
  video: Video,
  workflow: Workflow,
}

interface RoadmapIconProps {
  name: IconName
  className?: string
  strokeWidth?: number
}

export function RoadmapIcon({ name, className, strokeWidth = 2 }: RoadmapIconProps) {
  const Icon = icons[name]
  return <Icon aria-hidden="true" className={className} strokeWidth={strokeWidth} />
}
