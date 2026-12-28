"""Builds the keyword lists (CSV) and a printable HTML page for the keyword PDF.
Run after `npm run build`:  python -I tools/seo_keywords.py <html-output-path>
The phrases are candidates written from the site's services and areas. No search
volume or difficulty has been measured for any of them."""
import csv, html, json, re, sys

LOCAL = ['Perundurai', 'Erode', 'Chennimalai', 'Gobichettipalayam', 'Bhavani', 'Sathyamangalam', 'Anthiyur', 'Tiruppur', 'Uthukuli']
CONFIRM = ['Coimbatore', 'Salem', 'Namakkal']  # listed only as DTCP district offices

# name, page, core terms, other phrases, questions, Tamil / Tanglish
SERVICES = [
 ('Building plan approval', '/services#blueprint-approvals',
  ['building plan approval', 'house plan approval', 'building approval consultant'],
  ['blueprint approval', 'government blueprint approval', 'online blueprint submission', 'topographical sketch for plan approval', 'commercial building plan approval', 'industrial building approval', 'building extension approval', 'first floor construction approval', 'building layout drawing for approval', 'single window building plan approval', 'patta and EC help for building approval', 'approved plan for home loan', 'residential building approval service', 'self certification building permit help'],
  ['how to get building plan approval in Tamil Nadu', 'what documents are needed for building plan approval', 'is building plan approval needed for a small house', 'can a building plan be changed after approval', 'why do banks ask for an approved plan', 'where to apply for house plan approval online', 'what happens if I build without plan approval', 'do I need approval to add a floor'],
  ['வீட்டு பிளான் அப்ரூவல்', 'கட்டிட வரைபட அனுமதி', 'veedu plan approval', 'building approval eppadi vanguvathu', 'veedu katta anumathi', 'blueprint approval Tamil']),
 ('DTCP layouts', '/services#dtcp-layout',
  ['DTCP approval', 'DTCP layout approval', 'DTCP consultant'],
  ['DTCP layout planning', 'unapproved layout regularisation', 'unapproved plot approval', 'single plot regularisation', 'industrial layout approval', 'residential layout approval', 'road width for DTCP layout', 'open space reservation layout', 'layout drawing for DTCP', 'private passage approval', 'layout compliance check', 'agricultural land to plot layout', 'plot promoter layout service', 'DTCP approved plot check'],
  ['what is DTCP approval', 'how to check if a plot is DTCP approved', 'difference between approved and unapproved layout', 'how to regularise an unapproved plot', 'what is open space reservation', 'why does road width matter in a layout', 'can I build on an unapproved plot', 'is panchayat approval the same as DTCP approval'],
  ['DTCP அப்ரூவல்', 'மனை அங்கீகாரம்', 'DTCP approval eppadi', 'manai approval', 'unapproved plot regularisation Tamil', 'layout approval Tamil Nadu Tamil']),
 ('Design (2D and 3D)', '/services#design',
  ['house plan design', '3D elevation design', 'building designer'],
  ['2D floor plan drawing', '3D house design', 'front elevation design', 'interior design for house', 'exterior design for house', 'Vastu house plan', '3D walkthrough of house', '30x40 house plan design', '20x30 house plan design', 'duplex house design', 'commercial building elevation', 'electrical and plumbing layout drawing', 'sectional drawing service', 'home renovation design'],
  ['what is the difference between 2D and 3D design', 'how much planning is needed before building a house', 'can I get a Vastu based house plan', 'which drawings are needed to build a house', 'do I need a floor plan before 3D design', 'can a house elevation be changed later', 'how to choose an elevation design', 'what rooms should a house plan include'],
  ['வீடு வரைபடம்', '3D வீடு டிசைன்', 'veedu plan design', 'veedu elevation design', 'Vastu veedu plan', '3D front design Tamil']),
 ('Structural design', '/services#structural-design',
  ['structural engineer', 'structural design service', 'structural drawing'],
  ['RCC structural design', 'foundation design for house', 'column and beam design', 'load calculation for building', 'steel structure design', 'industrial structure design', 'structural integrity check', '3D structural modelling', 'footing design for house', 'slab design drawing', 'structural design for added floor', 'building crack inspection', 'green building structural certification', 'commercial building structural design'],
  ['is structural design needed for a house', 'do I need a soil test before building', 'can an extra floor be added to my house', 'why does column size matter', 'what causes cracks in a building', 'can a column be removed', 'what is a structural drawing', 'who checks the strength of a building'],
  ['கட்டிட பொறியாளர்', 'structural engineer Tamil', 'veedu foundation design', 'column beam design Tamil', 'building strength check Tamil', 'கட்டிட அமைப்பு வடிவமைப்பு']),
 ('Construction consulting', '/services#construction',
  ['construction company', 'building contractor consultant', 'construction project management'],
  ['construction consultancy for house', 'site supervision service', 'house construction supervision', 'material procurement for construction', 'construction quality check', 'construction consultation', 'owner side project management', 'commercial construction management', 'industrial construction consultant', 'turnkey house planning help', 'construction stage inspection', 'NRI house construction management', 'construction schedule planning', 'renovation project management'],
  ['how to manage house construction when away', 'what to check before construction starts', 'how to check construction quality', 'what should a construction agreement include', 'why is concrete curing important', 'can I hire a consultant only for advice', 'what are the stages of house construction', 'how to choose building materials'],
  ['வீடு கட்டுமானம்', 'veedu kattum company', 'construction engineer Tamil', 'veedu katta consultant', 'building work supervision Tamil', 'கட்டுமான ஆலோசகர்']),
 ('Estimation and valuation', '/services#estimation',
  ['house construction estimate', 'building estimation service', 'property valuation'],
  ['building valuation for bank', 'bank loan estimate for house', 'construction cost estimate', 'BOQ preparation', 'quantity estimation for building', 'cost analysis for construction', 'budget planning for house', 'commercial building estimate', 'renovation cost estimate', 'engineer valuation certificate', 'house loan estimate engineer', 'material quantity calculation', 'contractor quotation comparison help', 'industrial building estimate'],
  ['how is house construction cost estimated', 'what does a building estimate include', 'what is needed to prepare an estimate', 'can an estimate be used for a bank loan', 'why does the final cost differ from the estimate', 'how much should I keep for extra costs', 'who can value a property', 'how to compare contractor quotations'],
  ['வீடு கட்ட செலவு', 'veedu katta evlo aagum', 'building estimate Tamil', 'veedu estimate for loan', 'property valuation Tamil', 'கட்டிட மதிப்பீடு']),
 ('Property documents', '/services#documentation',
  ['property document services', 'patta name transfer help', 'encumbrance certificate help'],
  ['online EC apply help', 'SRO EC service', 'SRO deed copy', 'non encumbrance certificate', 'patta transfer service', 'chitta copy help', 'property document checking', 'land record assistance', 'document writer for property', 'topographical sketch preparation', 'documents for buying land', 'documents for selling property', 'legal property paper help', 'certified copy of sale deed'],
  ['what is an encumbrance certificate', 'how to apply for patta name transfer', 'what documents to check before buying a plot', 'what is the difference between patta and chitta', 'how to get a copy of a sale deed', 'why check EC before buying land', 'what is a non encumbrance certificate', 'which papers are needed to sell property'],
  ['பட்டா பெயர் மாற்றம்', 'வில்லங்க சான்றிதழ்', 'patta name transfer eppadi', 'EC online Tamil', 'patta chitta Tamil', 'sale deed copy Tamil']),
 ('Survey, FMB and subdivision', '/services#fmb',
  ['land surveyor', 'FMB sketch service', 'land subdivision service'],
  ['FMB drafting', 'field measurement book sketch', 'land survey for house site', 'topo sketch service', 'survey plan drawing', 'surveyor map', 'family property subdivision', 'land boundary measurement', 'patta subdivision help', 'plot measurement service', 'agricultural land survey', 'site boundary marking survey', 'land area measurement', 'subdivision application follow up'],
  ['what is an FMB sketch', 'how to apply for land subdivision', 'how to measure a plot', 'what to do if the site does not match the sketch', 'how to divide family land', 'how to check land boundaries', 'where to view an FMB sketch', 'when is subdivision needed'],
  ['நில அளவை', 'பட்டா உட்பிரிவு', 'FMB sketch Tamil', 'nilam alavu eppadi', 'land survey Tamil', 'sub division patta Tamil']),
]
BRAND = ['SAN Planners', 'SAN Planners Perundurai', 'SAN Planners Erode', 'SAN Planners and Building Designs', 'SAN Planners and Designers', 'SAN Planners building designs', 'SAN Planners contact number', 'SAN Planners address', 'SAN Planners reviews', 'SAN Planners services', 'SAN Planners projects', 'SAN group Perundurai', 'San building planners Perundurai', 'SAN planners DTCP', 'SAN planners house plan', 'SAN Planners Kanjikovil Road']

