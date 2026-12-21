import { ArrowUp, ArrowUpRight, Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { navigation, products, services, type Enquire } from '../data/trade'
import { Wordmark } from './Shared'

function fragmentSection() {
  try {
    const id = decodeURIComponent(window.location.hash.slice(1))
    const target = id && document.getElementById(id)
    return target && target.matches('main section') ? target : null
  } catch {
    // Malformed percent escapes in a shared URL should not break navigation.
    return null
  }
}

export function Header({ enquire }: { enquire: Enquire }) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const toggle = useRef<HTMLButtonElement>(null)
  const header = useRef<HTMLElement>(null)

  useEffect(() => {
    // The browser can look for the initial fragment before React mounts its target.
    const initial = fragmentSection()
    const pending = new AbortController()
    const cancel = () => pending.abort()
    if (initial) {
      const align = () => initial.scrollIntoView({ block: 'start', behavior: 'instant' })
      align()
      // Font swaps can reflow earlier sections. Never pull a visitor back after input.
      for (const event of ['pointerdown', 'keydown', 'wheel', 'touchstart']) {
        window.addEventListener(event, cancel, { passive: true, signal: pending.signal })
      }
      document.fonts.ready.then(() => {
        requestAnimationFrame(() => {
          if (!pending.signal.aborted) align()
          cancel()
        })
      })
    }

    // A history traversal can restore an old scroll position. CSS supplies the
    // sticky-header offset and the visitor's motion preference for anchor jumps.
    const onHashChange = () => {
      cancel()
      fragmentSection()?.scrollIntoView({ block: 'start' })
    }
    window.addEventListener('hashchange', onHashChange)
    return () => {
      cancel()
      window.removeEventListener('hashchange', onHashChange)
    }
  }, [])

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-nav]'))
    const update = () => {
      const current = sections
        .filter((el) => el.getBoundingClientRect().top <= window.innerHeight * 0.32)
        .pop()
      setActive(current?.dataset.nav ?? 'home')
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  useEffect(() => {
    const mobile = window.matchMedia('(max-width: 959px)')
    const bar = header.current
    const nav = bar?.querySelector('nav')
    let wasMobile = mobile.matches
    const onBreakpoint = (event: Event) => {
      // A disappearing control can lose focus before the media-query change fires.
      if (wasMobile === mobile.matches) return
      wasMobile = mobile.matches
      const focused = event.target instanceof HTMLElement ? event.target : document.activeElement
      if (mobile.matches) {
        if (nav?.contains(focused)) toggle.current?.focus({ preventScroll: true })
      } else {
        setOpen(false)
        if (focused === toggle.current) {
          nav?.querySelector<HTMLAnchorElement>('a[aria-current]')?.focus({ preventScroll: true })
        }
      }
    }
    mobile.addEventListener('change', onBreakpoint)
    bar?.addEventListener('focusout', onBreakpoint)
    return () => {
      mobile.removeEventListener('change', onBreakpoint)
      bar?.removeEventListener('focusout', onBreakpoint)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    const closeOutside = (event: Event) => {
      if (!header.current?.contains(event.target as Node)) setOpen(false)
    }
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        toggle.current?.focus()
      }
    }
    document.addEventListener('keydown', escape)
    document.addEventListener('pointerdown', closeOutside)
    document.addEventListener('focusin', closeOutside)
    return () => {
      document.removeEventListener('keydown', escape)
      document.removeEventListener('pointerdown', closeOutside)
      document.removeEventListener('focusin', closeOutside)
    }
  }, [open])

  return (
    <>
      <a className="skip-link" href="#home">
        Skip to content
      </a>
      <header
        ref={header}
        data-section="1"
        className="topbar"
        onClick={(e) => {
          if ((e.target as Element).closest('a')) setOpen(false)
        }}
      >
        <div className="shell flex items-center justify-between">
          <Wordmark />
          <button
            ref={toggle}
            className="menu-toggle"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="primary"
            aria-label={open ? 'Close navigation' : 'Open navigation'}
          >
            {open ? <X /> : <Menu />}
          </button>
          <nav id="primary" aria-label="Main" className={open ? 'is-open' : ''}>
            {navigation.map(([id, label]) => (
              <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined}>
                {label}
              </a>
            ))}
          </nav>
          <button
            className="btn btn-dark header-action"
            onClick={() => {
              setOpen(false)
              enquire({ type: 'General enquiry' })
            }}
          >
            Business enquiry <ArrowUpRight size={18} />
          </button>
        </div>
      </header>
    </>
  )
}

export function Footer({ enquire }: { enquire: Enquire }) {
  return (
    <footer data-section="17">
      <div className="shell">
        <div className="footer-links">
          <div>
            <Wordmark />
            <p>
              International sourcing, trade documentation and freight coordination for buyers and
              suppliers.
            </p>
            <button className="text-link" onClick={() => enquire({ type: 'General enquiry' })}>
              Business enquiry <ArrowUpRight size={18} />
            </button>
          </div>
          <nav aria-label="Quick links">
            <h3>Quick links</h3>
            {navigation.map(([id, label]) => (
              <a key={id} href={`#${id}`}>
                {label}
              </a>
            ))}
          </nav>
          <nav aria-label="Service enquiries">
            <h3>Services</h3>
            {services.map((item) => (
              <button
                key={item.title}
                onClick={() => enquire({ type: 'Business quote', topic: item.title })}
              >
                {item.title}
              </button>
            ))}
            <a href="#procurement">Procurement</a>
          </nav>
          <nav aria-label="Product enquiries">
            <h3>Products</h3>
            {products.map((item) => (
              <button
                key={item.title}
                onClick={() =>
                  enquire({ type: 'Procurement', topic: item.title, productCategory: item.title })
                }
              >
                {item.title}
              </button>
            ))}
          </nav>
        </div>
        <div className="copyright flex items-center justify-between gap-4">
          <small>
            © {new Date().getFullYear()} Neon. <span className="whitespace-nowrap">All rights reserved.</span>
          </small>
          <a href="#home">
            Back to top <ArrowUp size={17} />
          </a>
        </div>
      </div>
    </footer>
  )
}
