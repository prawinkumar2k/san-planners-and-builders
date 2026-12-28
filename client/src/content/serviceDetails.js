// Longer text for each service page. General guidance only: no timelines, fees or promises.
// Management should check it before publishing.
export const DETAILS = {
  '/blueprint-approvals': {
    about: ['A building plan approval is the permission to build what is shown on your drawings. The local authority checks the plan against its rules, such as setbacks, road width, floor area, height and parking, before work begins.', 'The rules that apply depend on where your plot is, its size and how the building will be used. We look at your land records and plot measurements first, so the drawings are prepared for the right authority and the right category.'],
    when: ['You are building a new house or commercial building', 'You are adding a floor or extending an existing building', 'Your bank asks for an approved plan before a loan', 'You are changing how a building is used'],
    faqs: [['Why do I need an approved plan?', 'It allows you to build lawfully, and banks usually ask for it when you apply for a home loan.'], ['Can the plan change after approval?', 'Small changes may be possible, but significant ones usually need a revised approval. Tell us before changing anything on site.'], ['What if my papers are incomplete?', 'We tell you which records are missing. Our document services can help you apply for many of them.']],
  },
  '/dtcp-layout': {
    about: ['A layout divides a larger piece of land into plots with roads and common spaces. DTCP rules set out how that should be done, so every plot has proper access and the area has room for public use.', 'Planning the layout well at the start affects everything that follows: how many plots are usable, how wide the roads are, where water drains and how easily buyers can get their own building plans approved.'],
    when: ['You own agricultural or vacant land you want to develop', 'You plan to sell land as separate plots', 'You bought a plot in an unapproved layout and want to regularise it', 'You are setting up an industrial layout'],
    faqs: [['What is an approved layout?', 'A layout sanctioned by the planning authority, with its roads and open spaces marked.'], ['Why does road width matter?', 'It affects access, safety and what can later be built on the plots.'], ['What is Open Space Reservation?', 'Land within a layout that is set aside for public use, such as a park or play area.']],
  },
  '/design': {
    about: ['Good design starts with how you want to use the building. Room sizes, light, ventilation, movement between spaces and your budget are easier to settle on a drawing than on site.', 'We prepare the 2D drawings that define the building and the 3D views that show how it will look, so you, your family and your contractor work from the same picture.'],
    when: ['You want to plan a new home around your family', 'You want to compare elevation styles before deciding', 'You are renovating or redoing interiors', 'You need clear drawings to get quotations from contractors'],
    faqs: [['What is the difference between 2D and 3D design?', '2D drawings give measurements and layout. 3D views show the appearance, materials and colours.'], ['Can I ask for changes?', 'Yes. Changes are easiest before the approval drawings are filed.'], ['Can you follow Vastu preferences?', 'Yes. Tell us your preferences at the start so the layout is planned around them.']],
  },
  '/structural-design': {
    about: ['The structure is what carries your building: foundations, columns, beams and slabs. Its design depends on the soil, the number of floors, how the space will be used and the loads it must take.', 'A proper structural design helps avoid both weak members and wasted material. It gives the site team sizes and reinforcement details to follow instead of relying on guesswork.'],
    when: ['You are building more than a single floor', 'You plan to add a floor to an existing building', 'You need a steel or industrial structure', 'You see cracks or want a building checked'],
    faqs: [['Why is a structural design needed?', 'It sizes the foundation, columns and beams for the loads they will carry.'], ['Do I need a soil test?', 'It is advisable, especially for larger buildings or uncertain ground, because the foundation depends on it.'], ['Can you check an existing building?', 'Yes. We assess its structural condition and explain what we find.']],
  },
  '/construction': {
    about: ['Construction involves many people and many decisions: materials, labour, sequence of work and quality checks. When nobody coordinates them, delays and extra costs follow.', 'We help you plan the work, arrange materials and keep an eye on the site, so what is built follows the approved drawings and the agreed specification.'],
    when: ['You cannot visit the site every day', 'You want one point of contact for the whole build', 'You need advice on materials and methods', 'You want work checked at important stages'],
    faqs: [['Can you manage the whole build?', 'Yes, from planning and materials to site supervision. The exact scope is agreed before work starts.'], ['Can I hire you only for advice?', 'Yes. You can book a consultation without full project management.'], ['What should be ready before work starts?', 'An approved plan, structural drawings and an agreed budget.']],
  },
  '/estimation': {
    about: ['An estimate turns drawings into quantities and costs: earthwork, concrete, steel, brickwork, finishes and labour. It shows where your money is likely to go.', 'With that breakdown you can set a realistic budget, compare finishes and decide what to do now and what can wait. Actual costs still change with market rates and design changes.'],
    when: ['You are planning a budget before building', 'Your bank asks for an estimate', 'You need a property valuation', 'You want to compare contractor quotations'],
    faqs: [['Can the estimate support a bank loan?', 'We prepare bank estimates. The bank decides on the loan.'], ['Will the final cost match the estimate?', 'It is a careful forecast, not a fixed price. Rates and changes can move the total.'], ['What do you need to prepare it?', 'Your floor plan, built-up area and finish preferences.']],
  },
  '/documentation': {
    about: ['Land and property work depends on records. A patta shows the landholding in government revenue records, and an encumbrance certificate (EC) lists registered transactions on a property, such as sales and mortgages.', 'Checking these before you buy, sell or build helps you find gaps early. We help you apply for the records and understand what each one is for.'],
    when: ['You are buying or selling land', 'Property has passed to you and the patta needs updating', 'A bank asks for EC or deed copies', 'You need a topographical sketch for an application'],
    faqs: [['What is an EC?', 'A certificate listing the registered transactions on a property for a chosen period.'], ['What is a patta name transfer?', 'Updating revenue records so the land is recorded in the new owner’s name.'], ['Which records can you help with?', 'EC, patta name transfer, SRO deed copy, NEC and topographical sketches.']],
  },
  '/fmb': {
    about: ['The Field Measurement Book (FMB) sketch records the shape, measurements and boundaries of a survey field. It is one of the basic references when land is bought, divided or built on.', 'When a piece of land is shared or sold in parts, subdivision records each part separately. We help you check the records, measure the land and follow up the application.'],
    when: ['A family property is being divided', 'You are selling part of your land', 'Boundaries are unclear or disputed', 'You need a survey sketch for an approval'],
    faqs: [['What is an FMB sketch?', 'A record of the measurements and boundaries of land.'], ['What is subdivision?', 'Splitting one survey field into separate parts that are recorded individually.'], ['What if the site does not match the sketch?', 'We measure the land and explain the differences and the steps available.']],
  },
  '/design-2d': {
    about: ['2D drawings are the working language of a building: floor plans, elevations and sections with measurements. Approval applications and site work both rely on them.', 'We plan room sizes, doors, windows and services together, so problems are solved on paper.'],
    when: ['You need drawings for plan approval', 'Your contractor needs measured drawings', 'You want a Vastu-based plan', 'You need plumbing and electrical layouts'],
    faqs: [['What drawings will I need?', 'Usually floor plans, elevations and a section. We confirm the set for your project.'], ['Can you modify an existing plan?', 'Yes. Share the current drawing and tell us what should change.'], ['Do you include plumbing and electrical layouts?', 'Yes, when they are part of the agreed scope.']],
  },
  '/design-3d': {
    about: ['A 3D view lets you see proportions, materials and colours before anything is built. It is often the easiest way for a family to agree on a design.', 'We model the exterior and interiors from your plan and refine them with your feedback.'],
    when: ['You want to see the elevation before building', 'You are choosing colours and materials', 'You are planning interiors or a renovation', 'You want a walkthrough to show your family'],
    faqs: [['Do I need a floor plan first?', 'A plan helps. If you do not have one, we can start with that.'], ['Will the building look exactly like the render?', 'The render is a close guide. Materials and light on site can differ slightly.'], ['Can you design only the interiors?', 'Yes, using your existing plan and measurements.']],
  },
}
