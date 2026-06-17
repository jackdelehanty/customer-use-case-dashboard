import { useMemo, useState } from 'react'
import { Calculator, Clock, DollarSign, RotateCcw, Target, TrendingUp, type LucideIcon } from 'lucide-react'

type ValueInputKey =
  | 'monthlyVolume'
  | 'baselineMinutes'
  | 'targetMinutes'
  | 'loadedHourlyCost'
  | 'realizationRate'
  | 'oneTimeImplementationCost'
  | 'annualProgramCost'

type ValueInputs = Record<ValueInputKey, number>

interface FieldConfig {
  key: ValueInputKey
  label: string
  detail: string
  min?: number
  max?: number
  step?: number
  prefix?: string
  suffix?: string
}

const defaultInputs: ValueInputs = {
  monthlyVolume: 12000,
  baselineMinutes: 8,
  targetMinutes: 4,
  loadedHourlyCost: 45,
  realizationRate: 75,
  oneTimeImplementationCost: 75000,
  annualProgramCost: 60000,
}

const fields: FieldConfig[] = [
  {
    key: 'monthlyVolume',
    label: 'Monthly work items',
    detail: 'Average number of items included in the first release each month.',
    min: 0,
    step: 100,
  },
  {
    key: 'baselineMinutes',
    label: 'Baseline minutes',
    detail: 'Current average manual effort per work item.',
    min: 0,
    step: 0.5,
    suffix: 'min',
  },
  {
    key: 'targetMinutes',
    label: 'Target minutes',
    detail: 'Expected average effort per work item after Phase 1 support.',
    min: 0,
    step: 0.5,
    suffix: 'min',
  },
  {
    key: 'loadedHourlyCost',
    label: 'Loaded hourly cost',
    detail: 'Fully loaded hourly cost for the team performing the work.',
    min: 0,
    step: 1,
    prefix: '$',
  },
  {
    key: 'realizationRate',
    label: 'Realization rate',
    detail: 'Share of modeled savings expected to be realized in year one.',
    min: 0,
    max: 100,
    step: 5,
    suffix: '%',
  },
  {
    key: 'oneTimeImplementationCost',
    label: 'Implementation cost',
    detail: 'One-time implementation or services cost for the first release.',
    min: 0,
    step: 5000,
    prefix: '$',
  },
  {
    key: 'annualProgramCost',
    label: 'Annual program cost',
    detail: 'Annual license, support, or run cost to include in the value model.',
    min: 0,
    step: 5000,
    prefix: '$',
  },
]

const currencyFormatter = new Intl.NumberFormat('en-US', {
  currency: 'USD',
  maximumFractionDigits: 0,
  style: 'currency',
})

const numberFormatter = new Intl.NumberFormat('en-US', {
  maximumFractionDigits: 0,
})

const formatCurrency = (value: number) => currencyFormatter.format(Math.round(value))
const formatNumber = (value: number) => numberFormatter.format(Math.round(value))
const formatMonths = (value: number) => {
  if (!Number.isFinite(value) || value <= 0) {
    return 'n/a'
  }

  return `${value.toFixed(1)} mo`
}

