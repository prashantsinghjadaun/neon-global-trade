import { useEffect, useRef, useState, useLayoutEffect } from 'react'
import { ArrowRight, ArrowUpRight, Check, X } from 'lucide-react'
import { products, services, type Enquire, type Offering } from '../data/trade'
import { Heading, Photo } from './Shared'

// The service thumbnails share the large slide files. Native lazy loading alone
// requests them even on a phone with the whole grid below the fold.
function useGridImages() {
  const ref = useRef<HTMLDivElement>(null)
  const [ready, setReady] = useState(() => !('IntersectionObserver' in window))
  useEffect(() => {
    if (ready || !ref.current) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setReady(true)
    }, { rootMargin: '240px 0px' })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [ready])
  return { ref, ready }
}

export function Catalogue({ enquire }: { enquire: Enquire }) {
  const [selection, setSelection] = useState<{ item: Offering; product: boolean }>()
  const serviceGrid = useGridImages()
  const productGrid = useGridImages()
  const dialog = useRef<HTMLDialogElement>(null)

  function view(item: Offering, product = false) {
    setSelection({ item, product })
  }

  useLayoutEffect(() => {
    if (selection) {
      dialog.current?.showModal()
      dialog.current?.scrollTo(0, 0)
    }
  }, [selection])

  return (
    <>
      <section data-section="3" data-nav="services" id="services" className="shell section">
        <div className="section-head">
          <Heading label="What we do" title="Our comprehensive services" />
          <a className="text-link" href="#operations">
            See the supply chain <ArrowRight size={18} />
          </a>
        </div>
        <div ref={serviceGrid.ref} className="services-grid">
          {services.map((item) => (
            <button
              key={item.title}
              className="service-card"
              onClick={() => view(item)}
              aria-haspopup="dialog"
            >
              {serviceGrid.ready && <Photo image={item.image} alt={item.alt} className={item.image} />}
              <item.icon size={30} />
              <span>{item.title}</span>
              <ArrowUpRight size={23} />
            </button>
          ))}
        </div>
      </section>
      <section data-section="4" data-nav="products" id="products" className="section bg-cloud">
        <div className="shell">
          <div className="section-head">
            <Heading label="Product portfolio" title="Explore our global products" />
            <a className="text-link" href="#procurement">
              How we source <ArrowRight size={18} />
            </a>
          </div>
          <div ref={productGrid.ref} className="product-grid grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((item) => (
              <button
                key={item.title}
                className="product-card"
                onClick={() => view(item, true)}
                aria-haspopup="dialog"
              >
                <span className="product-photo">
                  {productGrid.ready && <Photo image={item.image} alt={item.alt} />}
                </span>
                <span className="product-title">
                  {item.title}
                  <ArrowUpRight size={19} />
                </span>
                <span className="product-copy">{item.summary}</span>
              </button>
            ))}
          </div>
        </div>
      </section>
      <dialog
        ref={dialog}
        className="detail-dialog"
        aria-labelledby="detail-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close()
        }}
      >
        <div>
          <button
            className="close-dialog"
            onClick={() => dialog.current?.close()}
            aria-label="Close details"
          >
            <X size={21} />
          </button>
          {selection && (
            <>
              <Photo
                key={selection.item.image}
                image={selection.item.image}
                alt={selection.item.alt}
                className={selection.item.image}
              />
              <div className="detail-body">
                <h2 id="detail-title">{selection.item.title}</h2>
                <p>{selection.item.summary}</p>
                <h3>What to include in your enquiry</h3>
                <ul>
                  {selection.item.details.map((detail) => (
                    <li key={detail}>
                      <Check size={17} />
                      {detail}
                    </li>
                  ))}
                </ul>
                <button
                  className="btn btn-blue"
                  onClick={() => {
                    dialog.current?.close()
                    const topic = selection.item.title
                    enquire(
                      selection.product
                        ? { type: 'Procurement', topic, productCategory: topic }
                        : { type: 'Business quote', topic },
                    )
                  }}
                >
                  {selection.product ? 'Enquire about this product' : 'Request a service quote'}
                  <ArrowRight size={18} />
                </button>
              </div>
            </>
          )}
        </div>
      </dialog>
    </>
  )
}
