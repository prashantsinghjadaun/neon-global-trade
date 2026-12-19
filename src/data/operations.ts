import {
  ClipboardList,
  Container,
  FileText,
  Handshake,
  Landmark,
  MapPinned,
  Search,
  Warehouse,
  Globe2,
  Scale,
  MessagesSquare,
  ListChecks,
  ShieldCheck,
  PackageCheck,
} from 'lucide-react'

export const procurement = [
  [
    'Global supplier sourcing',
    'Share the product, market and target volume. We identify suppliers whose production capacity and lead times fit your brief.',
  ],
  [
    'Product procurement',
    'Compare samples and itemised quotations. We help negotiate price, minimum order size and payment terms.',
  ],
  [
    'Bulk orders and purchase coordination',
    'Confirm the purchase order, agree on production milestones and arrange collection in one lot or several releases.',
  ],
]

export const benefits = [
  {
    icon: ShieldCheck,
    title: 'Supplier checks',
    copy: 'Review verified supplier information alongside references and details that still need confirmation.',
  },
  {
    icon: Scale,
    title: 'Comparable offers',
    copy: 'Compare price, lead time and order terms across suppliers and product categories on the same basis.',
  },
  {
    icon: MessagesSquare,
    title: 'Direct coordination',
    copy: 'Keep supplier questions, changes and purchasing decisions in one written record both parties can follow.',
  },
]

export const documents = [
  [
    'Commercial invoice',
    'Compare the buyer and seller details, currency, item prices and total value with the agreed order.',
  ],
  [
    'Packing list',
    'Match carton counts, package markings, dimensions and weights to the packed shipment.',
  ],
  [
    'Certificate of origin',
    'Ask the buyer or broker which proof of origin applies to the product and trade route.',
  ],
  [
    'Bill of lading or air waybill',
    'Review the carrier’s draft for correct shipper, consignee, routing and cargo details.',
  ],
  [
    'Export and import documents',
    'Identify any declarations, licences or inspection records to discuss with the broker before dispatch.',
  ],
]

export const customs = [
  [
    'Import and export regulations',
    'Flag product restrictions and the questions to raise with a local broker.',
  ],
  [
    'HS code classification support',
    'Collect composition, function and technical details for a classification review.',
  ],
  [
    'Duties and taxes',
    'Request an estimate and record which costs it includes before accepting a quote.',
  ],
  [
    'Clearance coordination',
    'Organise compliance documents, follow up on broker queries and relay release updates.',
  ],
]

export const inspection = [
  [
    'Supplier verification',
    'Review production capabilities and agree on a sample, a specification sheet and measurable acceptance criteria.',
  ],
  [
    'Product quality inspection',
    'Check dimensions, materials and workmanship against the approved specification. Record exceptions for review.',
  ],
  [
    'Pre-shipment checks',
    'Arrange a final inspection. Check padding, units per carton and labels against the agreed packaging standards. Include photos in the inspection report.',
  ],
]

export const chain = [
  { icon: Search, name: 'Product sourcing' },
  { icon: Handshake, name: 'Supplier coordination' },
  { icon: ClipboardList, name: 'Purchase management' },
  { icon: FileText, name: 'Export documentation' },
  { icon: Landmark, name: 'Customs coordination' },
  { icon: Container, name: 'International shipping' },
  { icon: Warehouse, name: 'Warehousing' },
  { icon: MapPinned, name: 'Final delivery coordination' },
]

export const timeline = [
  ['Submit a business enquiry', 'Tell us who you are and where you trade.'],
  ['Share product requirements', 'Specify quantities, standards and delivery dates.'],
  ['Connect with a supplier or buyer', 'Review availability and resolve technical questions.'],
  ['Confirm the quotation', 'Agree on scope, costs, payment terms and timing.'],
  ['Prepare documents and ship', 'Review the paperwork and confirm the booking.'],
  ['Confirm delivery and follow up', 'Check the goods received and report any differences.'],
]

export const network = [
  {
    type: 'Buyer',
    title: 'Find a supplier',
    copy: 'Share your purchasing brief and the markets you want to source from.',
  },
  {
    type: 'Supplier',
    title: 'Reach global buyers',
    copy: 'Introduce your product range, production capacity and export markets.',
  },
  {
    type: 'Partnership',
    title: 'Work with Neon',
    copy: 'Propose a distribution, freight or sourcing partnership in your region.',
  },
] as const

export const approach = [
  {
    icon: ListChecks,
    title: 'Clear project scope',
    copy: 'A purchase brief can specify quantities, delivery dates and who approves the sample.',
  },
  {
    icon: Globe2,
    title: 'Global trade connections',
    copy: 'We coordinate buyer, supplier and freight conversations across borders.',
  },
  {
    icon: PackageCheck,
    title: 'Quality at each stage',
    copy: 'Product checks follow agreed samples and specifications.',
  },
  {
    icon: MessagesSquare,
    title: 'Transparent updates',
    copy: 'If a sailing changes, we can explain the delay and share revised dates and costs.',
  },
  {
    icon: Scale,
    title: 'Options that fit your order',
    copy: 'We weigh your budget, handling needs and delivery window together.',
  },
  {
    icon: Handshake,
    title: 'Consistent coordination',
    copy: 'For a factory pickup, we can pass the supplier’s carton count and loading slot to the carrier.',
  },
]
