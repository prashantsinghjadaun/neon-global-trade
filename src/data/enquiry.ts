import type { RequestContext } from './trade'

export const fields = {
  fullName: { label: 'Full name', autoComplete: 'name', limit: 100 },
  company: { label: 'Company name', autoComplete: 'organization', limit: 140 },
  email: { label: 'Business email', autoComplete: 'email', limit: 254 },
  country: { label: 'Country', autoComplete: 'country-name', limit: 90 },
  requirement: { label: 'Product or service', autoComplete: 'off', limit: 220 },
  message: { label: 'Message', autoComplete: 'off', limit: 2000 },
}

export const shortcuts = [
  ['Business quote', 'Request a business quote', 'Get a quote'],
  ['Partnership', 'Become a business partner', 'Partner with us'],
  ['Import', 'Submit an import enquiry', 'Import'],
  ['Export', 'Submit an export enquiry', 'Export'],
  ['General enquiry', 'Contact Neon', 'Contact'],
] as const

export type Field = keyof typeof fields
export type Details = Record<Field, string>
export type Entry = Details & RequestContext & { savedAt: string }
export const empty: Details = {
  fullName: '',
  company: '',
  email: '',
  country: '',
  requirement: '',
  message: '',
}
export const storageKey = 'neon.enquiries'

export function validate(key: Field, value: string, emailMismatch = false) {
  const text = value.trim()
  if (!text) return 'This field is required.'
  if (key === 'email') {
    const [mailbox, domain, extra] = text.split('@')
    const hostLabel = /^[a-z\d](?:[a-z\d-]{0,61}[a-z\d])?$/i
    if (
      emailMismatch ||
      !mailbox ||
      mailbox.startsWith('.') ||
      mailbox.endsWith('.') ||
      mailbox.includes('..') ||
      /\s/.test(mailbox) ||
      extra !== undefined ||
      !domain?.includes('.') ||
      !domain.split('.').every((part) => hostLabel.test(part))
    ) {
      return 'Enter a valid email, such as name@company.com.'
    }
  }
  if (key === 'message' && text.length < 10)
    return 'Use at least 10 characters to describe your enquiry.'
  if (key === 'fullName' && text.length < 2) return 'Enter your full name.'
  if (key === 'country' && text.length < 2) return 'Enter a country name or code.'
  return ''
}

export function readEntries(): Entry[] {
  const list: unknown = JSON.parse(localStorage.getItem(storageKey) ?? '[]')
  if (
    !Array.isArray(list) ||
    !list.every(
      (row) =>
        row &&
        typeof row.savedAt === 'string' &&
        typeof row.type === 'string' &&
        Object.keys(fields).every((k) => typeof row[k] === 'string'),
    )
  ) {
    throw new Error('Invalid saved enquiry data')
  }
  return list
}
