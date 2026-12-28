// Founder and SAN Group details, supplied by the company from the
// SAN Engineering Solutions "About" page.
import bel from '../assets/optimized/group/bel.jpg'
import tcf from '../assets/optimized/group/tcf.jpg'
import siva from '../assets/optimized/group/siva.jpg'
import onward from '../assets/optimized/group/onward.jpg'
import engineering from '../assets/optimized/group/san-engineering.jpg'
import planners from '../assets/optimized/group/san-planners.jpg'
import technovation from '../assets/optimized/group/san-technovation.jpg'
import siteLogo from '../assets/optimized/logo.png'

export const FOUNDER = {
  name: 'Senthilkumar V S, B.E.',
  title: 'Founder and CEO, SAN Group of Companies',
  quote: 'Leading people, projects and technology to give engineering and staffing services for a better future.',
  about: 'A mechanical engineer turned business leader, with more than 25 years of experience in leading companies. He started the SAN Group in 2017 and is a Director of SAN Planners.',
}

export const HIGHLIGHTS = [['25+', 'Years of industry experience'], ['2017', 'SAN Group started'], ['3', 'Group companies']]

// [company, role, period, logo]
export const CAREER = [
  ['Bharat Electronics Limited', 'Engineer Trainee, then Contract Engineer', '2002 – 2005', bel],
  ['Twin City Fan Companies', 'Senior Engineer', '2005 – 2007', tcf],
  ['SIVA Wind Turbine India', 'Lead Engineer', '2008 – 2010', siva],
  ['Automotive Robotics India', 'Assistant Manager', '2010 – 2015'],
  ['Onward Technologies', 'Project Manager, Strategic Accounts', '2015 – 2017', onward],
  ['SAN Engineering Solutions', 'Founder and Director', '2017 – present', engineering],
  ['SAN Planners and Building Designs', 'Director', '2024 – present', planners],
  ['SAN Technovation Pvt Ltd', 'Director', '2025 – present', technovation],
]

export const COMPANIES = [
  {
    name: 'SAN Planners & Building Designs', since: 2024, logo: siteLogo, featured: true,
    text: 'The civil engineering company of the group. It takes building and city infrastructure work from the first plan to approval.',
    badge: '100+ projects completed',
    services: ['Building plan approvals', '3D building design', 'Structural analysis', 'Single Window Portal approvals'],
  },
  {
    name: 'SAN Engineering Solutions', since: 2017, logo: engineering,
    text: 'The first company of the group. It helps product makers design and improve parts, and finds skilled engineers for their teams.',
    services: ['CAD design and 3D modelling', 'CAE analysis and design checking', 'Engineering staffing', 'Offshore Development Centres'],
  },
  {
    name: 'SAN Technovation Pvt Ltd', since: 2022, logo: technovation,
    text: 'The technology company of the group. It takes on electronics and software work and builds its own software products.',
    services: ['Embedded systems, PCB and VLSI design', 'Full stack software and data science', 'SAN HRMS and SAN LMS', 'CareerConnect AI job portal'],
  },
]
