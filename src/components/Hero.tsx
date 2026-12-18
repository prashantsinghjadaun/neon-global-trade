import { useState, type FormEvent } from 'react'
import {
  ArrowDown,
  ArrowLeftRight,
  ArrowRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Package,
  Route as RouteIcon,
} from 'lucide-react'
import { modes, type Enquire, type Route } from '../data/trade'
import { Photo } from './Shared'

function RouteForm({
  enquire,
  index,
  select,
}: {
  enquire: Enquire
  index: number
  select: (index: number) => void
}) {
  const [fields, setFields] = useState({ origin: '', destination: '' })
  const [cargo, setCargo] = useState('')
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

  function proceed(e: FormEvent) {
    e.preventDefault()
    if (errors.origin || errors.destination) {
      setInvalid(true)
      document.getElementById(errors.origin ? 'origin' : 'destination')?.focus()
      return
    }
    setInvalid(false)
    const route: Route = { mode, origin, destination }
    enquire({
      type: 'Business quote',
      topic: [mode === 'Land' ? 'Land transportation' : mode + ' freight', cargo]
        .filter(Boolean)
        .join(' · '),
      route,
    })
  }

  function location(field: 'origin' | 'destination', label: string) {
    return (
      <div className={'route-field ' + field}>
        <label className="control">
          <MapPin size={21} />
          <span className="sr-only">{label}</span>
          <input
            id={field}
            value={fields[field]}
            placeholder={label}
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
      onSubmit={proceed}
      noValidate
      aria-label="Trade enquiry"
    >
      <div className="route-top flex items-center">
        <h2>
          <RouteIcon size={23} />
          Trade Enquiry
        </h2>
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
          <Package size={21} />
          <span className="sr-only">Cargo type (optional)</span>
          <select value={cargo} onChange={(e) => setCargo(e.target.value)}>
            <option value="">Cargo type</option>
            {[
              'General cargo',
              'Perishable goods',
              'Fragile goods',
              'Bulk goods',
              'Oversized cargo',
              'Other cargo',
            ].map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
          <ChevronDown size={17} />
        </label>
        <button className="btn btn-blue" type="submit">
          Start Enquiry <ArrowRight size={19} />
        </button>
      </div>
    </form>
  )
}

export function Hero({ enquire }: { enquire: Enquire }) {
  const [index, setIndex] = useState(0)
  const current = modes[index]
  return (
    <section id="home" data-section="2" data-nav="home" aria-label="Global trade" tabIndex={-1}>
      <div className="hero" data-slide={index + 1}>
        {modes.map(({ image, alt }, i) => (
          <Photo
            key={image}
            image={image}
            alt={alt}
            aria-hidden={i !== index}
            className={`hero-image ${image}`}
            loading={i === 0 ? 'eager' : 'lazy'}
            fetchPriority={i === 0 ? 'high' : 'low'}
          />
        ))}
        <div className="shell hero-inner">
          <div className="hero-content">
            <p className="eyebrow">Export &nbsp;·&nbsp; Import &nbsp;·&nbsp; Logistics</p>
            <div aria-live="polite" aria-atomic="true" key={current.name} className="slide-copy">
              <h1>
                {current.title[0]}
                <br />
                {current.title[1]}
                <span>.</span>
              </h1>
              <p>{current.copy}</p>
            </div>
            <div className="hero-actions flex">
              <button
                className="btn btn-blue"
                onClick={() =>
                  enquire({
                    type: 'Business quote',
                    topic:
                      modes[index].name === 'Land' ? 'Land transportation' : current.name + ' freight',
                  })
                }
              >
                Request a Quote <ArrowRight size={19} />
              </button>
              <a className="btn btn-glass" href="#services">
                Explore Services <ArrowDown size={18} />
              </a>
            </div>
          </div>
          <div className="slide-controls flex items-center">
            <span className="slide-position" aria-live="polite" aria-label={`Slide ${index + 1} of 3`}>
              0{index + 1}{' '}
              <span>
                <i style={{ transform: `translateX(${index * 100}%)` }} />
              </span>{' '}
              03
            </span>
            <button
              aria-label="Previous slide"
              onClick={() => setIndex((index + modes.length - 1) % modes.length)}
            >
              <ChevronLeft />
            </button>
            <button aria-label="Next slide" onClick={() => setIndex((index + 1) % modes.length)}>
              <ChevronRight />
            </button>
          </div>
        </div>
      </div>
      <RouteForm enquire={enquire} index={index} select={setIndex} />
    </section>
  )
}
