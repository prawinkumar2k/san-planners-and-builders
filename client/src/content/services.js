// Approved website content. Timelines and deliverables stay out until the company verifies them.
import blueprintImg from '../assets/optimized/blueprint.jpg'
import dtcpImg from '../assets/optimized/dtcp.jpg'
import designImg from '../assets/optimized/design.jpg'
import design2dImg from '../assets/optimized/design-2d.jpg'
import structuralImg from '../assets/optimized/structural.jpg'
import constructionImg from '../assets/optimized/construction.jpg'
import estimationImg from '../assets/optimized/estimation.jpg'
import documentImg from '../assets/optimized/documentation.jpg'
import fmbImg from '../assets/optimized/fmb.jpg'

const LAND = ['Sale deed', 'Patta or chitta', 'Encumbrance certificate (EC)', 'ID proof']

// Where a service sits on the one-page Services list
export const anchor = (path) => `/services#${path.slice(1)}`

export const SERVICES = [
  {
    path: '/blueprint-approvals', name: 'Blueprint Approvals', enquiry: 'Blueprint Approvals', image: blueprintImg,
    summary: 'Drawings, land records and follow-up to get your building plan approved.',
    intro: 'Getting a building plan approved involves drawings, land records and follow-up. We prepare what is needed and guide you through the process, so your project meets local building rules.',
    subServices: [
      ['Building Plan Approval', 'Plans prepared to meet local building codes.'],
      ['Online Blueprint', 'Online filing for building plan approval.'],
      ['Building & Industry Layout', 'Layout drawings for houses, shops and factories.'],
      ['Government Blueprint Approvals', 'Help with government approval rules and filing.'],
      ['Land Shape Sketch (Topo Sketch)', 'Sketches showing the shape and features of your plot.'],
      ['Patta and Online EC', 'Land records needed for buying, selling and approvals.'],
    ],
    steps: ['Check plot and documents', 'Draw the plan', 'File the application', 'Follow up until sanction'],
    documents: [...LAND, 'FMB sketch'],
    benefit: 'You build on a sanctioned plan and have the papers banks usually ask for.',
  },
  {
    path: '/dtcp-layout', name: 'DTCP Layouts & Approvals', enquiry: 'DTCP Layouts & Approvals', image: dtcpImg,
    summary: 'Residential and industrial layouts planned to DTCP rules.',
    intro: 'We plan residential and industrial plot layouts that follow DTCP rules, with proper roads, plot sizes and open space.',
    subServices: [
      ['DTCP Layout Plan Approval', 'Approval support for residential and industrial layouts.'],
      ['DTCP Unapproved Layout Plan Approval', 'Help with plan approval for unapproved layouts.'],
      ['Road Width Guidelines and Hierarchy', 'Advice on road widths and layouts based on DTCP standards.'],
      ['Public and Private Passage Conditions', 'Guidance on requirements for public and private roadways.'],
      ['Open Space Reservation (OSR)', 'Reserving land for public amenities and green spaces.'],
      ['Layout Compliance', 'Checking layouts against building and layout regulations.'],
    ],
    steps: ['Survey the land', 'Design the layout', 'Submit for scrutiny', 'Follow up until approval'],
    documents: [...LAND, 'FMB sketch', 'Topo sketch'],
    benefit: 'Plots that are planned properly and easier for buyers to verify.',
  },
  {
    path: '/design-2d', name: '2D Design (Vastu Plan)', enquiry: '2D Design (Vastu Plan)', image: design2dImg,
    summary: 'Floor plans, Vastu plans, elevations, sections and technical drawings.',
    intro: 'Floor plans, Vastu plans, elevations and technical drawings that are used for approvals and guide contractors on site.',
    subServices: [
      ['Architectural Floor Plans', 'Plans that set out the layout of spaces.'],
      ['Elevations and Sections', 'Elevations and cross-sections of the building.'],
      ['Technical Drawings', 'Detailed information for contractors.'],
      ['Vastu Plan', 'Designs that follow Vastu Shastra principles.'],
      ['Plumbing and Electrical Design', 'Layouts for plumbing and electrical systems.'],
      ['Design Modifications', 'Changes and revisions to existing designs.'],
      ['Coordination with Engineers and Contractors', 'Drawings that meet engineering and site needs.'],
    ],
    steps: ['Understand your needs', 'Draft layout', 'Revise with you', 'Final drawings'],
    documents: ['Plot measurements', 'Room requirements', 'Vastu preferences'],
    benefit: 'Everyone on the project works from the same drawings.',
  },
  {
    path: '/design-3d', name: '3D Design', enquiry: '3D Design', image: designImg,
    summary: '3D exterior elevations, interiors and walkthroughs before you build.',
    intro: "Visual previews that show how your home or shop will look before building starts, matching your taste, budget and lifestyle.",
    subServices: [
      ['Architectural Design', 'Designs for residential and commercial buildings.'],
      ['3D Elevation Design and Walkthrough', 'See the elevation and move through the design.'],
      ['Interior', 'Interior designs that reflect your style and needs.'],
      ['Exterior', "Exterior designs that improve the building's appearance."],
      ['Interior Renovation', 'New designs for existing spaces.'],
      ['3D Rendering and Visualisation', 'Images that help you picture the finished project.'],
    ],
    steps: ['Start from the floor plan', 'Model the building', 'Choose materials and colours', 'Final renders'],
    documents: ['Approved or draft plan', 'Reference pictures', 'Colour preferences'],
    benefit: 'You approve the look before construction begins.',
  },
  {
    path: '/structural-design', name: 'Structural Design', enquiry: 'Structural Design', image: structuralImg,
    summary: 'Strong foundations, pillars and beams designed safely for homes, shops and factories.',
    intro: 'We design strong foundations, pillars, beams and roofs for homes, shops and factories following safety rules.',
    subServices: [
      ['Residential and Commercial Structures', 'Structural design for homes and commercial buildings.'],
      ['Industrial and Steel Structures', 'Structural design for industrial and steel buildings.'],
      ['Reinforced Concrete Structures', 'Design of concrete frames, beams and foundations.'],
      ['Green Certification Building Structures', 'Structures for buildings that seek green certification.'],
      ['Structural Strength Check', "Checking how safe and strong your existing building is."],
      ['3D Structural Modelling', 'Models that represent the structure accurately.'],
      ['Load Calculations', 'Calculations so the structure can handle expected loads.'],
      ['Foundation and Beam Design', 'Foundations and beams suited to the structure.'],
    ],
    steps: ['Study the plan', 'Check soil and loads', 'Design foundation, columns and beams', 'Hand over drawings'],
    documents: ['Architectural plan', 'Number of floors', 'Soil report, if available'],
    benefit: 'A structure sized for the loads it must carry.',
  },
  {
    path: '/construction', name: 'Construction Management', enquiry: 'Construction Management', image: constructionImg,
    summary: 'Planning, materials, site checks and guidance for your build.',
    intro: 'We help plan and manage your build from start to finish, keeping work on time, within budget and built well.',
    subServices: [
      ['Project Management', 'Planning and scheduling to keep your project on track.'],
      ['Construction Consulting', 'Advice on methods, materials and budget.'],
      ['Consultations', 'Discuss your project with our team before you decide.'],
      ['Material Planning and Buying', 'Arranging quality materials so they reach your site on time.'],
      ['Quality Checks', 'Regular checks during building work.'],
      ['Site Supervision', 'Watching the site work so everything matches the approved plan.'],
    ],
    steps: ['Agree scope and budget', 'Schedule the work', 'Supervise the site', 'Quality check and handover'],
    documents: ['Approved plan', 'Structural drawings', 'Budget'],
    benefit: 'One point of contact instead of several contractors to follow up.',
  },
  {
    path: '/estimation', name: 'Estimating & Costing', enquiry: 'Estimating & Costing', image: estimationImg,
    summary: 'A clear cost breakdown before you start.',
    intro: 'Know the likely cost before you start. We study your drawings and give a clear breakdown to help you plan.',
    subServices: [
      ['Building Valuation', 'Valuations for different types of property.'],
      ['Bank Estimations', 'Cost estimates to support a financing application.'],
      ['Cost Analysis', 'Analysis to identify possible savings.'],
      ['Budget Planning', 'Help to plan and manage the budget through the project.'],
      ['Transparent Reporting', 'Clear reports on the financial side of your project.'],
    ],
    steps: ['Study the drawings', 'Measure quantities', 'Price materials and labour', 'Explain the estimate'],
    documents: ['Floor plan', 'Built-up area', 'Finish preferences'],
    benefit: 'Fewer surprises and support for loan applications.',
  },
  {
    path: '/documentation', name: 'Document Services', enquiry: 'Document Services', image: documentImg,
    summary: 'Land and property records your project needs.',
    intro: 'We help you get the land and property records your project needs.',
    subServices: [
      ['Online EC and SRO EC', 'Encumbrance certificates for property transactions.'],
      ['Patta Name Transfer', 'Transfer of property records into the new name.'],
      ['SRO Deed Copy', 'Official copies of deeds for legal records.'],
      ['Non-Encumbrance Certificate (NEC)', 'Proof that a property has no pending loans or legal dues.'],
      ['Land Shape Sketch (Topo Sketch)', 'A simple sketch showing the ground shape and features for approvals.'],
    ],
    steps: ['Understand the need', 'Collect records', 'Prepare and apply', 'Hand over'],
    documents: ['Sale deed', 'Existing patta', 'Survey details', 'ID proof'],
    benefit: 'Records in order before you buy, sell or build.',
  },
  {
    path: '/fmb', name: 'FMB (Sub Division)', enquiry: 'FMB (Sub Division)', image: fmbImg,
    summary: 'Survey, subdivision and Field Measurement Book documents.',
    intro: 'The Field Measurement Book records the measurements and boundaries of land. We help you survey, subdivide and document your land.',
    subServices: [
      ['FMB Drafting', 'Preparation of Field Measurement Book drawings.'],
      ['Topo Sketch', 'Topographical sketch of the land.'],
      ['Land Subdivision', 'Help with dividing land for different uses.'],
      ['Land Surveying', 'Surveys that capture the features of the land.'],
      ['Surveyor Map (FMB)', 'Surveyor map based on field measurements.'],
      ['Survey Plan', 'A plan showing surveyed boundaries and measurements.'],
    ],
    steps: ['Check records', 'Measure the land', 'Apply for subdivision', 'Follow up until updated'],
    documents: [...LAND, 'Existing FMB sketch'],
    benefit: 'Clear boundaries when you divide or sell.',
  },
]

