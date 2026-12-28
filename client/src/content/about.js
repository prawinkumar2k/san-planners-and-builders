// Everything written on the About page. Add a value only when management has confirmed it;
// sections and fields with no value are simply not shown.
import { SERVICES } from './services'

export const OVERVIEW = [
  'SAN Planners & Designers is a multidisciplinary planning, architectural design and engineering consultancy based in Perundurai, Erode.',
  'We support individuals, landowners, businesses and developers with building plan approval assistance, DTCP layouts, architectural design, structural engineering, construction management, estimation, property documentation and land surveying.',
  'Our approach brings the stages of property development together, so planning, design, documentation and technical requirements are coordinated through one professional team.',
  'We study each project and develop solutions that balance function, design quality, technical needs and applicable regulations.',
]

export const STORY = [
  'SAN Planners & Designers was established to simplify architectural planning and the construction development process.',
  'A building project often involves land documentation, layout planning, approvals, architectural drawings, structural design and cost estimation. SAN brings these together, helping clients understand their requirements and coordinate each stage.',
]

// Themes, not a dated sequence. Add years only when management supplies them.
export const MILESTONES = [
  ['bi-flag', 'Foundation', 'Establishing a consultancy for planning support in Perundurai.'],
  ['bi-rulers', 'Planning and design', 'Developing drawing, planning and design capabilities.'],
  ['bi-diagram-3', 'Multidisciplinary services', 'Bringing engineering, estimation and documentation together.'],
  ['bi-geo-alt', 'Portfolio and coverage', 'Growing our project work and the places we serve.'],
  ['bi-lightbulb', 'Continued development', 'Improving methods and professional skills.'],
]

// Pending final management confirmation
export const PURPOSE = [
  ['bi-eye', 'Our vision', 'To become a trusted multidisciplinary planning and engineering consultancy recognised for thoughtful design, professional expertise and responsible development solutions.'],
  ['bi-bullseye', 'Our mission', 'To provide coordinated planning, design, engineering and documentation services that help clients make informed decisions and progress with confidence.'],
  ['bi-compass', 'Our purpose', 'To simplify complex development requirements by connecting architecture, engineering, planning and project support through one service approach.'],
]

export const VALUES = [
  ['bi-shield-check', 'Integrity', 'Honest communication, professional responsibility and transparency throughout our services.'],
  ['bi-crosshair', 'Precision', 'Focus on detail, technical accuracy and project-specific planning.'],
  ['bi-lightbulb', 'Innovation', 'Suitable design methods and technology for better visualisation and engineering coordination.'],
  ['bi-people', 'Collaboration', 'Different disciplines working together, closely with our clients.'],
  ['bi-award', 'Quality', 'We aim to deliver thoughtful, functional and professionally developed solutions.'],
  ['bi-chat-heart', 'Customer commitment', 'Clear communication and delivery in line with the agreed requirements.'],
]

// Only counts that can be checked on this website
export const STATS = [
  [SERVICES.length, 'Core service categories'],
  [4, 'Development sectors'],
]

export const EXPERTISE = [
  ['bi-file-earmark-check', 'Building Plan & Approval Assistance', 'Drawing preparation, technical documentation and help with approval procedures.', '/blueprint-approvals'],
  ['bi-grid-1x2', 'DTCP Layout Planning', 'Land and layout planning with documentation and approval assistance.', '/dtcp-layout'],
  ['bi-box', 'Architectural & 3D Design', '2D planning, architectural concepts, interiors, exteriors and 3D views.', '/design'],
  ['bi-bounding-box', 'Structural Engineering', 'Structural planning and design for residential, commercial and industrial work.', '/structural-design'],
  ['bi-bricks', 'Construction Management', 'Project coordination, consulting and technical support within the agreed scope.', '/construction'],
  ['bi-calculator', 'Estimation & Costing', 'Project estimates, cost analysis and building valuation.', '/estimation'],
  ['bi-folder2-open', 'Property Documentation', 'Assistance with property records, certificates and documents.', '/documentation'],
  ['bi-geo', 'Land Surveying & FMB', 'Land measurement, survey plans, FMB drafting and subdivision assistance.', '/fmb'],
]

// Images are SAN's own renders and redacted drawings. No suitable land image is approved yet.
export const INDUSTRIES = [
  ['Residential Development', 'Planning, design and engineering support for houses and residential developments.', '/media/web/exterior/Img6.jpg', '3D design of a multi-storey house'],
  ['Commercial Development', 'Project-specific planning and design for commercial buildings.', '/media/web/interior/Img3.jpg', '3D design of a commercial interior with a service counter'],
  ['Industrial Development', 'Industrial layout, structural planning and related engineering services.', '/media/projects/blueprint/img15.jpg', 'Drawing of a sheet-roofed building with plan and section'],
  ['Land & Layout Development', 'Land planning, surveying, subdivision and layout services.', null, ''],
]

export const METHOD = [
  ['bi-chat-dots', 'Requirement analysis', 'Understand your objectives and project requirements.'],
  ['bi-search', 'Site and feasibility review', 'Review site information and development considerations.'],
  ['bi-pencil-square', 'Planning and design', 'Develop plans, drawings and design concepts.'],
  ['bi-file-earmark-text', 'Technical documentation', 'Prepare engineering and approval documents.'],
  ['bi-diagram-3', 'Engineering coordination', 'Coordinate structure, estimates and technical needs.'],
  ['bi-check2-circle', 'Project support', 'Provide the agreed consulting and execution support.'],
]

export const CAPABILITIES = [
  ['bi-pencil-square', 'Architectural drafting'],
  ['bi-grid-1x2', '2D planning'],
  ['bi-box', '3D modelling and rendering'],
  ['bi-bounding-box', 'Structural design'],
  ['bi-calculator', 'Estimation and cost analysis'],
  ['bi-geo', 'Land surveying'],
  ['bi-folder2-open', 'Engineering documentation'],
]

export const DIFFERENCE = [
  ['Integrated services', 'Approvals, design, structure, estimation and documents are handled together, so one stage informs the next.'],
  ['Project-specific design', 'Drawings are prepared around your plot, use and budget.'],
  ['Regional knowledge', 'We work in Erode district and nearby areas and know the local record and approval steps.'],
  ['Coordinated engineering', 'Architectural, structural and cost information is checked against each other.'],
  ['Approval assistance', 'We explain the papers needed and follow up the application. The authority makes the decision.'],
  ['Clear communication', 'You are told what is being done, what is needed from you and what comes next.'],
]

export const PLACES = ['Perundurai', 'Erode', 'Gobichettipalayam', 'Bhavani', 'Sathyamangalam', 'Tiruppur', 'Coimbatore', 'Salem', 'Namakkal']
