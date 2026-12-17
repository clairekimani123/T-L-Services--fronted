// Naima-style structure: 3 families x 6 categories = 18 categories.
// Product text comes from the T&L profile; flocculants, lime, MIBC, scale inhibitor,
// biocide and cone crusher parts are generic descriptions: confirm with T&L.
// Images: scripts/images/<product-slug>.jpg|png|webp

export const categories = [
  {slug: 'mining-chemicals', name: 'Mining Chemicals', order: 10,
    summary: 'Reagents for mining and metallurgical processing, with a focus on copper and gold.'},
  {slug: 'flocculants-coagulants', name: 'Flocculants & Coagulants', parent: 'mining-chemicals', order: 10,
    summary: 'Chemicals that settle solids and clarify process water.'},
  {slug: 'ph-adjustment-control', name: 'pH Adjustment & Control', parent: 'mining-chemicals', order: 20,
    summary: 'Agents for maintaining optimal pH levels in processing systems.'},
  {slug: 'flotation-reagents', name: 'Flotation Reagents', parent: 'mining-chemicals', order: 30,
    summary: 'Collectors, activators, depressants and frothers for froth flotation.'},
  {slug: 'leaching-absorption', name: 'Leaching & Absorption', parent: 'mining-chemicals', order: 40,
    summary: 'Chemicals that improve the extraction of valuable minerals.'},
  {slug: 'gold-room-reagents', name: 'Gold Room Reagents', parent: 'mining-chemicals', order: 50,
    summary: 'Specialized chemicals used in the final stages of gold production.'},
  {slug: 'cyanide-detoxification', name: 'Cyanide Detoxification', parent: 'mining-chemicals', order: 60,
    summary: 'Solutions for the safe handling and neutralization of cyanide in gold mining.'},

  {slug: 'water-treatment', name: 'Water Treatment', order: 20,
    summary: 'Chemicals for process, cooling and boiler water systems.'},
  {slug: 'anti-scalants-dispersants', name: 'Anti-Scalants & Dispersants', parent: 'water-treatment', order: 10,
    summary: 'Reduce scale formation and keep solids dispersed in process water.'},
  {slug: 'biocides', name: 'Biocides', parent: 'water-treatment', order: 20,
    summary: 'Control bacterial and algal growth in process and cooling water.'},
  {slug: 'corrosion-inhibitors', name: 'Corrosion Inhibitors', parent: 'water-treatment', order: 30,
    summary: 'Protect metal surfaces in process and cooling water systems.'},
  {slug: 'ro-membrane-control', name: 'RO Membrane Control', parent: 'water-treatment', order: 40,
    summary: 'Treatment chemicals for reverse osmosis membrane systems.'},
  {slug: 'boilers', name: 'Boilers', parent: 'water-treatment', order: 50,
    summary: 'Chemicals and treatment programs for boiler water systems.'},
  {slug: 'surface-coatings', name: 'Surface Coatings', parent: 'water-treatment', order: 60,
    summary: 'Protective coatings for process equipment and surfaces.'},

  {slug: 'equipment-parts', name: 'Equipment & Parts', order: 30,
    summary: 'Pumps, crusher parts, conveyor belts, valves and genuine spare parts.'},
  {slug: 'slurry-pumps', name: 'Slurry Pumps', parent: 'equipment-parts', order: 10,
    summary: 'Pumps for abrasive slurry duties in mining and mineral processing.'},
  {slug: 'chemical-pumps', name: 'Chemical Pumps', parent: 'equipment-parts', order: 20,
    summary: 'Pumps for chemical dosing and transfer.'},
  {slug: 'crusher-spare-parts', name: 'Crusher Spare Parts', parent: 'equipment-parts', order: 30,
    summary: 'Wear and spare parts for crushers.'},
  {slug: 'conveyor-belts', name: 'Conveyor Belts', parent: 'equipment-parts', order: 40,
    summary: 'Belts for general and bulk material handling.'},
  {slug: 'valves', name: 'Valves', parent: 'equipment-parts', order: 50,
    summary: 'Valves for process and industrial pipework.'},
  {slug: 'flotation-accessories', name: 'Flotation Accessories', parent: 'equipment-parts', order: 60,
    summary: 'Accessories and wear parts for flotation circuits.'},

  // ---- more equipment categories (Mizztech range + profile)
  {slug: 'centrifugal-pumps', name: 'Centrifugal Pumps', parent: 'equipment-parts', order: 70,
    summary: 'End suction, multistage, water and split-case centrifugal pumps.'},
  {slug: 'submersible-pumps', name: 'Submersible Pumps', parent: 'equipment-parts', order: 80,
    summary: 'Submersible, submersible slurry and mining submersible pumps.'},
  {slug: 'other-pumps', name: 'Other Pumps', parent: 'equipment-parts', order: 90,
    summary: 'Fire pumps, floating pumps and other pump types.'},
  {slug: 'pump-wearing-parts', name: 'Pump Wearing Parts', parent: 'equipment-parts', order: 100,
    summary: 'Liners and other wear parts for pumps.'},

  // ---- 4th family
  {slug: 'mining-machinery', name: 'Mining Machinery', order: 40,
    summary: 'Crushers, screens, separators, mills and supporting equipment for mineral processing.'},
  {slug: 'crushers', name: 'Crushers', parent: 'mining-machinery', order: 10, summary: 'Crushers for mining and mineral processing.'},
  {slug: 'screening', name: 'Screening', parent: 'mining-machinery', order: 20, summary: 'Vibrating and circular screens for sizing and grading.'},
  {slug: 'cyclones', name: 'Cyclones', parent: 'mining-machinery', order: 30, summary: 'Cyclones for classification and dewatering.'},
  {slug: 'magnetic-separation', name: 'Magnetic Separation', parent: 'mining-machinery', order: 40,
    summary: 'Magnetic separators, filters, grills, plates and drum pulleys.'},
  {slug: 'grinding-mills', name: 'Grinding Mills', parent: 'mining-machinery', order: 50, summary: 'Ball mills and grinding equipment.'},
  {slug: 'electric-motors', name: 'Electric Motors', parent: 'mining-machinery', order: 60, summary: 'Electric and vibrating motors for mining equipment.'},
  {slug: 'mining-electrical-equipment', name: 'Mining Electrical Equipment', parent: 'mining-machinery', order: 70,
    summary: 'Electrical equipment for mining operations.'},
  {slug: 'excavator-parts', name: 'Excavator Parts', parent: 'mining-machinery', order: 80, summary: 'Parts for mining excavators.'},
  {slug: 'skid-mounted-diesel-units', name: 'Skid-Mounted Diesel Units', parent: 'mining-machinery', order: 90,
    summary: 'Diesel-driven units mounted on skids.'},
  {slug: 'pontoon-barge-systems', name: 'Pontoon Barge Systems', parent: 'mining-machinery', order: 100,
    summary: 'Pontoon barge systems for pumping and water handling.'},
]

