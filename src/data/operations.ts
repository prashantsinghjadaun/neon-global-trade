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
    'Supplier search',
    'Share the product, market and target volume. We look for suppliers with the capacity to meet your deadline.',
  ],
  [
    'Samples and pricing',
    'Compare samples and itemised quotes. We help negotiate prices, minimum order sizes and payment terms.',
  ],
  [
    'Purchase coordination',
    'Confirm the bulk order, agree on production milestones and arrange collection in one lot or several releases.',
  ],
]

export const benefits = [
  {
    icon: ShieldCheck,
    title: 'Supplier checks',
    copy: 'Review the supplier details and references we can verify and flag any gaps.',
  },
  {
    icon: Scale,
    title: 'Comparable offers',
    copy: 'Compare supplier prices, lead times and order terms across product categories.',
  },
  {
    icon: MessagesSquare,
    title: 'Direct communication',
    copy: 'Keep supplier questions, changes and purchasing decisions in one shared record.',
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
    'Import and export rules',
    'Identify product restrictions and questions to raise with your broker.',
  ],
  [
    'HS code classification',
    'Collect details of the materials, function and specifications for a classification review.',
  ],
  [
    'Duties and taxes',
    'Request an estimate and check which costs it covers before accepting a quote.',
  ],
  [
    'Clearance coordination',
    'Organise the paperwork, respond to broker queries and share release updates.',
  ],
]

export const inspection = [
  [
    'Supplier verification',
    'Review production capabilities and agree on a sample, a specification sheet and measurable acceptance criteria.',
  ],
  [
    'Product inspection',
    'Check dimensions, materials and workmanship against the approved specification. Record exceptions for review.',
  ],
  [
    'Packaging and final report',
    'Check padding, units per carton and labels against the packaging standards. Include photos in the pre-shipment inspection report.',
  ],
]

export const chain = [
  {
    icon: Search,
    name: 'Product sourcing',
    work: 'Define the materials, tolerances and quantities for suppliers to quote against.',
    record: 'Product specification',
  },
  {
    icon: Handshake,
    name: 'Supplier coordination',
    work: 'Verify sample approval, factory capacity and the production schedule.',
    record: 'Supplier quotation',
  },
  {
    icon: ClipboardList,
    name: 'Purchase management',
    work: 'Confirm quantities, prices, payment terms and the agreed delivery window.',
    record: 'Purchase order',
  },
  {
    icon: FileText,
    name: 'Export documentation',
    work: 'Match the description, value and quantities of the goods to the order and packing list.',
    record: 'Commercial invoice',
  },
  {
    icon: Landmark,
    name: 'Customs coordination',
    work: 'Review classification and supporting documents with the broker before filing.',
    record: 'Customs declaration',
  },
  {
    icon: Container,
    name: 'International shipping',
    work: 'Confirm the route, collection time and cargo details with the chosen carrier.',
    record: 'Booking confirmation',
  },
  {
    icon: Warehouse,
    name: 'Warehousing',
    work: 'Count incoming goods, record their condition and allocate space for storage.',
    record: 'Warehouse receipt',
  },
  {
    icon: MapPinned,
    name: 'Final delivery coordination',
    work: 'Agree on a delivery slot with the recipient and check the signed receipt for exceptions.',
    record: 'Proof of delivery',
  },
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
