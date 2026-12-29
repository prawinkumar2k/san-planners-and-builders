// Every piece of the website the admin panel can change. Changes are made to these
// same objects before the site is drawn, so each page picks them up.
import en from '../locales/en.json'
import ta from '../locales/ta.json'
import { ABOUT_TA, GROUP_TA } from '../locales/taAbout'
import { PRIVACY_TA, UI_TA, ZONES_TA } from '../locales/taMisc'
import { SEARCH_TA } from '../locales/taSearch'
import { SERVICES_TA } from '../locales/taServices'
import { UI_EN } from '../locales/uiEn'
import { MILESTONES, PURPOSE, STORY, VALUES } from './about'
import { applyEdits, copy } from './edits'
import { CAREER, COMPANIES, FOUNDER, HIGHLIGHTS } from './group'
import { PHOTOS } from './images'
import { PRIVACY_EN } from './privacy'
import SEO from './seo.json'
import { DETAILS } from './serviceDetails'
import { SEARCH } from './serviceSearch'
import { TIPS } from './serviceTips'
import { SERVICES } from './services'
import { CONTACT, FIGURES } from './site'
import { ZONES } from './zones'

// fixed: items cannot be added or removed, because other content lines up with them
export const SECTIONS = [
  { id: 'contact', title: 'Phone numbers, email, address, links', data: CONTACT },
  { id: 'figures', title: 'Home page numbers', data: FIGURES },
  { id: 'photos', title: 'Pictures used across the site', data: PHOTOS },
  { id: 'en', title: 'Home page, menu, headings, contact form', data: en, fixed: true },
  { id: 'ta', title: 'Home page, menu, headings, contact form', tamil: true, data: ta, fixed: true },
  { id: 'ui', title: 'Small labels and messages', data: UI_EN, fixed: true },
  { id: 'uiTa', title: 'Small labels and messages', tamil: true, data: UI_TA, fixed: true },
  { id: 'services', title: 'Services: main text and pictures', data: { list: SERVICES }, hide: ['name', 'summary', 'enquiry', 'path'] },
  { id: 'details', title: 'Services: about, when, questions', data: DETAILS },
  { id: 'tips', title: 'Services: tips', data: TIPS },
  { id: 'search', title: 'Services: more text and questions', data: SEARCH },
  { id: 'servicesTa', title: 'Services', tamil: true, data: SERVICES_TA },
  { id: 'searchTa', title: 'Services: more text and questions', tamil: true, data: SEARCH_TA },
  { id: 'about', title: 'About page: story, goals, values', data: { STORY, MILESTONES, PURPOSE, VALUES } },
  { id: 'aboutTa', title: 'About page: story, goals, values', tamil: true, data: ABOUT_TA },
  { id: 'group', title: 'Founder and SAN Group', data: { FOUNDER, HIGHLIGHTS, CAREER, COMPANIES }, fixedKeys: ['CAREER', 'COMPANIES', 'HIGHLIGHTS'] },
  { id: 'groupTa', title: 'Founder and SAN Group', tamil: true, data: GROUP_TA, fixedKeys: ['CAREER', 'COMPANIES', 'HIGHLIGHTS'] },
  { id: 'zones', title: 'Service Zones: places', data: ZONES },
  { id: 'zonesTa', title: 'Service Zones: places', tamil: true, data: ZONES_TA },
  { id: 'privacy', title: 'Privacy Policy', data: PRIVACY_EN },
  { id: 'privacyTa', title: 'Privacy Policy', tamil: true, data: PRIVACY_TA },
  { id: 'seo', title: 'Google search titles and descriptions', data: SEO, fixed: true },
]

export const sectionData = Object.fromEntries(SECTIONS.map(({ id, data }) => [id, data]))
// The website's own text, kept from before any change, so the admin panel can show and undo changes
export const ORIGINAL = copy(sectionData)
export const applyToSite = (edits) => applyEdits(sectionData, edits)
