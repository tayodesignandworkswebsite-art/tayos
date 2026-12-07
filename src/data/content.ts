export const company = {
  name: 'Tayo Design and Works',
  short: 'TDW',
  established: '2 February 2024',
  email: 'tayodesignandworks1@gmail.com',
  web: 'www.tayodesignandworks.com',
};

export const nav = [
  { href: '#about', label: 'Company' },
  { href: '#services', label: 'Services' },
  { href: '#sectors', label: 'Sectors' },
  { href: '#approach', label: 'Approach' },
  { href: '#quality', label: 'Quality' },
  { href: '#contact', label: 'Contact' },
];

export const principles = [
  { title: 'Our vision', text: 'To become a trusted multidisciplinary engineering consultancy, recognized for technical excellence, integrity and sustainable infrastructure solutions.' },
  { title: 'Our mission', text: 'To deliver reliable technical investigations, surveys and advisory services that contribute to safe, resilient and economically viable infrastructure.' },
];

export const values = ['Technical excellence', 'Professional integrity', 'Safety', 'Accountability', 'Environmental responsibility', 'Client-focused delivery'];

export const services = [
  {
    id: 'geotechnical', color: '#D8C596',
    photo: { src: '/geotech-field.webp', width: 900, height: 974, alt: 'A field technician records notes beside labelled soil sample bags while a colleague drives a cone penetrometer into the ground' },
    title: 'Geotechnical investigations',
    lead: 'Understanding ground conditions before design and construction.',
    intro: 'Soil and rock characteristics, subsurface risks, and the data behind foundation and pavement decisions.',
    scope: [
      'Site reconnaissance and investigation planning',
      'Trial pits, borehole investigations and representative soil sampling',
      'In-situ testing, including SPT and DCP where appropriate',
      'Soil classification, bearing capacity and settlement assessment',
      'Subgrade characterization and pavement materials assessment',
      'Foundation recommendations and geotechnical reporting',
    ],
    deliverables: 'Investigation logs, site plans, laboratory test results, interpreted ground profiles, engineering parameters and recommendations appropriate to the project scope.',
    extra: { label: 'Applications', text: 'Buildings, roads, bridges, drainage structures, water infrastructure and other civil engineering developments.' },
    assurance: 'Investigation methods and test requirements are defined with reference to the project specification and applicable engineering standards. Specialist testing and drilling arrangements are confirmed for each assignment.',
  },
  {
    id: 'surveys', color: '#B8734A',
    photo: { src: '/survey-gnss.webp', width: 845, height: 1013, alt: 'A surveyor holds a GNSS rover pole while a colleague checks field data on a rugged tablet' },
    title: 'Topographical and land surveys',
    lead: 'Accurate spatial information for planning, design and delivery.',
    intro: 'Dependable spatial information for infrastructure design, land development and construction activities.',
    scope: [
      'Detailed topographical and engineering surveys',
      'Control points, benchmarks and coordinate establishment',
      'Road corridor, route alignment and cross-section surveys',
      'Digital terrain models, contours and elevation mapping',
      'GNSS/RTK and Total Station survey methods as appropriate',
      'Construction setting-out and as-built surveys',
      'GIS mapping and aerial survey support, subject to scope and approvals',
    ],
    deliverables: 'Survey control reports, coordinate schedules, topographical plans, longitudinal profiles, cross-sections, digital terrain models and compatible CAD/GIS data.',
    assurance: 'Survey accuracy, coordinate reference systems, datum, coverage and output formats are agreed with the client. Regulated cadastral work is subject to applicable licensing requirements.',
  },
  {
    id: 'environmental', color: '#7B8388',
    photo: { src: '/community-consult.webp', width: 1100, height: 658, alt: 'A facilitator takes notes while community members of different ages discuss a project together' },
    title: 'Environmental and social studies',
    lead: 'Responsible infrastructure and sustainable development.',
    intro: 'Environmental and social considerations built into infrastructure planning, with practical mitigation measures.',
    scope: [
      'Environmental and social screening and baseline studies',
      'Environmental and Social Impact Assessment (ESIA) support',
      'Environmental and Social Management Plans (ESMP)',
      'Stakeholder engagement and community consultation support',
      'Environmental compliance monitoring and risk assessment',
      'Occupational and community health and safety considerations',
      'Climate vulnerability and resource management assessments',
    ],
    deliverables: 'Baseline information, impact and risk registers, mitigation measures, monitoring plans, consultation documentation and technical reports, as applicable.',
    assurance: 'Assignments may be aligned with applicable national regulations and client requirements, including development partner environmental and social frameworks where specified. Statutory assessments are undertaken subject to relevant professional approvals.',
  },
];

