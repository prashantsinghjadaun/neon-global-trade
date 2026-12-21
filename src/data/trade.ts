import { FileCheck2, Plane, Ship, Truck, Warehouse } from 'lucide-react'

export const navigation = [
  ['home', 'Home'],
  ['about', 'About Us'],
  ['products', 'Products'],
  ['services', 'Services'],
  ['network', 'Global Network'],
  ['contact', 'Contact'],
] as const

export const enquiryTypes = [
  'Business quote',
  'Import',
  'Export',
  'Procurement',
  'Buyer',
  'Supplier',
  'Partnership',
  'Feedback',
  'General enquiry',
] as const

export const modes = [
  {
    name: 'Sea',
    service: 'Sea freight',
    icon: Ship,
    image: 'sea',
    alt: 'A loaded container ship leaving port in the morning light',
    title: ['Global trade,', 'made simple'],
    copy: 'Neon helps importers and exporters source goods, arrange freight and clear customs.',
    location: 'City or port',
  },
  {
    name: 'Air',
    service: 'Air freight',
    icon: Plane,
    image: 'air',
    alt: 'Air freight pallets beside a cargo plane at dawn',
    title: ['Air freight,', 'on schedule'],
    copy: 'Compare flight schedules, cargo limits and delivery windows for time-sensitive shipments.',
    location: 'City or airport',
  },
  {
    name: 'Land',
    service: 'Land transportation',
    icon: Truck,
    image: 'land',
    alt: 'A truck hauling a blue trailer through the mountains',
    title: ['By road,', 'door to door'],
    copy: 'Plan pickup, border crossings and final delivery for full or partial truckloads.',
    location: 'City or address',
  },
] as const

export type Route = { mode: (typeof modes)[number]['name']; origin: string; destination: string }
export const cargoTypes = [
  'General cargo',
  'Perishable goods',
  'Fragile goods',
  'Bulk goods',
  'Oversized cargo',
  'Other cargo',
] as const
export type CargoType = (typeof cargoTypes)[number]
export type RequestContext = {
  type: (typeof enquiryTypes)[number]
  topic?: string
  productCategory?: string
  route?: Route
  cargoType?: CargoType
}
export type Enquire = (request: RequestContext) => void

export interface Offering {
  title: string
  image: string
  alt: string
  summary: string
  details: string[]
}

export const services = [
  {
    ...modes[0],
    title: modes[0].service,
    scope: 'Full and shared container loads',
    summary:
      'Compare container space and sailing dates for port-to-port or door-to-door delivery.',
    details: [
      'Departure and arrival ports',
      'Cargo volume and packing method',
      'Ready date and preferred sailing window',
    ],
  },
  {
    ...modes[1],
    title: modes[1].service,
    scope: 'Urgent and high‑value shipments',
    summary:
      'Plan flights and ground handling around your delivery deadline and the size of each piece.',
    details: [
      'Origin and destination airports',
      'Weight and dimensions of each piece',
      'Delivery deadline and handling needs',
    ],
  },
  {
    ...modes[2],
    title: modes[2].service,
    scope: 'Full and partial truckloads',
    summary: 'Match truck capacity and pickup times to the load, delivery stops and site access.',
    details: [
      'Collection and delivery locations',
      'Pallet count, weight and dimensions',
      'Dock access and unloading requirements',
    ],
  },
  {
    icon: Warehouse,
    image: 'warehouse',
    alt: 'A forklift between racks of palletised goods',
    title: 'Warehousing & distribution',
    scope: 'Storage, stock control and dispatch',
    summary: 'Plan storage space, inventory checks and dispatch around your order volumes.',
    details: [
      'Storage location and period',
      'Stock quantities and handling conditions',
      'Dispatch frequency and order sizes',
    ],
  },
  {
    icon: FileCheck2,
    image: 'port',
    alt: 'A gantry crane loading a container at sunset',
    title: 'Customs clearance',
    scope: 'Import and export documentation',
    summary:
      'Prepare shipment documents and resolve outstanding questions with a customs broker before arrival.',
    details: [
      'Product description and country of origin',
      'Invoice value and destination',
      'Available classification or permit details',
    ],
  },
]

export const productGroups = ['Materials', 'Equipment', 'Finished goods'] as const

interface Product extends Offering {
  group: (typeof productGroups)[number]
}

export const products: Product[] = [
  {
    title: 'Agricultural products',
    group: 'Materials',
    image: 'agriculture',
    alt: 'Golden wheat in morning sunlight',
    summary: 'Grains, pulses and oilseeds by grade, crop year and packing format.',
    details: ['Variety and origin', 'Moisture and grade limits', 'Bag weight and order volume'],
  },
  {
    title: 'Industrial machinery',
    group: 'Equipment',
    image: 'machinery',
    alt: 'Machined steel gears and drive shafts',
    summary: 'Source production equipment, drive components and spares to match your machinery.',
    details: [
      'Equipment model or drawing',
      'Operating capacity and power supply',
      'Installation and spare part needs',
    ],
  },
  {
    title: 'Textiles & garments',
    group: 'Finished goods',
    image: 'textiles',
    alt: 'Rolls of colourful woven fabric',
    summary: 'Fabrics, yarns and finished garments matched to a sample or design.',
    details: [
      'Fibre blend and fabric weight',
      'Colour reference and sample',
      'Size mix and quantity per style',
    ],
  },
  {
    title: 'Electronics & electrical',
    group: 'Equipment',
    image: 'electronics',
    alt: 'A microchip mounted on a blue circuit board',
    summary: 'Circuit components, cables and electrical assemblies by part number.',
    details: [
      'Manufacturer and part number',
      'Voltage and tolerance range',
      'Testing and packaging needs',
    ],
  },
  {
    title: 'Raw materials',
    group: 'Materials',
    image: 'materials',
    alt: 'Polished steel tubes stacked in a warehouse',
    summary: 'Specify metal stock and tubing by grade, dimensions and surface finish.',
    details: ['Material grade', 'Dimensions and finish', 'Batch size and inspection records'],
  },
  {
    title: 'Consumer goods',
    group: 'Finished goods',
    image: 'consumer',
    alt: 'Ceramic mugs and bowls on a kitchen table',
    summary: 'Homeware, kitchen essentials and retail-ready product ranges.',
    details: [
      'Product reference or sample',
      'Retail packaging and labelling',
      'Units per carton and order volume',
    ],
  },
  {
    title: 'Packaging',
    group: 'Finished goods',
    image: 'packaging',
    alt: 'Corrugated cardboard boxes on a pallet',
    summary: 'Shipping cartons, protective inserts and custom product boxes.',
    details: ['Internal dimensions', 'Material strength and finish', 'Print artwork and run size'],
  },
  {
    title: 'Automotive parts',
    group: 'Equipment',
    image: 'automotive',
    alt: 'Three car tyres with deep tread',
    summary: 'Tyres, replacement parts and accessories for vehicles and fleets.',
    details: [
      'Vehicle model and production year',
      'Part reference or tyre size',
      'Order volume and replenishment cycle',
    ],
  },
]
