import { ArrowUpRight, MessagesSquare } from 'lucide-react'
import { approach, network } from '../data/operations'
import type { Enquire } from '../data/trade'
import { Heading, Photo } from './Shared'

export function Network({ enquire }: { enquire: Enquire }) {
  return (
    <>
      <section data-section="13" data-nav="network" id="network" className="section dark network">
        <Photo
          image="network"
          className="network-photo"
          alt="City lights tracing the curvature of Earth at sunrise"
        />
        <div className="shell">
          <Heading label="Global network" title="Global buyers & suppliers" />
          <div className="feature-grid">
            {network.map(({ title, copy, type }) => (
              <div key={type}>
                <h3>{title}</h3>
                <p>{copy}</p>
                <button className="text-link" onClick={() => enquire({ type })}>
                  {type === 'Partnership' ? 'Become a business partner' : type + ' enquiry'}{' '}
                  <ArrowUpRight size={17} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section data-section="14" data-nav="about" id="about" className="section shell">
        <Heading label="About us" title="Why businesses choose Neon" />
        <div className="feature-grid">
          {approach.map(({ title, copy, icon: Icon }) => (
            <div key={title}>
              <Icon />
              <h3>{title}</h3>
              <p>{copy}</p>
            </div>
          ))}
        </div>
      </section>
      <section data-section="15" id="feedback" className="feedback">
        <div className="shell">
          <MessagesSquare size={40} />
          <div>
            <Heading label="Building trust worldwide" title="Customer & partner feedback" />
            <p>
              We invite buyers, suppliers and partners to share their experience after delivery. Before
              publishing a review, we check the order details and ask the author for permission.
            </p>
            <p className="review-note">No verified testimonials have been supplied yet.</p>
          </div>
          <button className="btn btn-blue" onClick={() => enquire({ type: 'Feedback' })}>
            Share feedback <ArrowUpRight size={18} />
          </button>
        </div>
      </section>
    </>
  )
}