export const integrated = [
  { title: 'Engineering studies and design support', text: 'Feasibility studies, site suitability assessments, preliminary and detailed design support, technical specifications, cost estimates and independent review, through appropriately qualified specialists as required.' },
  { title: 'Materials testing and quality assurance', text: 'Coordination of soil, aggregate, concrete and pavement testing; field density and compaction assessments; technical review of results and quality assurance documentation.' },
  { title: 'Hydrology and water resources', text: 'Hydrological and hydraulic assessments, flood risk screening, drainage studies, groundwater investigation support and water infrastructure planning.' },
  { title: 'Construction and project advisory', text: 'Construction supervision support, progress monitoring, quantity surveying, contract administration, technical inspections and handover support.' },
];

export const sectors = [
  { title: 'Transport and urban infrastructure', text: 'Roads, bridges, municipal infrastructure, stormwater drainage and urban resilience.' },
  { title: 'Buildings and public facilities', text: 'Commercial buildings, housing, schools, healthcare facilities and public institutions.' },
  { title: 'Water and environmental infrastructure', text: 'Water supply, sanitation, flood protection and resource management.' },
  { title: 'Energy and industrial development', text: 'Utility corridors, industrial sites, renewable energy and logistics facilities.' },
];

export const clients = [
  'Government institutions and municipalities',
  'International development organizations and UN agencies',
  'Engineering consultants and contractors',
  'NGOs and humanitarian organizations',
  'Private developers and investors',
];

export const process = [
  { title: 'Define', text: 'Confirm scope, objectives, site access, standards, deliverables and acceptance criteria.' },
  { title: 'Plan', text: 'Prepare methodology, resource plan, schedule and health and safety arrangements.' },
  { title: 'Investigate', text: 'Collect field data, perform surveys, coordinate sampling and document observations.' },
  { title: 'Analyse', text: 'Review data quality, interpret results and develop practical recommendations.' },
  { title: 'Verify', text: 'Undertake technical review, resolve inconsistencies and confirm deliverable completeness.' },
  { title: 'Deliver', text: 'Submit agreed reports and digital outputs; address client comments and close the assignment.' },
];

export const quality = [
  { title: 'Quality management', text: 'We aim to apply documented methodologies, traceable field records, appropriate equipment checks, technical review and controlled reporting throughout each assignment.' },
  { title: 'Health and safety', text: 'Site-specific risk assessments, appropriate protective equipment, safe working procedures and incident reporting are central to our intended field operations.' },
  { title: 'Environmental responsibility', text: 'We seek to minimize disturbance, manage sampling and waste responsibly, and integrate environmental and social risks into technical recommendations.' },
];

export const frameworks = ['ASTM', 'AASHTO', 'British Standards', 'Eurocodes', 'Client environmental and social requirements'];

export const photos = {
  about: { src: '/team-review.webp', width: 1100, height: 734, alt: 'Three engineers review a site plan together on a vehicle bonnet' },
  contact: { src: '/partnership.webp', width: 1100, height: 861, alt: 'Two engineers shake hands on site while a colleague works on a laptop behind them' },
};
