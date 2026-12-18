import { useRef } from 'react'
import { Header, Footer } from './components/Layout'
import { Hero } from './components/Hero'
import { Catalogue } from './components/Catalogue'
import { Procurement, Compliance, Logistics } from './components/Operations'
import { Network } from './components/Network'
import { Contact, type ContactHandle } from './components/Contact'
import type { Enquire } from './data/trade'

export default function App() {
  const contact = useRef<ContactHandle>(null)
  const enquire: Enquire = (request) => contact.current?.begin(request)
  return (
    <>
      <Header enquire={enquire} />
      <main>
        <Hero enquire={enquire} />
        <Catalogue enquire={enquire} />
        <Procurement enquire={enquire} />
        <Compliance enquire={enquire} />
        <Logistics enquire={enquire} />
        <Network enquire={enquire} />
        <Contact ref={contact} />
      </main>
      <Footer enquire={enquire} />
    </>
  )
}
