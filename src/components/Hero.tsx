import { useImperativeHandle, useRef, useState, type Ref } from 'react'
import {
  ArrowDown,
  ArrowLeft,
  ArrowLeftRight,
  ArrowRight,
  ChevronDown,
  MapPin,
  Package,
} from 'lucide-react'
import { cargoTypes, modes, type CargoType, type Enquire } from '../data/trade'
import { Photo } from './Shared'

type RouteHandle = { requestQuote: () => void }

function RouteForm({
  ref,
  enquire,
  index,
  select,
}: {
  ref: Ref<RouteHandle>
  enquire: Enquire
  index: number
  select: (index: number) => void
}) {
  const [fields, setFields] = useState({ origin: '', destination: '' })
  const [cargo, setCargo] = useState<CargoType | ''>('')
  const [invalid, setInvalid] = useState(false)
  const mode = modes[index].name
  const origin = fields.origin.trim()
  const destination = fields.destination.trim()
  const errors = {
    origin: origin.length < 2 ? 'Enter a departure city or location.' : '',
    destination:
      destination.length < 2
        ? 'Enter an arrival city or location.'
        : origin.toLowerCase() === destination.toLowerCase()
          ? 'Choose a different destination.'
          : '',
  }

  // Start enquiry is the sole form submitter, including implicit Enter submissions.
  useImperativeHandle(ref, () => ({ requestQuote: () => proceed('quote') }))

  function proceed(action: 'route' | 'quote') {
    const general = action === 'quote' && !origin && !destination
    if (!general && (errors.origin || errors.destination)) {
      setInvalid(true)
      document.getElementById(errors.origin ? 'origin' : 'destination')?.focus()
      return
    }
    setInvalid(false)
    enquire({
      type: 'Business quote',
      topic: modes[index].service,
      route: general ? undefined : { mode, origin, destination },
      cargoType: cargo || undefined,
    })
  }

  function location(field: 'origin' | 'destination', label: string) {
    return (
      <div className={'route-field ' + field}>
        <label className="control">
          <MapPin size={20} />
          <span>{label}</span>
          <input
            id={field}
            value={fields[field]}
            placeholder={modes[index].location}
            maxLength={90}
            required
            aria-invalid={invalid && !!errors[field]}
            aria-describedby={invalid && errors[field] ? field + '-error' : undefined}
            onChange={(e) => setFields({ ...fields, [field]: e.target.value })}
          />
        </label>
        {invalid && errors[field] && (
          <p id={field + '-error'} className="error">
            {errors[field]}
          </p>
        )}
      </div>
    )
  }

  return (
    <form
      className="shell route-panel"
      id="route-form"
      onSubmit={(event) => {
        event.preventDefault()
        proceed('route')
      }}
      noValidate
      aria-label="Trade enquiry"
    >
      <div className="route-top flex items-center">
        <h2>Trade enquiry</h2>
        <fieldset className="flex">
          <legend className="sr-only">Transport mode</legend>
          {modes.map(({ icon: Icon, name }, i) => (
            <label key={name}>
              <input
                className="sr-only"
                type="radio"
                name="transport"
                checked={index === i}
                onChange={() => select(i)}
              />
              <Icon size={21} />
              {name}
            </label>
          ))}
        </fieldset>
      </div>
      <div className="route-bottom">
        {location('origin', 'Origin')}
        <button
          type="button"
          className="swap"
          aria-label="Swap origin and destination"
          onClick={() => setFields({ origin: destination, destination: origin })}
        >
          <ArrowLeftRight size={17} />
        </button>
        {location('destination', 'Destination')}
        <label className="control cargo">
          <Package size={20} />
          <span>Cargo type</span>
          <select value={cargo} onChange={(e) => setCargo(e.target.value as CargoType | '')}>
            <option value="">Select (optional)</option>
            {cargoTypes.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
          <ChevronDown className="select-icon" size={17} />
        </label>
        <button className="btn btn-dark" type="submit">
          Start enquiry <ArrowRight size={19} />
        </button>
      </div>
    </form>
  )
}

type PhotoState = 'loading' | 'ready' | 'failed' | 'retrying'

export function Hero({ enquire }: { enquire: Enquire }) {
  const route = useRef<RouteHandle>(null)
  const [index, setIndex] = useState(0)
  const current = modes[index]
  const [photos, setPhotos] = useState<Partial<Record<number, PhotoState>>>({ 0: 'loading' })
  const [previous, setPrevious] = useState<number>()
  const retry = useRef<HTMLButtonElement>(null)
  const next = useRef<HTMLButtonElement>(null)
  const photoState = photos[index]
  const visible = photoState === 'loading' ? previous : index

  // A late result updates only its own slide. Selection alone decides what to show.
  function markPhoto(i: number, status: PhotoState) {
    setPhotos((states) => ({ ...states, [i]: status }))
  }

  function select(i: number) {
    if (photoState === 'ready') setPrevious(index)
    if (!photos[i]) markPhoto(i, 'loading')
    setIndex(i)
  }

  return (
    <section id="home" data-section="2" data-nav="home" aria-label="Global trade" tabIndex={-1}>
      <div className="hero" data-slide={index + 1}>
        <div className="shell hero-inner">
          <div className="hero-content">
            <p className="eyebrow">Import &nbsp; / &nbsp; Export &nbsp; / &nbsp; Logistics</p>
            <div aria-live="polite" aria-atomic="true" className="slide-copy">
              <h1 key={current.name}>
                {current.title[0]}
                <span>{current.title[1]}.</span>
              </h1>
              {/* Size the shared copy area to the longest description at this width. */}
              <div className="slide-description">
                {modes.map(({ name, copy }, i) => (
                  <p key={name} aria-hidden={index !== i}>
                    {copy}
                  </p>
                ))}
              </div>
            </div>
            <div className="hero-actions flex">
              <button
                className="btn btn-primary"
                id="request-quote"
                type="button"
                onClick={() => route.current?.requestQuote()}
              >
                Request a quote <ArrowRight size={19} />
              </button>
              <a className="text-link" href="#services">
                Explore services <ArrowDown size={18} />
              </a>
            </div>
          </div>
        </div>
        <div className="freight-visual">
          <div className="freight-photos">
            {modes.map(({ image, alt }, i) =>
              photos[i] && photos[i] !== 'failed' ? (
                <Photo
                  key={image}
                  image={image}
                  alt={alt}
                  data-visible={i === (visible ?? index)}
                  aria-hidden={i !== index || photoState !== 'ready'}
                  className={`hero-image ${image}`}
                  loading="eager"
                  fetchPriority="high"
                  onLoad={() => {
                    if (i === index && retry.current?.matches(':focus')) {
                      next.current?.focus({ preventScroll: true })
                    }
                    markPhoto(i, 'ready')
                  }}
                  onError={() => markPhoto(i, 'failed')}
                />
              ) : null,
            )}
            {(photoState === 'failed' || photoState === 'retrying' || visible === undefined) && (
              <div className="freight-placeholder dark">
                <current.icon aria-hidden="true" />
                <p role="status">
                  {photoState === 'failed'
                    ? current.service + ' photo unavailable.'
                    : 'Loading ' + current.service.toLowerCase() + ' photo…'}
                </p>
                {photoState !== 'loading' && (
                  <button
                    type="button"
                    ref={retry}
                    aria-disabled={photoState === 'retrying'}
                    onClick={() => photoState === 'failed' && markPhoto(index, 'retrying')}
                  >
                    Retry photo
                  </button>
                )}
              </div>
            )}
          </div>
          <div className="slide-controls flex items-center">
            <span className="slide-position" aria-live="polite">
              <span className="sr-only">
                {current.service}, slide {index + 1} of {modes.length}
              </span>
              <span aria-hidden="true">0{index + 1}</span>
              <span className="slide-track" aria-hidden="true">
                <i style={{ transform: `translateX(${index * 100}%)` }} />
              </span>
              <span aria-hidden="true">0{modes.length}</span>
            </span>
            <button
              aria-label="Previous slide"
              onClick={() => select((index + modes.length - 1) % modes.length)}
            >
              <ArrowLeft size={20} />
            </button>
            <button ref={next} aria-label="Next slide" onClick={() => select((index + 1) % modes.length)}>
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </div>
      <div className="route-band">
        <RouteForm ref={route} enquire={enquire} index={index} select={select} />
      </div>
    </section>
  )
}
