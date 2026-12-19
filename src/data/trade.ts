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
    copy: 'Neon connects buyers and suppliers worldwide through sourcing, freight and customs services.',
  },
  {
    name: 'Air',
    service: 'Air freight',
    icon: Plane,
    image: 'air',
    alt: 'Air freight pallets beside a cargo plane at dawn',
    title: ['Air freight,', 'on your terms'],
    copy: 'Compare flight schedules, cargo limits and delivery windows for shipments that can’t wait.',
  },
  {
    name: 'Land',
    service: 'Land transportation',
    icon: Truck,
    image: 'land',
    alt: 'A truck hauling a blue trailer through the mountains',
    title: ['By road,', 'door to door'],
    copy: 'Plan collection, border handovers and final delivery with road transport that fits your cargo.',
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
    summary:
      'Compare full-container and shared-container space for port-to-port or door-to-door shipping.',
    details: [
      'Departure and arrival ports',
      'Cargo volume and packing method',
      'Ready date and preferred sailing window',
    ],
  },
  {
    ...modes[1],
    title: modes[1].service,
    summary:
      'Match urgent or high-value shipments with available flights and ground handling arrangements.',
    details: [
      'Origin and destination airports',
      'Weight and dimensions of each piece',
      'Delivery deadline and handling needs',
    ],
  },
  {
    ...modes[2],
    title: modes[2].service,
    summary: 'Plan truck capacity, pickup appointments and delivery stops for full or partial loads.',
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
    summary: 'Coordinate storage, inventory checks and dispatch from the warehouse to each recipient.',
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
    summary:
      'Organise shipment paperwork and coordinate open questions with a customs broker before arrival.',
    details: [
      'Product description and country of origin',
      'Invoice value and destination',
      'Available classification or permit details',
    ],
  },
]

export const products: Offering[] = [
  {
    title: 'Agricultural products',
    image: 'agriculture',
    alt: 'Golden wheat in morning sunlight',
    summary: 'Grains, pulses and oilseeds by grade, crop year and packing format.',
    details: ['Variety and origin', 'Moisture and grade limits', 'Bag weight and order volume'],
  },
  {
    title: 'Industrial machinery',
    image: 'machinery',
    alt: 'Machined steel gears and drive shafts',
    summary: 'Production equipment, drive components and factory spares.',
    details: [
      'Equipment model or drawing',
      'Operating capacity and power supply',
      'Installation and spare part needs',
    ],
  },
  {
    title: 'Textiles & garments',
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
    image: 'materials',
    alt: 'Polished steel tubes stacked in a warehouse',
    summary: 'Metal stock, tubes and industrial inputs to suit production runs.',
    details: ['Material grade', 'Dimensions and finish', 'Batch size and inspection records'],
  },
  {
    title: 'Consumer goods',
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
    image: 'packaging',
    alt: 'Corrugated cardboard boxes on a pallet',
    summary: 'Shipping cartons, protective inserts and custom product boxes.',
    details: ['Internal dimensions', 'Material strength and finish', 'Print artwork and run size'],
  },
  {
    title: 'Automotive parts',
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
