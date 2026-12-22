// Page content from the T&L company profile. Edit text here.
// REPLACES the earlier lib/content.ts (adds an image to each service).

export const about = {
  intro: [
    'T&L Technical Services Ltd was founded with a vision to deliver exceptional engineering solutions in Tanzania. Incorporated in 2021 and based in Mwanza, our multipurpose warehouse and workshop serve as the backbone of our operations.',
    'Our team includes mechanical applications engineers, chemical specialists and field service engineers who bring experience to every project. We provide genuine parts for heavy-duty machinery, specialized mechanical engineering services and industrial chemical supply.',
  ],
  mission:
    'To provide engineering and industrial solutions that meet and exceed our clients’ expectations, ensuring the longevity and efficiency of industrial operations through expert services and high-quality products.',
  vision:
    'To become the leading provider of engineering and industrial solutions in Tanzania, recognized for our innovative approach, commitment to excellence and dedication to customer satisfaction.',
  values: [
    {title: 'Integrity', text: 'We conduct our business with the highest ethical standards, with transparency and honesty in all our dealings.'},
    {title: 'Quality', text: 'We provide only the best products and services, ensuring reliability and durability in every project.'},
    {title: 'Innovation', text: 'We continuously seek new technologies and methods to improve our services and meet changing industry demands.'},
  ],
}

export type Service = {
  slug: string
  title: string
  image: string
  summary: string
  points: string[]
}

export const services: Service[] = [
  {
    slug: 'mechanical-maintenance',
    title: 'Mechanical Engineering Maintenance',
    image: '/images/services/mechanical-maintenance.jpg',
    summary:
      'Expert maintenance for mining and industrial pumps, industrial boilers and diesel engines. We handle complex mechanical issues so your operations run smoothly and efficiently.',
    points: [
      'Mining and industrial pumps',
      'Industrial boilers',
      'Diesel engines',
      'Mine maintenance and repair of critical components, with trusted metal fabrication partners',
      'Agitator screens for flotation tanks',
    ],
  },
  {
    slug: 'industrial-chemicals',
    title: 'Industrial Chemicals Supply',
    image: '/images/services/industrial-chemicals.jpg',
    summary:
      'A wide range of reagents for the mining and metallurgical industries, specializing in copper and gold. We also support the steel, refractory and electroplating industries.',
    points: [
      'Milling and comminution chemicals',
      'pH adjustment and control',
      'Leaching and absorption',
      'Leach accelerants and oxidants',
      'Flotation collectors, activators, depressants and frothers',
      'Cyanide detoxification',
      'Gold room reagents',
      'Flocculants and coagulants',
      'Scale inhibition, antiscalants and biocides',
    ],
  },
  {
    slug: 'genuine-parts',
    title: 'Genuine Parts Supply',
    image: '/images/services/genuine-parts.jpg',
    summary:
      'Service parts and power transmission components sourced directly from manufacturers, for authenticity and reliability.',
    points: ['Belts and pulleys', 'Rolling bearings', 'Hydraulic seals'],
  },
  {
    slug: 'plant-design',
    title: 'Plant Design and Installation',
    image: '/images/services/plant-design.jpg',
    summary:
      'Design and optimization of medium and small-scale processing plants for gold and copper, covering leaching and flotation through to solvent extraction and electrowinning.',
    points: [
      'Flotation and crushing plants',
      'Processing circuits tailored to each ore body',
      'Ball mill design and fabrication',
    ],
  },
  {
    slug: 'plant-optimization',
    title: 'Operational Data and Plant Optimization',
    image: '/images/services/plant-optimization.jpg',
    summary:
      'We track key performance indicators, equipment efficiency and production flows to help mines reduce downtime, improve recovery and extend asset life.',
    points: [
      'Operational data management and monitoring',
      'Bottleneck analysis of circuits and equipment',
      'Tailored improvements across gold and copper operations',
    ],
  },
]

// Leadership team. Fill in full names and roles; leave `role` out to hide that line.
// Photos are not used: each person gets a circle with their initials.
export type TeamMember = {name: string; role?: string; email?: string}

export const team: TeamMember[] = [
  {name: 'Mabula Charles', email: 'mabula@tlservices.co.tz'},
  {name: 'Petro', email: 'petro@tlservices.co.tz'},
]

export const companyHistory =
  'Established in 2021, T&L Technical Services Ltd has quickly grown into a trusted name in Tanzania’s engineering sector. Our modern multipurpose warehouse and workshop in Mwanza serve as the backbone of our operations.'