const COMMON = [
  {label: 'Grades and packaging', value: 'Available on request'},
  {label: 'Safety data sheet', value: 'Available on request'},
]
const ON_REQUEST = [{label: 'Models and specifications', value: 'On request'}]

const flocculant = (slug, name, text) => ({
  slug, name, category: 'flocculants-coagulants',
  summary: `${text} Used to settle suspended solids and clarify process water.`,
  description: `${text} It is used to settle suspended solids and clarify process water in mineral processing.\n\nSend us your slurry details and we will recommend a suitable grade.`,
  specs: COMMON,
})

const equip = (slug, name, category, summary, description, specs = ON_REQUEST) => ({
  slug, name, category, summary, description, specs,
})

export const products = [
  flocculant('anionic-flocculant', 'Anionic Flocculant', 'High-molecular-weight polymer carrying a negative charge.'),
  flocculant('cationic-flocculant', 'Cationic Flocculant', 'High-molecular-weight polymer carrying a positive charge.'),
  flocculant('nonionic-flocculant', 'Nonionic Flocculant', 'Charge-neutral high-molecular-weight polymer.'),
  flocculant('amphoteric-flocculant', 'Amphoteric Flocculant', 'Polymer carrying both positive and negative charges.'),

  {
    slug: 'caustic-soda', name: 'Caustic Soda', category: 'ph-adjustment-control',
    summary: 'Sodium hydroxide (NaOH) in flakes or pearls, used for pH control and alkaline processing.',
    description: `Caustic soda, also known as sodium hydroxide, is supplied mainly as flakes or pearls. It is a white, hygroscopic inorganic alkali that dissolves in water and polar solvents.\n\nIn mineral processing it is used to raise and control pH.`,
    specs: [
      {label: 'Chemical formula', value: 'NaOH'},
      {label: 'Form', value: 'Flakes or pearls'},
      {label: 'Appearance', value: 'White solid'},
      {label: 'Hazard', value: 'Corrosive'},
      ...COMMON,
    ],
  },
  {
    slug: 'lime-calcium-hydroxide', name: 'Lime (Calcium Hydroxide)', category: 'ph-adjustment-control',
    summary: 'Used to raise and control pH in flotation, leaching and effluent treatment circuits.',
    description: `Lime (calcium hydroxide) is used to raise and control pH in flotation, leaching and effluent treatment circuits.\n\nContact us for grades and packaging.`,
    specs: [{label: 'Chemical formula', value: 'Ca(OH)2'}, ...COMMON],
  },

  {
    slug: 'potassium-amyl-xanthate', name: 'Potassium Amyl Xanthate (PAX)', category: 'flotation-reagents',
    summary: 'Flotation collector for copper, gold and other sulphide ores.',
    description: `Potassium Amyl Xanthate (PAX) is a powerful flotation collector widely used in the mining industry, particularly for copper, gold and other sulphide ores.\n\nIt enhances the hydrophobicity of mineral surfaces, allowing efficient separation of valuable metals during froth flotation.`,
    specs: [
      {label: 'Abbreviation', value: 'PAX'},
      {label: 'Typical use', value: 'Froth flotation collector for sulphide ores'},
      ...COMMON,
    ],
  },
  {
    slug: 'mibc-frother', name: 'MIBC Frother', category: 'flotation-reagents',
    summary: 'Frother used in froth flotation to create a stable froth that carries valuable minerals.',
    description: `MIBC (methyl isobutyl carbinol) is a frother used in froth flotation to create a stable froth that carries valuable minerals to the surface.\n\nContact us for grades and packaging.`,
    specs: [{label: 'Chemical name', value: 'Methyl isobutyl carbinol'}, ...COMMON],
  },

  {
    slug: 'sulphuric-acid', name: 'Sulphuric Acid', category: 'leaching-absorption',
    summary: 'Primary leaching agent for copper oxide ores ahead of solvent extraction and electrowinning (SX-EW).',
    description: `Sulphuric acid is the most widely used chemical in copper ore processing, especially for oxide ores, where it acts as the primary leaching agent to dissolve copper minerals and enable recovery through solvent extraction and electrowinning (SX-EW).\n\nIt is also produced as a by-product in copper smelting operations, making it both a critical reagent and an integrated part of the copper industry.`,
    specs: [
      {label: 'Chemical formula', value: 'H2SO4'},
      {label: 'Typical use', value: 'Acid leaching of copper oxide ores'},
      {label: 'Hazard', value: 'Corrosive'},
      ...COMMON,
    ],
  },
  {
    slug: 'hydrogen-peroxide', name: 'Hydrogen Peroxide', category: 'leaching-absorption',
    summary: 'Strong oxidizing agent for leaching and oxidation processes.',
    description: `Hydrogen peroxide is a colourless liquid at room temperature. It is a powerful oxidizing agent and is unstable, decomposing readily to oxygen and water with the release of heat.\n\nAlthough non-flammable, it can cause spontaneous combustion on contact with organic material and must be handled and stored with care. Request the safety data sheet for handling guidance.`,
    specs: [
      {label: 'Chemical formula', value: 'H2O2'},
      {label: 'Form', value: 'Liquid'},
      {label: 'Hazard', value: 'Oxidizer'},
      ...COMMON,
    ],
  },

  {
    slug: 'scale-inhibitor', name: 'Scale Inhibitor', category: 'anti-scalants-dispersants',
    summary: 'Prevents mineral scale in process water systems, pipelines and heat exchangers.',
    description: `Scale inhibitors prevent mineral scale from forming in process water systems, pipelines and heat exchangers.\n\nTell us your water chemistry and we will recommend a suitable product.`,
    specs: COMMON,
  },
  {
    slug: 'biocide', name: 'Biocide', category: 'biocides',
    summary: 'Controls bacterial and algal growth in process and cooling water.',
    description: `Biocides control bacterial and algal growth in process and cooling water systems.\n\nContact us for grades and packaging.`,
    specs: COMMON,
  },

  {
    slug: 'horizontal-slurry-pump', name: 'Horizontal Slurry Pump with Motor', category: 'slurry-pumps',
    summary: 'Horizontal slurry pump supplied with motor for abrasive slurry duties in mining and mineral processing.',
    description: `Horizontal slurry pump supplied with motor, for abrasive slurry duties in mining and mineral processing.\n\nSend us your duty (flow, head and slurry density) and we will recommend a suitable model.`,
    specs: [{label: 'Supplied with', value: 'Motor'}, ...ON_REQUEST],
  },
  {
    slug: 'cone-crusher-parts', name: 'Cone Crusher Parts', category: 'crusher-spare-parts',
    summary: 'Replacement parts for cone crushers.',
    description: `Replacement parts for cone crushers.\n\nTell us your crusher make and model and the part you need.`,
    specs: [{label: 'Parts and specifications', value: 'On request'}],
  },

  // Attached to the family itself (no matching Naima category)
  {
    slug: 'vertical-submersible-pump', name: 'Vertical Submersible Pump', category: 'submersible-pumps',
    summary: 'Vertical submersible pump for dewatering and drainage duties.',
    description: `Vertical submersible pump for dewatering and drainage duties.\n\nSend us your duty (flow, head and liquid type) and we will recommend a suitable model.`,
    specs: ON_REQUEST,
  },
  {
    slug: 'submersible-pump', name: 'Submersible Pump', category: 'submersible-pumps',
    summary: 'Compact submersible pump for drainage and dewatering.',
    description: `Compact submersible pump for drainage and dewatering.\n\nSend us your duty (flow, head and liquid type) and we will recommend a suitable model.`,
    specs: ON_REQUEST,
  },
  {
    slug: 'ball-mill', name: 'Ball Mill', category: 'grinding-mills',
    summary: 'Ball mills designed and fabricated for grinding ore in mineral processing circuits.',
    description: `A ball mill is a grinder used to grind or blend materials in mineral dressing and other industries. Its cylindrical shell, typically made from steel or rubber, houses grinding media, usually ceramic or steel balls, that perform the grinding.\n\nT&L designs ball mills as part of processing circuits tailored to each ore body in gold and copper operations. Contact us with your throughput and ore details.`,
    specs: [{label: 'Sizes and specifications', value: 'Designed to order'}],
  },

  // ---- equipment from the T&L profile (pages 8 to 15)
  equip('liquid-line-magnetic-separator', 'Liquid Line Magnetic Separator (Magnetic Filter)', 'magnetic-separation',
    'Magnetic filter that removes ferrous particles from liquid and slurry lines.',
    `The liquid line magnetic separator, also called a magnetic filter, is installed in pipelines to remove ferrous particles from liquids and slurries.\n\nSend us your line size and flow and we will recommend a suitable model.`),
  equip('magnetic-drum-pulley', 'Permanent and Rare Earth Magnetic Drum Pulley', 'magnetic-separation',
    'Magnetic head pulley that removes tramp iron from material carried on conveyors.',
    `Permanent and rare earth magnetic drum pulleys are fitted to conveyors to remove ferrous material from the product being carried.\n\nSend us your belt width and speed and we will recommend a suitable model.`),
  equip('high-power-magnetic-grill', 'High Power Magnetic Grill', 'magnetic-separation',
    'Grill of magnetic bars that removes ferrous particles from material flowing through hoppers and chutes.',
    `The high power magnetic grill is a frame of strong magnetic bars installed in hoppers and chutes to remove ferrous particles from material passing through.\n\nSend us your hopper or chute size and we will recommend a suitable model.`),
  equip('high-power-magnetic-plate', 'High Power Magnetic Plate', 'magnetic-separation',
    'Plate magnet that removes ferrous material from product on conveyors and chutes.',
    `The high power magnetic plate is mounted over conveyors and chutes to remove ferrous material from the product below.\n\nSend us your installation details and we will recommend a suitable model.`),
  equip('drawer-type-magnet', 'Drawer Type Magnet', 'magnetic-separation',
    'Magnet drawer for material flow lines; the drawer pulls out for cleaning.',
    `The drawer type magnet is installed in material flow lines to remove ferrous particles. The magnet drawer can be pulled out for cleaning.\n\nSend us your line size and we will recommend a suitable model.`),
  equip('single-roll-magnetic-separator', 'High Power Single Roll Type Magnetic Separator Machine', 'magnetic-separation',
    'Magnetic separator machine for separating magnetic material from dry feed.',
    `High power single roll type magnetic separator machine for separating magnetic material from dry bulk material.\n\nSend us your material and throughput and we will recommend a suitable model.`),
  equip('suspended-permanent-magnet', 'Suspended Permanent Magnet', 'magnetic-separation',
    'Permanent magnet suspended over conveyor belts to remove tramp iron.',
    `The suspended permanent magnet is hung above a conveyor belt to remove tramp iron from the material being carried.\n\nSend us your belt width and burden depth and we will recommend a suitable model.`),

  equip('multi-deck-vibrating-screen', 'Multi-Deck Vibrating Screening Machine', 'screening',
    'Precision multi-deck screen for sizing, splitting and grading minerals, ceramics, refractories and powders.',
    `For faster, more accurate sizing, splitting or correcting. Designed for sizing minerals, ceramics, refractories and other powders.\n\nMore than just a screen, it is a precision tool for producing accurate grades rather than rough groupings of sizes. It is economical of powder and space, with long screen life and low upkeep, and adapts to widely different materials and conditions. Dust-proof operation is available.`,
    [{label: 'Screen sizes', value: '1500 x 600 mm, 1800 x 800 mm, 2500 x 800 mm'},
     {label: 'Special sizes', value: 'Manufactured to customer specification'},
     {label: 'Dust-proof operation', value: 'Available'}]),
  equip('circular-vibrating-screen', 'Circular Vibrating Screening Machine', 'screening',
    'Circular vibrating screen for sieving and grading powders and granular materials.',
    `Circular vibrating screening machine for sieving and grading powders and granular materials.\n\nSend us your material and required cut sizes and we will recommend a suitable model.`),

  equip('vibrating-motor', 'Vibrating Motor', 'electric-motors',
    'Totally enclosed three-phase vibrating motor for screens, conveyors and feeders.',
    `Robust, reliable and quiet-running vibrating motors. They are totally enclosed three-phase squirrel cage induction motors with adjustable eccentric weights mounted at both ends of the shaft to set up vibration during rotation. Shaft design and bearing selection are chosen to withstand heavy radial loads.\n\nApplications: vibrating screens, conveyors and feeders; hoppers and silos, to prevent congestion of material flow; foundry shake-outs and compacting machines.`,
    [{label: 'Type', value: 'Totally enclosed, three-phase squirrel cage induction motor'},
     {label: 'Design', value: 'Adjustable eccentric weights at both shaft ends'}]),

  equip('belt-conveyor', 'Belt Conveyor', 'conveyor-belts',
    'Belt conveyors for general and bulk material handling.',
    `The conveyor belt is the carrying medium of a belt conveyor system. It needs robust, durable properties to resist impact, wear and leaking of oil and grease, and it provides the strength and shape of the conveyor system.\n\nTwo types of belt are available: a general material belt, for small, light items over short distances in or between buildings, and a bulk material belt, for heavy materials, large-scale goods and mineral ores over longer distances.`,
    [{label: 'Belt types', value: 'General material belt; bulk material belt'}]),
]