site = json.load(open('client/build/prerender.json', encoding='utf-8'))
meta = json.load(open('client/src/content/seo.json', encoding='utf-8'))
STOP = {'a', 'an', 'the', 'is', 'in', 'for', 'of', 'to', 'and', 'how', 'what', 'do', 'i', 'can', 'my', 'on', 'if', 'it', 'be', 'does', 'why', 'which', 'when', 'where', 'who'}

def words(text):
    return set(re.findall(r'\w+', html.unescape(text).lower()))

def status(phrase, page, location):
    if location in CONFIRM:
        return 'Confirm service area first'
    route = page.split('#')[0]
    need = words(phrase) - STOP
    if need <= words(' '.join(meta[route])):
        return 'In page title or description'
    if need <= words(re.sub(r'<[^>]+>', ' ', site[route])):
        return 'Words appear on page'
    return 'Not on page yet'

rows, seen = [], set()
def add(phrase, category, location, intent, kind, page, priority):
    if phrase.lower() in seen:
        return
    seen.add(phrase.lower())
    rows.append({'Keyword': phrase, 'Service category': category, 'Target location': location, 'Search intent': intent, 'Keyword type': kind,
                 'Landing page': page, 'Priority': priority, 'Search volume': 'Not researched', 'Keyword difficulty': 'Not researched',
                 'Impressions and clicks': 'Unavailable (no Search Console access)', 'Implementation status': status(phrase, page, location)})

