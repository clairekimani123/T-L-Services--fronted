// Home page text. Edit here.

export type Slide = {
  image: string
  title: string
  text: string
  cta: {label: string; href: string}
}

export const slides: Slide[] = [
  {
    image: '/images/hero-1.jpg',
    title: 'Mining chemicals you can rely on',
    text: 'Reagents for leaching, flotation, pH control and gold recovery.',
    cta: {label: 'Explore Products', href: '/products'},
  },
  {
    image: '/images/hero-2.jpg',
    title: 'Mechanical engineering maintenance',
    text: 'Pumps, boilers and diesel engines kept running smoothly and efficiently.',
    cta: {label: 'Our Services', href: '/services'},
  },
  {
    image: '/images/hero-3.jpg',
    title: 'Genuine parts and equipment',
    text: 'Service parts and power transmission components for heavy machinery.',
    cta: {label: 'Request a Quote', href: '/contact'},
  },
]

export const familyCards = [
  {
    title: 'Mining Chemicals',
    image: '/images/card-chemicals.jpg',
    href: '/products/mining-chemicals',
    text: 'A wide range of reagents for leaching, flotation, pH control and gold recovery, specializing in copper and gold mining.',
  },
  {
    title: 'Water Treatment',
    image: '/images/card-water.jpg',
    href: '/products/water-treatment',
    text: 'Anti-scalants, biocides, corrosion inhibitors and membrane control chemicals for process and boiler water.',
  },
  {
    title: 'Equipment & Parts',
    image: '/images/card-equipment.jpg',
    href: '/products/equipment-parts',
    text: 'Pumps, crusher parts, conveyor belts, valves and genuine spare parts for mining and heavy machinery.',
  },
  {
    title: 'Mining Machinery',
    image: '/images/card-machinery.jpg',
    href: '/products/mining-machinery',
    text: 'Crushers, screens, magnetic separators, mills, motors and supporting equipment for mineral processing.',
  },
]

// T&L services merged with the Naima list, duplicates removed.
// CONFIRM with the client: "24/7 technical support" and "compliance and certification support".
export const additionalServices = [
  'Mechanical engineering maintenance (pumps, boilers, diesel engines)',
  'Industrial chemicals supply',
  'Genuine parts supply',
  'Plant design and installation',
  'Plant optimization and operational data reporting',
  'Mining solutions consulting',
  'Feasibility studies and technical reports',
  'Technical workshops and training',
  'Compliance and certification support',
  '24/7 technical support',
]

export const whyChoose = [
  {
    title: 'Industry Experience',
    text: 'Our team understands the challenges of the mining and industrial sectors and uses that expertise to improve productivity and reduce downtime.',
  },
  {
    title: 'Quality Products',
    text: 'We provide only the best products and services, ensuring reliability and durability in every project.',
  },
  {
    title: 'Technical Support',
    text: 'Mechanical applications engineers, chemical specialists and field service engineers support every project.',
  },
  {
    title: 'Specialized Services',
    text: 'Services built around each client’s needs, from maintaining critical machinery to sourcing chemicals for mineral processing.',
  },
]