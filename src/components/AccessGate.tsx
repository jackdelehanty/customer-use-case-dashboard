import { useEffect, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import { LockKeyhole } from 'lucide-react'
import { isApprovedEmail, normalizeEmail } from '../data/access'
import { opportunityProfile } from '../data/roadmap'
import { recordAccessEvent } from '../services/accessLog'

const accessStorageKey = 'customer-opportunity-dashboard-approved-email'

interface AccessGateProps {
  children: ReactNode
}

export function AccessGate({ children }: AccessGateProps) {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [approvedEmail, setApprovedEmail] = useState(() => {
    const storedEmail = normalizeEmail(window.localStorage.getItem(accessStorageKey) ?? '')
    return isApprovedEmail(storedEmail) ? storedEmail : ''
  })

  useEffect(() => {
    if (!approvedEmail) {
      return
    }

    recordAccessEvent(approvedEmail)
  }, [approvedEmail])

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const normalizedEmail = normalizeEmail(email)

    if (!isApprovedEmail(normalizedEmail)) {
      setError('This email is not currently approved for this briefing.')
      return
    }

    window.localStorage.setItem(accessStorageKey, normalizedEmail)
    setApprovedEmail(normalizedEmail)
    setError('')
  }

  if (approvedEmail) {
    return <>{children}</>
  }

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-10 text-white sm:px-6">
      <section className="mx-auto flex min-h-[calc(100svh-5rem)] max-w-xl flex-col justify-center">
        <div className="rounded-lg border border-white/10 bg-white p-6 text-slate-950 shadow-2xl sm:p-8">
          <div className="mb-8 flex flex-wrap items-center gap-4">
            <span className="inline-flex h-12 items-center rounded-lg border border-slate-200 bg-slate-50 px-4 text-sm font-semibold text-slate-900">
              {opportunityProfile.customerName}
            </span>
            <span aria-hidden="true" className="h-10 w-px bg-slate-200" />
            <span className="text-xl font-semibold text-orange-600">UiPath</span>
          </div>

          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-orange-100 text-orange-700">
            <LockKeyhole aria-hidden="true" className="h-6 w-6" />
          </div>
          <h1 className="text-3xl font-semibold text-slate-950">Access required</h1>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            Enter an approved email address to view the customer opportunity dashboard.
          </p>

          <form className="mt-6" onSubmit={handleSubmit}>
            <label className="text-sm font-semibold text-slate-800" htmlFor="access-email">
              Approved email
            </label>
            <input
              autoComplete="email"
              className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-base text-slate-950 outline-none transition focus:border-orange-500 focus:ring-4 focus:ring-orange-100"
              id="access-email"
              inputMode="email"
              onChange={(event) => {
                setEmail(event.target.value)
                setError('')
              }}
              placeholder="name@company.com"
              type="email"
              value={email}
            />
            {error && (
              <p className="mt-3 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-sm font-semibold text-rose-700">
                {error}
              </p>
            )}
            <button
              className="mt-5 w-full rounded-lg bg-orange-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600"
              type="submit"
            >
              View dashboard
            </button>
          </form>
        </div>
      </section>
    </main>
  )
}