for phrase in BRAND:
    add(phrase, 'Brand', 'Erode district', 'Navigational', 'Brand', '/', 'High')
for name, page, core, other, questions, tamil in SERVICES:
    for i, term in enumerate(core):
        for place in LOCAL:
            add(f'{term} in {place}', name, place, 'Commercial (local)', 'Local', page, 'High' if place in ('Perundurai', 'Erode') and i < 2 else 'Medium')
    add(f'{core[0]} near me', name, 'Near searcher', 'Commercial (local)', 'Local', page, 'High')
    for phrase, place, priority in [(f'{core[0]} cost in Erode', 'Erode', 'Medium'), (f'{core[0]} fees in Perundurai', 'Perundurai', 'Medium'),
                                    (f'best {core[1]} in Erode', 'Erode', 'Medium'), (f'{core[2]} near me', 'Near searcher', 'Medium'), (f'{core[1]} near me', 'Near searcher', 'Medium')]:
        add(phrase, name, place, 'Commercial (local)', 'Local', page, priority)
    for phrase in other:
        add(phrase, name, 'Erode district', 'Commercial', 'Long-tail', page, 'Medium')
    for phrase in questions:
        add(phrase, name, 'Tamil Nadu', 'Informational', 'Question', page, 'Low')
    for phrase in tamil:
        add(phrase, name, 'Tamil Nadu', 'Informational / commercial', 'Tamil or Tanglish', page, 'Low')
    if name == 'DTCP layouts':
        for term in core:
            for place in CONFIRM:
                add(f'{term} in {place}', name, place, 'Commercial (local)', 'Local', page, 'Low')

def save(path, data):
    with open(path, 'w', newline='', encoding='utf-8-sig') as f:
        out = csv.DictWriter(f, fieldnames=list(data[0]))
        out.writeheader(); out.writerows(data)

