import { SERVICES, DESIGN_PAGES, anchor } from './services'

export const CONTACT = {
  phones: [['+91 73054 69679', '+917305469679'], ['80725 40319', '+918072540319'], ['63822 69679', '+916382269679']],
  email: 'sanplannersperundurai@gmail.com',
  address: 'No.14/1, 2nd Floor, VSM Complex, Kanjikovil Road, Near Anna Silai, Perundurai, Erode – 638 052',
  hours: 'Monday to Saturday, 9:30 AM – 6:30 PM. Sunday closed.',
}

const ALL_PROJECTS = [
  ['blueprint', 'Blueprint', '/project-blueprint', 'text_compare', 'Plans and drawings prepared for building work.'],
  ['dtcp', 'DTCP', '/project-dtcp', 'space_dashboard', 'Layout drawings and DTCP work.'],
  ['interior', 'Interior Design', '/project-interior', 'room_preferences', 'Interiors planned around the way you live.'],
  ['exterior', 'Exterior Design', '/project-exterior', 'house_siding', 'Elevations and exterior views.'],
  ['2d', '2D Design', '/project-2d', '2d', 'Floor plans and 2D drawings.'],
  ['fmb', 'FMB (Sub Division)', '/project-fmb', 'article', 'Land measurement sketches.'],
]

// Held back until the company confirms the work is its own and the client agrees.
// Remove a name from this list once its photos are approved.
export const WITHHELD = { dtcp: '/services#dtcp-layout', fmb: '/services#fmb' }
export const PROJECTS = ALL_PROJECTS.filter(([id]) => !WITHHELD[id])
export const WITHHELD_ROUTES = ALL_PROJECTS.filter(([id]) => WITHHELD[id]).map(([id, , path]) => [path, WITHHELD[id]])

export const ZONE_GROUPS = [
  ['Corporation', 'corporation'], ['Municipality', 'municipality'], ['DTCP District Offices', 'dtcp-offices'], ['Taluka', 'taluka'],
  ['Union Offices', 'union-offices'], ['Sub-Registrar Offices', 'sub-registrar'], ['Town Panchayats', 'town-panchayats'], ['Villages', 'villages'],
]

// One menu for the desktop header and the phone drawer
export const MENU = [
  { title: 'Home', path: '/' },
  { title: 'About Us', path: '/about' },
  {
    title: 'Services', path: '/services',
    children: SERVICES.map((service) => ({
      title: service.name, path: anchor(service.path),
      children: (service.path === '/design' ? DESIGN_PAGES : []).map((page) => ({ title: page.name, path: anchor(page.path) })),
      items: service.path === '/design' ? [] : service.subServices.map(([title]) => title),
    })),
  },
  { title: 'Projects', path: '/projects', children: PROJECTS.map(([, title, path]) => ({ title, path })) },
  { title: 'Service Zones', path: '/service-zones', children: ZONE_GROUPS.map(([title, id]) => ({ title, path: `/service-zones#${id}` })) },
  { title: 'Contact Us', path: '/contact' },
]
