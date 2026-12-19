import { ArrowUpRight } from 'lucide-react'
import { approach, network } from '../data/operations'
import type { Enquire } from '../data/trade'
import { Heading, Photo } from './Shared'
import '../styles/network.css'

// The points are percentages of the illustration, independent of geographic coordinates.
const routes = {
  Buyer: { label: 'Buyer', x: 17, y: 60, path: 'M17 60 Q42 -24 80 43' },
  Supplier: { label: 'Supplier', x: 80, y: 43, path: 'M80 43 Q58 42 54 72' },
  Partnership: { label: 'Partner', x: 54, y: 72, path: 'M54 72 Q42 45 17 60' },
}

function TradeMap() {
  return (
    <figure className="network-figure">
      <div className="network-map" aria-hidden="true">
        <Photo image="network" alt="" />
        {network.map(({ type }) => {
          const { label, x, y, path } = routes[type]
          return (
            <div key={type} data-trace={type}>
              <svg viewBox="0 0 100 100" preserveAspectRatio="none">
                <path d={path} />
                <path className="route-signal" d={path} pathLength="1" />
              </svg>
              <span className="network-point" style={{ left: x + '%', top: y + '%' }}>
                {label}
              </span>
            </div>
          )
        })}
      </div>
      <figcaption>
        Illustrative routes only. Markers do not represent verified coverage or office locations.
      </figcaption>
    </figure>
  )
}

export function Network({ enquire }: { enquire: Enquire }) {
  return (
    <>
      <section data-section="13" data-nav="network" id="network" className="section bg-cloud">
        <div className="shell network-layout">
          <Heading label="Global network" title="Global buyers & suppliers" />
          <TradeMap />
          <ul className="network-options">
            {network.map(({ title, copy, type }) => (
              <li key={type} data-party={type}>
                <h3>{title}</h3>
                <p>{copy}</p>
                <button className="text-link" onClick={() => enquire({ type })}>
                  {type} enquiry
                  <ArrowUpRight size={17} />
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section data-section="14" data-nav="about" id="about" className="section shell">
        <div className="about-intro">
          <Heading label="About us" title="Why businesses choose Neon" />
          <p>
            Neon helps international buyers and suppliers plan purchases, prepare trade documents
            and arrange freight from collection to delivery.
          </p>
        </div>
        <ul className="about-points">
          {approach.map(({ title, copy, icon: Icon }) => (
            <li key={title}>
              <Icon size={26} aria-hidden="true" />
              <div>
                <h3>{title}</h3>
                <p>{copy}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
      <section data-section="15" id="feedback" className="shell review-invite">
        <Heading label="Building trust" title="Customer & partner feedback" />
        <div>
          <p>
            After delivery, tell us what worked and what could improve. We check the order details
            and ask your permission before publishing a review.
          </p>
          <p className="review-note">No verified reviews are available yet.</p>
        </div>
        <button className="btn btn-primary" onClick={() => enquire({ type: 'Feedback' })}>
          Share feedback <ArrowUpRight size={18} />
        </button>
      </section>
    </>
  )
}
