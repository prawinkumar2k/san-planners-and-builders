// "Good to know" notes for each service. General guidance written for this site,
// with links to Tamil Nadu government portals (looked up in December 2026).
// No fees, size limits or deadlines here: they change. An engineer should check the text.
const SINGLE_WINDOW = ['Tamil Nadu single window portal', 'https://onlineppa.tn.gov.in']
const E_SERVICES = ['Tamil Nadu land records e-Services', 'https://eservices.tn.gov.in']

export const TIPS = {
  '/blueprint-approvals': {
    tips: ['Building plan applications in Tamil Nadu are filed online through the state single window portal.', 'Some small houses can use a self-certification route. The eligibility limits have been revised over time, so we check the current rule for your plot.', 'Keep the approved drawing safely. You will need it for loans, later extensions and resale.'],
    links: [SINGLE_WINDOW],
  },
  '/dtcp-layout': {
    tips: ['A layout approval and a building plan approval are separate. An approved plot still needs its own building permission.', 'Ask for the layout approval number before buying a plot, and match it with official records.', 'Regularisation of unapproved layouts is applied for online. Its conditions and closing dates can change, so check them before you plan around them.'],
    links: [SINGLE_WINDOW, ['Regularisation of unapproved layouts', 'https://tcponline.tn.gov.in']],
  },
  '/design': {
    tips: ['List the rooms you need now and those you may need in a few years.', 'Think about sunlight, wind direction and where rainwater will go before fixing the layout.', 'Collect a few pictures of styles you like. They explain your taste faster than words.'],
  },
  '/structural-design': {
    tips: ['Tell us if you may add floors later, so the foundation can be planned for them.', 'Do not remove or cut columns and beams without asking an engineer.', 'Keep the structural drawings after construction. They are needed for any future change.'],
  },
  '/construction': {
    tips: ['Agree the scope, material brands and payment stages in writing before work starts.', 'Photograph pipes and wiring before they are covered. It helps with later repairs.', 'Concrete needs proper curing. Do not let the schedule cut it short.'],
  },
  '/estimation': {
    tips: ['Ask what an estimate leaves out, such as approval fees, compound wall, water source or interiors.', 'Keep some money aside for changes and price rises.', 'Compare quotations only when they cover the same items and quality.'],
  },
  '/documentation': {
    tips: ['An encumbrance certificate can be viewed and downloaded free on the Registration Department website, which also offers certified copies.', 'Patta and chitta details can be viewed on the state land records e-Services site.', 'Patta transfer can be applied for through the Tamil Nilam citizen portal or an e-Sevai centre.'],
    links: [['Registration Department (TNREGINET)', 'https://tnreginet.gov.in'], E_SERVICES, ['Tamil Nilam citizen portal', 'https://tamilnilam.tn.gov.in/citizen']],
  },
  '/fmb': {
    tips: ['An FMB sketch can be viewed on the state land records e-Services site.', 'Keep the district, taluk, village, survey number and sub-division number ready to find it.', 'A downloaded sketch does not show what is on the ground today. Measure the site before building a wall or selling a part.'],
    links: [E_SERVICES],
  },
}
