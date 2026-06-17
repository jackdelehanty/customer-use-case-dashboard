export const approvedEmails = [
  'sales.engineer@uipath.com',
  'customer.sponsor@example.com',
]

export const approvedEmailDomains = ['uipath.com', 'example.com']

export const normalizeEmail = (email: string) => email.trim().toLowerCase()

export const isApprovedEmail = (email: string) => {
  const normalizedEmail = normalizeEmail(email)

  if (approvedEmails.includes(normalizedEmail)) {
    return true
  }

  return approvedEmailDomains.some((domain) => normalizedEmail.endsWith(`@${domain}`))
}
