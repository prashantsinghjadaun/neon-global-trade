import {
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  type FormEvent,
  type Ref,
} from 'react'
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
  const [savedAt, setSavedAt] = useState<string | null>(null)
  const [entries, setEntries] = useState<Entry[]>([])
  const panel = useRef<HTMLDivElement>(null)

  // Synchronise the saved list only. A draft belongs to the tab where it was typed.
  const showEntries = useCallback((list: Entry[]) => {
    setEntries(list)
    setSavedAt((id) => (list.some((item) => item.savedAt === id) ? id : null))
  }, [])

  const refreshEntries = useCallback(() => {
    try {
      const list = readEntries()
      showEntries(list)
      return list
    } catch {
      // Hide exports we cannot verify. Never write back a failed read.
      showEntries([])
      return null
    }
  }, [showEntries])

  useEffect(() => {
    function onStorage(event: StorageEvent) {
      if (event.key === storageKey || event.key === null) refreshEntries()
    }
    function onVisible() {
      if (document.visibilityState === 'visible') refreshEntries()
    }
    window.addEventListener('storage', onStorage)
    window.addEventListener('focus', refreshEntries)
    document.addEventListener('visibilitychange', onVisible)
    refreshEntries()
    return () => {
      window.removeEventListener('storage', onStorage)
      window.removeEventListener('focus', refreshEntries)
      document.removeEventListener('visibilitychange', onVisible)
    }
  }, [refreshEntries])

  function focusPanel() {
    panel.current?.focus({ preventScroll: true })
    panel.current?.scrollIntoView({ block: 'start' })
  }

  function begin(next: RequestContext) {
    setSavedAt(null)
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
    showEntries(list)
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
      setSavedAt(entry.savedAt)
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
    } catch {
      setError('Could not remove this entry. Check browser storage permissions.')
    }
  }

  function download(id: string) {
    // Another tab may have removed the record before its storage event arrives.
    const list = refreshEntries()
    const entry = list?.find((item) => item.savedAt === id)
    if (!entry) {
      setError(list ? 'This enquiry is no longer saved.' : 'Unable to read saved enquiries.')
      return
    }
    setError('')
    const link = document.createElement('a')
    link.download = 'neon-enquiry.json'
    link.href = 'data:application/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(entry, null, 2))
    link.click()
  }

  function field(key: Field) {
    const { label, limit, autoComplete } = fields[key]
    const problem = showErrors && validate(key, values[key], emailMismatch)
    const props = {
      id: 'enquiry-' + key,
      name: key,
      value: values[key],
      autoComplete,
      maxLength: limit,
      required: true,
      'aria-invalid': problem ? true : undefined,
      'aria-describedby': problem ? key + '-error' : undefined,
      onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setValues({ ...values, [key]: e.target.value })
        if (key === 'email') setEmailMismatch(e.target.validity.typeMismatch)
        if (key === 'requirement') setEdited(!!e.target.value.trim())
      },
    }
    return (
      <div className={key === 'message' ? 'full' : ''}>
        <label htmlFor={props.id}>{label}</label>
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
      </div>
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
    <section id="contact" data-nav="contact" data-section="16" className="section bg-cloud">
      <div className="shell contact-layout">
        <div className="contact-copy">
          <Heading label="Global business enquiry" title="Ready to start your global trade journey?" />
          <div className="shortcuts">
            {shortcuts.map(([value, label, shortLabel]) => (
              <button
                key={value}
                aria-pressed={!savedAt && type === value}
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
          {savedAt ? (
            <div className="saved" role="status">
              <CheckCircle2 size={38} />
              <h3>Saved on this device</h3>
              <p>Nothing was sent to Neon. On a shared device, delete your saved entry below.</p>
              <button className="btn btn-primary" onClick={() => begin({ type: 'Business quote' })}>
                New enquiry <ArrowRight size={18} />
              </button>
            </div>
          ) : (
            <>
              <h3>Business enquiry</h3>
              <p className="local-note">
                <HardDrive size={19} />
                Use sample data for this demo. Enquiries stay in this browser. Nothing is sent to
                Neon. Delete saved entries on shared devices.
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
                <div>
                  <label htmlFor="enquiry-type">Enquiry type</label>
                  <select
                    id="enquiry-type"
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
                </div>
                {field('requirement')}
                {field('message')}
                <button className="btn btn-primary full" type="submit">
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
              <p>Deleting an enquiry leaves any downloaded files on this device.</p>
              {entries.map((item) => (
                <div key={item.savedAt}>
                  <p>
                    {item.type} · {item.requirement}
                    <br />
                    <small>{new Date(item.savedAt).toLocaleString()}</small>
                  </p>
                  <button
                    className="download-entry"
                    aria-label={`Download ${item.requirement} as JSON`}
                    onClick={() => download(item.savedAt)}
                  >
                    <Download size={18} />
                  </button>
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
