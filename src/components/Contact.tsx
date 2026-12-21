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
  writeEntries,
  type Entry,
  type Field,
  type StoredEnquiries,
} from '../data/enquiry'
import { Heading } from './Shared'

const readWarnings = {
  malformed: 'Saved enquiry data is damaged. You can keep it or remove it to save again.',
  unsupported: 'Saved enquiries use an unsupported format. You can keep them or remove them to save again.',
  unavailable: 'Browser storage is unavailable. Allow storage for this site and try again.',
}

export type ContactHandle = { begin: Enquire }

export function Contact({ ref }: { ref: Ref<ContactHandle> }) {
  const [context, setContext] = useState<RequestContext>({ type: 'Business quote' })
  const [values, setValues] = useState(empty)
  const [emailMismatch, setEmailMismatch] = useState(false)
  const [edited, setEdited] = useState(false)
  const [showErrors, setShowErrors] = useState(false)
  const [feedback, setFeedback] = useState<{ role: 'alert' | 'status'; text: string }>()
  const [savedAt, setSavedAt] = useState<string | null>(null)
  const [storage, setStorage] = useState<StoredEnquiries>({ kind: 'absent', entries: [] })
  const [pendingRemoval, setPendingRemoval] = useState<string | null>(null)
  const saveButton = useRef<HTMLButtonElement>(null)
  const entries = 'entries' in storage ? storage.entries : []
  const warning = 'entries' in storage ? '' : readWarnings[storage.kind]
  const panel = useRef<HTMLDivElement>(null)

  // Synchronise the saved list only. A draft belongs to the tab where it was typed.
  const showEntries = useCallback((next: StoredEnquiries) => {
    setStorage(next)
    setSavedAt(id => 'entries' in next && next.entries.some(item => item.savedAt === id) ? id : null)
    setPendingRemoval(raw => 'raw' in next && next.raw === raw ? raw : null)
    setFeedback(undefined)
  }, [])

  const refreshEntries = useCallback(() => {
    const next = readEntries()
    showEntries(next)
    return next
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
    setPendingRemoval(null)
    setShowErrors(false)
    setFeedback(undefined)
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

  function updateStorage(list: Entry[], failure: string) {
    if (writeEntries(list) === 'write-failed') {
      setFeedback({ role: 'alert', text: failure })
      return false
    }
    showEntries({ kind: list.length ? 'valid' : 'absent', entries: list })
    return true
  }

  function confirmRemoval() {
    // Check the exact bytes again, even if another tab's storage event is still queued.
    const current = refreshEntries()
    setPendingRemoval(null)
    if (!('raw' in current) || current.raw !== pendingRemoval) {
      if ('entries' in current) {
        setFeedback({ role: 'status', text: 'Saved enquiries changed. Nothing was removed.' })
      }
    } else if (updateStorage([], 'Could not remove the unreadable data. Check storage permissions.')) {
      setFeedback({ role: 'status', text: 'Saved enquiry data removed. You can save your draft now.' })
    }
    saveButton.current?.focus({ preventScroll: true })
  }

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setPendingRemoval(null)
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
    const current = refreshEntries()
    if (!('entries' in current)) {
      setFeedback({ role: 'alert', text: readWarnings[current.kind] + ' Your draft is still here.' })
      return
    }
    const entry: Entry = { ...context, ...values, savedAt: new Date().toISOString() }
    for (const key of Object.keys(fields) as Field[]) entry[key] = entry[key].trim()
    const failure = 'Could not save this enquiry. Check storage permissions or space. Your draft is still here.'
    if (!updateStorage([entry, ...current.entries], failure)) return
    setSavedAt(entry.savedAt)
    setContext({ type: 'Business quote' })
    setValues(empty)
    setEdited(false)
    setShowErrors(false)
    focusPanel()
  }

  function remove(savedAt: string) {
    const current = refreshEntries()
    if (!('entries' in current)) return
    updateStorage(
      current.entries.filter(item => item.savedAt !== savedAt),
      'Could not remove this entry. Check browser storage permissions.',
    )
  }

  function download(id: string) {
    // Another tab may have removed the record before its storage event arrives.
    const current = refreshEntries()
    if (!('entries' in current)) return
    const entry = current.entries.find(item => item.savedAt === id)
    if (!entry) {
      setFeedback({ role: 'alert', text: 'This enquiry is no longer saved.' })
      return
    }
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
                <button ref={saveButton} className="btn btn-primary full" type="submit">
                  Save enquiry locally <Save size={18} />
                </button>
              </form>
            </>
          )}
          {(warning || feedback) && (
            <div className="storage-note">
              <p id="storage-message" role={feedback?.role ?? 'alert'}>
                {pendingRemoval !== null
                  ? 'Permanently remove all saved Neon enquiries in this browser, including any readable entries? Your draft and other site data will stay.'
                  : feedback?.text ?? warning}
              </p>
              {'raw' in storage && (
                <div>
                  <button
                    type="button"
                    aria-describedby="storage-message"
                    onClick={() => {
                      setFeedback(undefined)
                      setPendingRemoval(pendingRemoval === null ? storage.raw : null)
                    }}
                  >
                    {pendingRemoval === null ? 'Review removal' : 'Cancel'}
                  </button>
                  {pendingRemoval !== null && (
                    <button type="button" aria-describedby="storage-message" onClick={confirmRemoval}>
                      Confirm removal
                    </button>
                  )}
                </div>
              )}
            </div>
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
