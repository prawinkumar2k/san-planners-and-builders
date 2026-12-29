export const CONTACT = {
  phones: [['+91 73054 69679', '+917305469679', 'SAN Planners & Building Designs, calls and WhatsApp'], ['63822 69679', '+916382269679', 'Owner'], ['80725 40319', '+918072540319', 'Venkatesh, Manager']],
  email: 'info@sanplanners.com',
  // Country code and number, digits only, for the WhatsApp buttons
  whatsapp: '917305469679',
  instagram: 'https://www.instagram.com/san_planners?igsh=NmoxYnI0Y2VhOHQ0',
  facebook: 'https://www.facebook.com/people/Sanplanners-Buildingdesigner/pfbid02vtP4jk9R4V3w5BUnSNZ5JxqfN5J7npzJNcZuJrmUVkFywsxn9QDe2yXKHkRKkpRGl/?ref=xav_ig_profile_web',
  // What "Get directions" searches for on Google Maps
  mapSearch: 'SAN Planners & Building Designs, VSM Complex, Kanjikovil Road, Perundurai 638052',
  address: 'No.14/1, 2nd Floor, VSM Complex, Kanjikovil Road, Near Anna Silai, Perundurai, Erode – 638 052',
  hours: 'Monday to Saturday, 9:30 AM – 6:30 PM. Sunday closed.',
}

// Numbers counted up on the home page
export const FIGURES = { projects: 500 }

const ALL_PROJECTS = [
  ['exterior', 'Exterior Design', '/projects#exterior', 'house_siding', 'Elevations and exterior views.'],
  ['interior', 'Interior Design', '/projects#interior', 'room_preferences', 'Interiors planned around the way you live.'],
  ['2d', '2D (Vastu Plan)', '/projects#2d', '2d', 'Floor plans, Vastu plans and 2D drawings.'],
  ['blueprint', 'Blueprint', '/projects#blueprint', 'text_compare', 'Plans and drawings prepared for building work.'],
  ['dtcp', 'DTCP', '/projects#dtcp', 'space_dashboard', 'Layout drawings and DTCP work.'],
  ['fmb', 'FMB (Sub Division)', '/projects#fmb', 'article', 'Land measurement sketches.'],
]

// Held back until the company confirms the work is its own and the client agrees.
// Remove a name from this list once its photos are approved.
export const WITHHELD = { dtcp: '/services#dtcp-layout', fmb: '/services#fmb' }
export const PROJECTS = ALL_PROJECTS.filter(([id]) => !WITHHELD[id])
export const WITHHELD_ROUTES = Object.entries(WITHHELD).map(([id, to]) => [`/project-${id}`, to])

export const ZONE_GROUPS = [
  ['Corporation', 'corporation'], ['Municipality', 'municipality'], ['DTCP District Offices', 'dtcp-offices'], ['Taluka', 'taluka'],
  ['Union Offices', 'union-offices'], ['Sub-Registrar Offices', 'sub-registrar'], ['Town Panchayats', 'town-panchayats'], ['Villages', 'villages'],
]

// One menu for the desktop header and the phone drawer
export const MENU = [
  { title: 'Home', path: '/' },
  { title: 'About Us', path: '/about' },
  // One page holds every service, so the header has a plain link
  { title: 'Services', path: '/services' },
  { title: 'Projects', path: '/projects' },
  { title: 'Service Zones', path: '/service-zones' },
  { title: 'Contact Us', path: '/contact' },
]