save('SEO_KEYWORD_MASTER.csv', rows)
save('SEO_LOCAL_KEYWORDS.csv', [r for r in rows if r['Keyword type'] == 'Local'])

pages = []
for route, (title, description) in meta.items():
    url = 'https://www.sanplanners.com' + route
    primary = next((r['Keyword'] for r in rows if r['Landing page'] == route), '')
    pages.append({'Route': route, 'Title': title, 'Title length': len(title), 'Meta description': description, 'Description length': len(description),
                  'Canonical URL': url, 'Robots': 'index, follow', 'Open Graph URL': url, 'Open Graph image': 'https://www.sanplanners.com/og-image.jpg',
                  'Twitter card': 'summary_large_image', 'H1': html.unescape(re.sub(r'<[^>]+>', '', (re.search(r'<h1[^>]*>(.*?)</h1>', site[route], re.S) or [None, ''])[1])).strip(),
                  'Example keyword': primary})
save('SEO_PAGE_MAPPING.csv', pages)

e = html.escape
out = ['<!doctype html><meta charset="utf-8"><title>SAN Planners keyword list</title><style>',
       '@page{size:A4;margin:14mm 10mm} body{font:10px "Segoe UI","Nirmala UI",sans-serif;color:#1b2438;margin:0}',
       'h1{font-size:22px;color:#101f3c;margin:0 0 4px} h2{font-size:14px;color:#101f3c;border-bottom:3px solid #f2a52b;padding-bottom:3px;margin:18px 0 8px}',
       'table{width:100%;border-collapse:collapse} th{background:#101f3c;color:#fff;text-align:left} th,td{border:1px solid #d9d2c3;padding:3px 5px;vertical-align:top}',
       'thead{display:table-header-group} tr{break-inside:avoid} p,li{font-size:11px;line-height:1.5}</style>',
       '<h1>SAN Planners &amp; Building Designs</h1><p><b>SEO keyword list: ' + str(len(rows)) + ' keywords</b> &middot; prepared 28 December 2026</p>',
       '<ul><li>These are <b>candidate</b> keywords built from the services and areas on the website. Search volume and competition have <b>not</b> been measured. Check them in Google Keyword Planner and Search Console.</li>',
       '<li>Do not paste this list into the website. Use each phrase naturally in the page, article or Google Business post it belongs to.</li>',
       '<li>Coimbatore, Salem and Namakkal need confirmation that you take work there. Tamil phrases are for posts and research; the website is in English.</li>',
       '<li><b>On site</b> column: <b>Title</b> = in the page title or description; <b>Text</b> = the words appear on the page; <b>Not yet</b> = not on the page; <b>Confirm</b> = area not confirmed.</li></ul>']
short = {'In page title or description': 'Title', 'Words appear on page': 'Text', 'Not on page yet': 'Not yet', 'Confirm service area first': 'Confirm'}
counter = 0
for category in ['Brand'] + [s[0] for s in SERVICES]:
    group = [r for r in rows if r['Service category'] == category]
    out.append(f'<h2>{e(category)} ({len(group)}) &middot; page {e(group[0]["Landing page"])}</h2><table><thead><tr><th style="width:6%">No.</th><th style="width:48%">Keyword</th><th style="width:18%">Type</th><th>Location</th><th style="width:8%">Priority</th><th style="width:8%">On site</th></tr></thead><tbody>')
    for r in group:
        counter += 1
        out.append(f'<tr><td>{counter}</td><td>{e(r["Keyword"])}</td><td>{r["Keyword type"]}</td><td>{r["Target location"]}</td><td>{r["Priority"]}</td><td>{short[r["Implementation status"]]}</td></tr>')
    out.append('</tbody></table>')
open(sys.argv[1], 'w', encoding='utf-8').write(''.join(out))
from collections import Counter
print('keywords', len(rows)); print(dict(Counter(r['Keyword type'] for r in rows))); print(dict(Counter(r['Implementation status'] for r in rows)))