export function ValueCalculator() {
  const [inputs, setInputs] = useState<ValueInputs>(defaultInputs)

  const outputs = useMemo(() => {
    const annualVolume = inputs.monthlyVolume * 12
    const minutesSavedPerItem = Math.max(inputs.baselineMinutes - inputs.targetMinutes, 0)
    const grossHoursReturned = (annualVolume * minutesSavedPerItem) / 60
    const realizedHoursReturned = grossHoursReturned * (inputs.realizationRate / 100)
    const grossCapacityValue = realizedHoursReturned * inputs.loadedHourlyCost
    const yearOneNetValue =
      grossCapacityValue - inputs.annualProgramCost - inputs.oneTimeImplementationCost
    const runRateNetValue = grossCapacityValue - inputs.annualProgramCost
    const monthlyGrossValue = grossCapacityValue / 12
    const paybackMonths =
      monthlyGrossValue > 0 ? inputs.oneTimeImplementationCost / monthlyGrossValue : 0

    return {
      annualVolume,
      grossCapacityValue,
      grossHoursReturned,
      minutesSavedPerItem,
      paybackMonths,
      realizedHoursReturned,
      runRateNetValue,
      yearOneNetValue,
    }
  }, [inputs])

  const updateInput = (key: ValueInputKey, value: number) => {
    setInputs((current) => ({ ...current, [key]: Number.isFinite(value) ? value : 0 }))
  }

  return (
    <div className="mt-5 rounded-lg border border-slate-200 bg-slate-50 p-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
            <Calculator aria-hidden="true" className="h-4 w-4 text-orange-600" />
            Editable first-release model
          </div>
          <p className="mt-1 text-xs leading-5 text-slate-500">
            Model capacity value from volume, effort reduction, labor cost, and program cost.
          </p>
        </div>
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600"
          onClick={() => setInputs(defaultInputs)}
        >
          <RotateCcw aria-hidden="true" className="h-4 w-4" />
          Reset
        </button>
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-[1fr_1fr]">
        <div className="grid gap-3">
          {fields.map((field) => (
            <NumberField
              key={field.key}
              field={field}
              value={inputs[field.key]}
              onChange={(value) => updateInput(field.key, value)}
            />
          ))}
        </div>

        <div className="grid gap-3">
          <MetricCard
            icon={Clock}
            label="Hours returned"
            value={formatNumber(outputs.realizedHoursReturned)}
            detail={`${outputs.minutesSavedPerItem.toFixed(1)} minutes saved per item after realization`}
            tone="sky"
          />
          <MetricCard
            icon={DollarSign}
            label="Gross capacity value"
            value={formatCurrency(outputs.grossCapacityValue)}
            detail={`${formatNumber(outputs.annualVolume)} annual work items modeled`}
            tone="emerald"
          />
          <MetricCard
            icon={Target}
            label="Year-one net value"
            value={formatCurrency(outputs.yearOneNetValue)}
            detail="Gross capacity value less implementation and annual program cost"
            tone={outputs.yearOneNetValue >= 0 ? 'emerald' : 'amber'}
          />
          <MetricCard
            icon={TrendingUp}
            label="Run-rate net value"
            value={formatCurrency(outputs.runRateNetValue)}
            detail={`Estimated implementation payback: ${formatMonths(outputs.paybackMonths)}`}
            tone="slate"
          />
        </div>
      </div>
    </div>
  )
}

interface NumberFieldProps {
  field: FieldConfig
  value: number
  onChange: (value: number) => void
}

function NumberField({ field, value, onChange }: NumberFieldProps) {
  return (
    <label className="rounded-lg border border-slate-200 bg-white p-3">
      <span className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-sm font-semibold text-slate-900">{field.label}</span>
        <span className="text-xs font-semibold text-slate-500">
          {field.prefix}
          {value}
          {field.suffix}
        </span>
      </span>
      <input
        className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-950 outline-none transition focus:border-orange-500 focus:ring-4 focus:ring-orange-100"
        max={field.max}
        min={field.min}
        onChange={(event) => onChange(Number(event.target.value))}
        step={field.step ?? 1}
        type="number"
        value={value}
      />
      <span className="mt-2 block text-xs leading-5 text-slate-500">{field.detail}</span>
    </label>
  )
}

interface MetricCardProps {
  detail: string
  icon: LucideIcon
  label: string
  tone: 'amber' | 'emerald' | 'sky' | 'slate'
  value: string
}

const metricToneClasses: Record<MetricCardProps['tone'], string> = {
  amber: 'border-amber-200 bg-amber-50 text-amber-800',
  emerald: 'border-emerald-200 bg-emerald-50 text-emerald-800',
  sky: 'border-sky-200 bg-sky-50 text-sky-800',
  slate: 'border-slate-200 bg-white text-slate-800',
}

function MetricCard({ detail, icon: Icon, label, tone, value }: MetricCardProps) {
  return (
    <article className={`rounded-lg border p-4 ${metricToneClasses[tone]}`}>
      <div className="flex items-start gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/80">
          <Icon aria-hidden="true" className="h-5 w-5" />
        </span>
        <div>
          <p className="text-xs font-semibold uppercase opacity-75">{label}</p>
          <p className="mt-1 text-2xl font-semibold text-slate-950">{value}</p>
          <p className="mt-1 text-xs leading-5 opacity-80">{detail}</p>
        </div>
      </div>
    </article>
  )
}
