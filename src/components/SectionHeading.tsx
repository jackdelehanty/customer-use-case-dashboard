import type { ReactNode } from 'react'

interface SectionHeadingProps {
  eyebrow?: string
  title: string
  description?: string
  children?: ReactNode
}

export function SectionHeading({ eyebrow, title, description, children }: SectionHeadingProps) {
  return (
    <div className="app-rail mb-6 flex flex-col gap-4 md:mb-8 md:flex-row md:items-end md:justify-between">
      <div className="max-w-5xl">
        {eyebrow && (
          <p className="mb-2 text-sm font-semibold uppercase text-sky-700">{eyebrow}</p>
        )}
        <h2 className="text-3xl font-semibold text-slate-950 md:text-4xl">{title}</h2>
        {description && <p className="mt-3 text-base leading-7 text-slate-600">{description}</p>}
      </div>
      {children}
    </div>
  )
}
