import { ArrowRight, ArrowUpRight, Check, FileText, Plus } from 'lucide-react'
import {
  benefits,
  chain,
  customs,
  documents,
  inspection,
  procurement,
  timeline,
} from '../data/operations'
import type { Enquire } from '../data/trade'
import { Heading, Photo } from './Shared'

function Checklist({ items }: { items: string[][] }) {
  return (
    <ul className="checklist">
      {items.map(([label, text]) => (
        <li key={label}>
          <Check size={18} />
          <div>
            <h3>{label}</h3>
            <p>{text}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}

export function Procurement({ enquire }: { enquire: Enquire }) {
  return (
    <>
      <section data-section="5" id="procurement" className="section shell split">
        <div>
          <Heading label="Global sourcing" title="Procurement solutions" />
          <ol className="sourcing-list">
            {procurement.map(([label, text], i) => (
              <li key={label}>
                <span>0{i + 1}</span>
                <div>
                  <h3>{label}</h3>
                  <p>{text}</p>
                </div>
              </li>
            ))}
          </ol>
          <button className="text-link" onClick={() => enquire({ type: 'Procurement' })}>
            Discuss a sourcing brief <ArrowUpRight size={18} />
          </button>
        </div>
        <Photo
          image="procurement"
          alt="Two buyers comparing fabric samples at a production facility"
          className="feature-photo"
        />
      </section>
      <section data-section="6" className="dark benefit-band">
        <div className="shell">
          <h2>Why choose our procurement network?</h2>
          <div className="feature-grid">
            {benefits.map(({ icon: Icon, title, copy }) => (
              <div key={title}>
                <Icon />
                <h3>{title}</h3>
                <p>{copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export function Compliance({ enquire }: { enquire: Enquire }) {
  return (
    <>
      <div className="shell section paired">
        <section data-section="7" data-nav="services" id="documents">
          <Heading label="Shipping paperwork" title="Documentation & compliance" />
          <p className="intro">
            Open each document to see what to check. Your broker can confirm which records apply to your
            route and goods.
          </p>
          <div className="document-list">
            {documents.map(([name, instructions]) => (
              <details key={name}>
                <summary>
                  <FileText size={21} />
                  {name}
                  <Plus size={19} />
                </summary>
                <p>{instructions}</p>
              </details>
            ))}
          </div>
        </section>
        <section data-section="8" data-nav="services" id="customs">
          <Heading label="At the border" title="Customs & trade compliance" />
          <Checklist items={customs} />
          <button
            className="text-link"
            onClick={() =>
              enquire({ type: 'General enquiry', topic: 'Customs and trade documentation' })
            }
          >
            Ask about your shipment <ArrowUpRight size={18} />
          </button>
        </section>
      </div>
      <section data-section="9" data-nav="services" className="section bg-cloud" id="quality">
        <div className="shell split">
          <Photo
            image="inspection"
            className="feature-photo"
            alt="An inspector measuring a machined steel part with callipers"
          />
          <div>
            <Heading label="Before dispatch" title="Quality assurance" />
            <Checklist items={inspection} />
            <button
              className="text-link"
              onClick={() =>
                enquire({ type: 'Business quote', topic: 'Pre-shipment quality inspection' })
              }
            >
              Plan an inspection <ArrowUpRight size={18} />
            </button>
          </div>
        </div>
      </section>
    </>
  )
}

export function Logistics({ enquire }: { enquire: Enquire }) {
  return (
    <>
      <section data-section="10" data-nav="services" id="operations" className="dark process">
        <div className="shell">
          <Heading label="Supply chain operations" title="End-to-end logistics" />
          <ol className="chain">
            {chain.map(({ icon: Icon, name }, i) => (
              <li key={name}>
                <span>
                  <Icon size={26} />
                </span>
                <div>
                  <small>0{i + 1}</small>
                  {name}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <div className="shell paired section">
        <section data-section="11" id="timeline">
          <Heading label="Your next order" title="How Neon global trade works" />
          <ol className="timeline">
            {timeline.map(([label, text], i) => (
              <li key={label}>
                <span>{i + 1}</span>
                <div>
                  <h3>{label}</h3>
                  <p>{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
        <section data-section="12" id="warehousing">
          <Photo
            image="warehouse"
            className="warehouse-photo"
            alt="A forklift in a warehouse aisle lined with pallets"
          />
          <Heading label="After arrival" title="Warehousing & distribution" />
          <p className="intro">
            Coordinate warehouse receiving, inventory checks and cargo storage before the next dispatch.
            Match outbound orders to stock, plan distribution by destination and request tracking updates
            from the carrier.
          </p>
          <button
            className="text-link"
            onClick={() => enquire({ type: 'Business quote', topic: 'Warehousing and distribution' })}
          >
            Request storage options <ArrowRight size={18} />
          </button>
        </section>
      </div>
    </>
  )
}
