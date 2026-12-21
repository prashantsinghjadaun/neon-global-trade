import { useState } from 'react'
import { ArrowDown, ArrowUpRight, Check, FileText, Plus } from 'lucide-react'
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
    <ul className="trade-checks">
      {items.map(([label, text]) => (
        <li key={label}>
          <Check size={20} />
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
      <section data-section="5" id="procurement" className="shell section trade-feature">
        <Photo
          image="procurement"
          alt="Two buyers comparing fabric samples at a production facility"
          className="trade-photo"
        />
        <div>
          <Heading label="Global procurement" title="From brief to bulk order" />
          <ol className="sourcing-list">
            {procurement.map(([label, text], i) => (
              <li key={label}>
                <span aria-hidden="true">0{i + 1}</span>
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
      </section>
      <section data-section="6" className="shell sourcing-benefits">
        <h2>Why source with Neon?</h2>
        {benefits.map(({ icon: Icon, title, copy }) => (
          <div key={title}>
            <Icon size={26} />
            <h3>{title}</h3>
            <p>{copy}</p>
          </div>
        ))}
      </section>
    </>
  )
}

export function Compliance({ enquire }: { enquire: Enquire }) {
  return (
    <>
      <div className="section bg-cloud">
        <div className="shell trade-pair">
          <section data-section="7" data-nav="services" id="documents">
            <Heading label="Documentation" title="Shipping documents" />
            <p className="trade-copy">
              Expand a document to review the key checks. Your broker can confirm which records apply
              to your goods and route.
            </p>
            <div className="document-list">
              {documents.map(([name, instructions]) => (
                <details key={name}>
                  <summary>
                    <FileText size={20} />
                    {name}
                    <Plus size={20} />
                  </summary>
                  <p>{instructions}</p>
                </details>
              ))}
            </div>
          </section>
          <section data-section="8" data-nav="services" id="customs">
            <Heading label="Trade compliance" title="Customs clearance" />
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
      </div>
      <section data-section="9" data-nav="services" className="shell section trade-feature" id="quality">
        <div>
          <Heading label="Quality assurance" title="Checks before dispatch" />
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
        <Photo
          image="inspection"
          className="trade-photo"
          alt="An inspector measuring a machined steel part with callipers"
        />
      </section>
    </>
  )
}

function SupplyChain() {
  const [stage, setStage] = useState(0)
  const current = chain[stage]
  return (
    <section data-section="10" data-nav="services" id="operations" className="supply-chain">
      <div className="shell">
        <div className="chain-head">
          <Heading label="Supply chain" title="End-to-end logistics" />
          <p>Select a stage for details.</p>
        </div>
        <ol className="chain">
          {chain.map(({ icon: Icon, name }, i) => (
            <li key={name}>
              <button
                type="button"
                aria-pressed={stage === i}
                aria-controls="chain-detail"
                onClick={() => setStage(i)}
              >
                <span className="chain-node">
                  <Icon size={25} />
                </span>
                <span className="chain-name">
                  <small>0{i + 1}</small>
                  {name}
                </span>
              </button>
              {stage === i && (
                <a className="chain-jump" href="#chain-detail" aria-label={`View details for ${name}`}>
                  Details <ArrowDown size={15} />
                </a>
              )}
            </li>
          ))}
        </ol>
        <div
          id="chain-detail"
          className="chain-detail"
          role="region"
          tabIndex={-1}
          aria-labelledby="stage-title"
          aria-live="polite"
          aria-atomic="true"
        >
          <h3 id="stage-title">{current.name}</h3>
          <p>{current.work}</p>
          <div>
            <span>Typical record</span>
            {current.record}
          </div>
        </div>
      </div>
    </section>
  )
}

export function Logistics({ enquire }: { enquire: Enquire }) {
  return (
    <>
      <SupplyChain />
      <div className="shell section trade-pair">
        <section data-section="11" id="timeline">
          <Heading label="Working with Neon" title="Your order in six steps" />
          <ol className="timeline">
            {timeline.map(([label, text], i) => (
              <li key={label}>
                <span aria-hidden="true">0{i + 1}</span>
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
          <p className="trade-copy">
            Plan receiving, inventory checks and storage around your delivery schedule. Match orders
            to available stock, group dispatches by destination and request shipment tracking updates
            from the carrier.
          </p>
          <button
            className="text-link"
            onClick={() => enquire({ type: 'Business quote', topic: 'Warehousing and distribution' })}
          >
            Request storage options <ArrowUpRight size={18} />
          </button>
        </section>
      </div>
    </>
  )
}
