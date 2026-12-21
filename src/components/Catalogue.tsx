import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArrowRight, ArrowUpRight, Check, X } from 'lucide-react'
import { productGroups, products, services, type Enquire } from '../data/trade'
import { Heading, Photo } from './Shared'

type CatalogueItem = (typeof services)[number] | (typeof products)[number]
type BrowseProps = { onView: (item: CatalogueItem) => void }
const filters = ['All products', ...productGroups] as const
type Filter = (typeof filters)[number]

function productsFor(filter: Filter) {
  return filter === 'All products' ? products : products.filter((item) => item.group === filter)
}

// The service thumbnails share the large slide files. Native lazy loading alone
// requests them even on a phone with the whole grid below the fold.
function useGridImages() {
  const ref = useRef<HTMLDivElement>(null)
  const [ready, setReady] = useState(() => !('IntersectionObserver' in window))
  useEffect(() => {
    if (ready || !ref.current) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setReady(true)
    }, { rootMargin: '160px 0px' })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [ready])
  return { ref, ready }
}

function ServiceList({ onView }: BrowseProps) {
  const [preview, setPreview] = useState('warehouse')
  const images = useGridImages()

  return (
    <section data-section="3" data-nav="services" id="services" className="shell section">
      <div className="catalogue-heading">
        <Heading label="Our services" title="Freight and logistics" />
        <a className="text-link" href="#operations">
          See the supply chain <ArrowRight size={18} />
        </a>
      </div>
      <div ref={images.ref} className="services-grid">
        {services.map((item) => (
          <button
            key={item.title}
            className="service-card"
            data-active={preview === item.image}
            onPointerEnter={() => {
              // Incidental hover must not replace the preview Enter will open.
              if (!images.ref.current?.querySelector(':focus-visible')) setPreview(item.image)
            }}
            onFocus={() => setPreview(item.image)}
            onClick={() => {
              setPreview(item.image)
              onView(item)
            }}
            aria-haspopup="dialog"
          >
            <span className="service-photo">
              {images.ready && <Photo image={item.image} alt="" className={item.image} />}
            </span>
            <item.icon size={26} className="service-icon" />
            <span className="service-name">
              {item.title}
              <span>{item.scope}</span>
            </span>
            <ArrowUpRight size={22} className="catalogue-arrow" />
          </button>
        ))}
      </div>
    </section>
  )
}

function Portfolio({ onView }: BrowseProps) {
  const [filter, setFilter] = useState<Filter>('All products')
  const visible = productsFor(filter)
  const images = useGridImages()

  return (
    <section data-section="4" data-nav="products" id="products" className="section bg-cloud">
      <div className="shell">
        <div className="catalogue-heading">
          <Heading label="Product portfolio" title="What we source" />
          <a className="text-link" href="#procurement">
            Our sourcing process <ArrowRight size={18} />
          </a>
        </div>
        <div className="product-filters" role="group" aria-label="Filter product categories">
          {filters.map((name) => (
            <button
              key={name}
              aria-pressed={filter === name}
              aria-controls="product-gallery"
              onClick={() => setFilter(name)}
            >
              {name}
              <sup aria-hidden="true">{productsFor(name).length}</sup>
            </button>
          ))}
        </div>
        <p role="status" className="sr-only">
          {visible.length} categories in {filter}
        </p>
        <div ref={images.ref} id="product-gallery" className="product-grid">
          {visible.map((item) => (
            <button
              key={item.title}
              className="product-card"
              onClick={() => onView(item)}
              aria-haspopup="dialog"
            >
              <span className="product-photo">
                {images.ready && <Photo image={item.image} alt="" />}
              </span>
              <span className="product-title">
                {item.title}
                <ArrowUpRight size={19} className="catalogue-arrow" />
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Catalogue({ enquire }: { enquire: Enquire }) {
  const [selection, setSelection] = useState<CatalogueItem>()
  const group = selection && 'group' in selection ? selection.group : undefined
  const dialog = useRef<HTMLDialogElement>(null)

  function openDetails(item: CatalogueItem) {
    // Even the same card can reopen before its previous close event arrives.
    setSelection({ ...item })
  }

  useLayoutEffect(() => {
    if (selection) {
      dialog.current?.showModal()
      dialog.current?.scrollTo(0, 0)
    }
  }, [selection])

  return (
    <>
      <ServiceList onView={openDetails} />
      <Portfolio onView={openDetails} />
      <dialog
        ref={dialog}
        className="detail-dialog"
        aria-labelledby="detail-title"
        onClose={(event) => {
          // A queued close event can belong to the previous selection.
          if (!event.currentTarget.open) setSelection(undefined)
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close()
        }}
      >
        <div className="detail-layout">
          <div className="detail-header">
            <p className="eyebrow">{group ?? 'Logistics services'}</p>
            <button
              className="close-dialog"
              onClick={() => dialog.current?.close()}
              aria-label="Close details"
            >
              <X size={21} />
            </button>
          </div>
          {selection && (
            <>
              <div className="detail-photo">
                <Photo image={selection.image} alt={selection.alt} className={selection.image} />
              </div>
              <div className="detail-body">
                <h2 id="detail-title">{selection.title}</h2>
                <p>{selection.summary}</p>
                <h3>What to include in your enquiry</h3>
                <ul>
                  {selection.details.map((detail) => (
                    <li key={detail}>
                      <Check size={17} />
                      {detail}
                    </li>
                  ))}
                </ul>
                <button
                  className="btn btn-primary"
                  onClick={() => {
                    dialog.current?.close()
                    const topic = selection.title
                    enquire(
                      group
                        ? { type: 'Procurement', topic, productCategory: topic }
                        : { type: 'Business quote', topic },
                    )
                  }}
                >
                  {group ? 'Enquire about this product' : 'Request a service quote'}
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
