import { useImperativeHandle, useRef, useState, type FormEvent, type Ref } from 'react'
import { ArrowRight, CheckCircle2, Download, HardDrive, Save, Trash2, X } from 'lucide-react'
import { enquiryTypes, services, type Enquire, type RequestContext } from '../data/trade'
import {
  empty,
  fields,
  readEntries,
  shortcuts,
  storageKey,
  validate,
  type Entry,
  type Field,
} from '../data/enquiry'
import { Heading } from './Shared'

export type ContactHandle = { begin: Enquire }

export function Contact({ ref }: { ref: Ref<ContactHandle> }) {
  const [context, setContext] = useState<RequestContext>({ type: 'Business quote' })
  const [values, setValues] = useState(empty)
  const [emailMismatch, setEmailMismatch] = useState(false)
  const [edited, setEdited] = useState(false)
  const [showErrors, setShowErrors] = useState(false)
  const [error, setError] = useState('')
  const [saved, setSaved] = useState(false)
  const [entries, setEntries] = useState<Entry[]>(() => {
    try {
      return readEntries()
    } catch {
      return []
    }
  })
  const panel = useRef<HTMLDivElement>(null)

  function focusPanel() {
    panel.current?.focus({ preventScroll: true })
    panel.current?.scrollIntoView({ block: 'start' })
  }

  function begin(next: RequestContext) {
    setSaved(false)
    setShowErrors(false)
    setError('')
    const { topic } = next
    const service = services.find((item) => item.title === topic)
    const mode = service && 'name' in service ? service.name : undefined
    setContext((previous) => {
      const route = previous.route && mode ? { ...previous.route, mode } : previous.route
      // An explicit empty route/cargo clears the last quote. Other CTAs keep the shipment.
      return { ...previous, route, ...next }
    })
    if (topic && !edited) setValues((previous) => ({ ...previous, requirement: topic }))
    focusPanel()
  }

  useImperativeHandle(ref, () => ({ begin }))

  function updateStorage(list: Entry[]) {
    if (list.length) localStorage.setItem(storageKey, JSON.stringify(list))
    else localStorage.removeItem(storageKey)
    setEntries(list)
    setError('')
  }

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const email = e.currentTarget.elements.namedItem('email') as HTMLInputElement
    const mismatch = email.validity.typeMismatch
    setEmailMismatch(mismatch)
    const invalid = (Object.keys(fields) as Field[]).find((key) => validate(key, values[key], mismatch))
    if (invalid) {
      setShowErrors(true)
      const target = e.currentTarget.elements.namedItem(invalid) as HTMLInputElement
      target.focus({ preventScroll: true })
      target.scrollIntoView({ block: 'center' })
      return
    }
    try {
      const entry: Entry = { ...context, ...values, savedAt: new Date().toISOString() }
      for (const key of Object.keys(fields) as Field[]) entry[key] = entry[key].trim()
      updateStorage([entry, ...readEntries()])
      setSaved(true)
      setContext({ type: 'Business quote' })
      setValues(empty)
      setEdited(false)
      setShowErrors(false)
      focusPanel()
    } catch {
      setError(
        'Could not save this enquiry. Check browser storage permissions or space. Your details are still in the form.',
      )
    }
  }

  function remove(savedAt: string) {
    try {
      updateStorage(readEntries().filter((item) => item.savedAt !== savedAt))
      if (entries[0]?.savedAt === savedAt) setSaved(false)
    } catch {
      setError('Could not remove this entry. Check browser storage permissions.')
    }
  }

  function field(key: Field) {
    const { label, limit, autoComplete } = fields[key]
    const problem = showErrors && validate(key, values[key], emailMismatch)
    const props = {
      name: key,
      value: values[key],
      autoComplete,
      maxLength: limit,
      required: true,
      'aria-invalid': !!problem,
      'aria-describedby': problem ? key + '-error' : undefined,
      onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setValues({ ...values, [key]: e.target.value })
        if (key === 'email') setEmailMismatch(e.target.validity.typeMismatch)
        if (key === 'requirement') setEdited(!!e.target.value.trim())
      },
    }
    return (
      <label className={key === 'message' ? 'full' : ''}>
        {label}
        {key === 'message' ? (
          <textarea
            {...props}
            rows={4}
            placeholder={
              context.type === 'Feedback'
                ? 'Describe your experience and what could improve.'
                : 'Include quantities, dates or any specific requirements.'
            }
          />
        ) : (
          <input {...props} type={key === 'email' ? 'email' : 'text'} />
        )}
        {problem && (
          <span className="error" id={key + '-error'}>
            {problem}
          </span>
        )}
      </label>
    )
  }

  function contextLine(label: string, text: string, clear: Partial<RequestContext>) {
    return (
      <div className="context-line">
        <span>{text}</span>
        <button aria-label={`Remove ${label}`} onClick={() => setContext({ ...context, ...clear })}>
          <X size={18} />
        </button>
      </div>
    )
  }

  const { type, route, topic, productCategory, cargoType } = context
  return (
    <section id="contact" data-nav="contact" data-section="16" className="section">
      <div className="shell contact-layout">
        <div className="contact-copy">
          <Heading label="Global business enquiry" title="Ready to start your global trade journey?" />
          <div className="shortcuts">
            {shortcuts.map(([value, label, shortLabel]) => (
              <button
                key={value}
                aria-pressed={!saved && type === value}
                onClick={() => begin({ type: value })}
              >
                <span className="shortcut-full">{label}</span>
                <span className="shortcut-short">{shortLabel}</span>
                <ArrowRight size={18} />
              </button>
            ))}
          </div>
        </div>
        <div ref={panel} tabIndex={-1} className="enquiry-panel">
          {saved ? (
            <div className="saved" role="status">
              <CheckCircle2 size={38} />
              <h3>Saved on this device</h3>
              <p>Nothing was sent to Neon. On a shared device, delete your saved entry below.</p>
              <button className="btn btn-blue" onClick={() => begin({ type: 'Business quote' })}>
                New enquiry <ArrowRight size={18} />
              </button>
            </div>
          ) : (
            <>
              <h3>Business enquiry</h3>
              <p className="local-note">
                <HardDrive size={19} />
                Internship demo. Use sample data for all fields. Enquiries stay in this browser and
                are never sent externally. Delete saved entries on shared devices.
              </p>
              {route &&
                contextLine('route', `${route.mode} · ${route.origin} → ${route.destination}`, {
                  route: undefined,
                })}
              {cargoType && contextLine('cargo type', `Cargo · ${cargoType}`, { cargoType: undefined })}
              {productCategory && productCategory !== values.requirement &&
                contextLine('product category', `Product · ${productCategory}`, {
                  productCategory: undefined,
                  topic: topic === productCategory ? undefined : topic,
                })}
              {edited && topic && topic !== productCategory && topic !== values.requirement &&
                contextLine('selected topic', topic, { topic: undefined })}
              <form id="enquiry-form" noValidate onSubmit={submit} aria-label="Business enquiry">
                {field('fullName')}
                {field('company')}
                {field('email')}
                {field('country')}
                <label>
                  Enquiry type
                  <select
                    name="type"
                    value={type}
                    required
                    onChange={(e) =>
                      setContext({ ...context, type: e.target.value as RequestContext['type'] })
                    }
                  >
                    {enquiryTypes.map((item) => (
                      <option key={item}>{item}</option>
                    ))}
                  </select>
                </label>
                {field('requirement')}
                {field('message')}
                <button className="btn btn-blue full" type="submit">
                  Save enquiry locally <Save size={18} />
                </button>
              </form>
            </>
          )}
          {error && (
            <p className="error" role="alert">
              {error}
            </p>
          )}
          {entries.length > 0 && (
            <details className="local-entries">
              <summary>Saved enquiries on this device ({entries.length})</summary>
              {entries.map((item) => (
                <div key={item.savedAt}>
                  <p>
                    {item.type} · {item.requirement}
                    <br />
                    <small>{new Date(item.savedAt).toLocaleString()}</small>
                  </p>
                  <a
                    aria-label={`Download ${item.requirement} as JSON`}
                    download="neon-enquiry.json"
                    href={
                      'data:application/json;charset=utf-8,' +
                      encodeURIComponent(JSON.stringify(item, null, 2))
                    }
                  >
                    <Download size={18} />
                  </a>
                  <button
                    aria-label={`Delete saved enquiry for ${item.requirement}`}
                    onClick={() => remove(item.savedAt)}
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
            </details>
          )}
        </div>
      </div>
    </section>
  )
}
