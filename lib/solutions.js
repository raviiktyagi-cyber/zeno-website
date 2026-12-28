// One page for each thing contractors search on Google.
export const solutions = {
  'hvac-boq-software': {
    nav: 'BOQ import', visual: 'boq',
    title: 'HVAC BOQ software: upload Excel, AI makes the project | ZENO',
    description: 'Upload your client’s HVAC BOQ in Excel. ZENO’s AI separates equipment, material and labour and turns it into a project budget. You check before it saves.',
    h1: 'HVAC BOQ software that reads your client’s Excel',
    intro: 'Every client sends the BOQ in a different format. ZENO reads most Excel layouts, so you do not copy it into a template. Keep the BOQ on the first sheet, upload it, check what AI has read, and the project is ready with its budget.',
    points: [
      ['Long descriptions become short item names', 'Your store and site team see “Copper pipe, 15.9 mm”, and the full specification stays with the item.'],
      ['Labour does not mix with material', 'Core cutting, chiselling and scaffolding are kept apart from the items your store has to buy.'],
      ['VRF, chiller and ducting in one project', 'One project can hold more than one type of system, the way real jobs do.'],
      ['The BOQ becomes the budget', 'For each item you see the BOQ quantity, how much is issued and how much is left.'],
    ],
    faqs: [
      ['Does AI save anything by itself?', 'No. AI only reads and suggests. A person checks the list and presses save.'],
      ['What if the client changes the BOQ later?', 'You can change quantities, rates and items inside the project. You do not need to upload everything again.'],
      ['Can I try it with my own file?', 'Yes. Keep one Excel BOQ ready and we will load it on the demo call.'],
    ],
  },
  'hvac-project-management-software': {
    nav: 'Projects and cost', visual: 'cost',
    title: 'HVAC project management software for contractors in India | ZENO',
    description: 'Manage HVAC installation projects from BOQ to billing. See project cost, site progress, subcontractor work and material in one place. Book a free demo.',
    h1: 'HVAC project management software that shows the cost while you can still act',
    intro: 'Most contractors learn what a project really earned after it is over. ZENO collects cost as the work happens, so an overspend shows up in the week it starts.',
    points: [
      ['One page for one project', 'Material, site stock, subcontractors, daily reports and cost, without asking five people.'],
      ['Subcontractor work is checked twice', 'Work is entered by the office and confirmed by a manager before any bill.'],
      ['Daily site report from the phone', 'Know what happened on site today, with photos, without a phone call.'],
      ['Checklists made for HVAC work', 'Ready lists for VRF, chiller, ducted and split installations.'],
    ],
    faqs: [
      ['Which costs are included?', 'Material issued, equipment used, subcontractor bills and expenses recorded against the project. Office overheads are not included.'],
      ['Can my engineer see the profit?', 'No. Cost and profit are shown only to the roles that need them.'],
      ['Can I start with one project?', 'Yes, and we suggest it. Bring in the rest after your team is comfortable.'],
    ],
  },
  'hvac-inventory-software': {
    nav: 'Material and stock', visual: 'stock',
    title: 'HVAC inventory software: site-wise stock and material tracking | ZENO',
    description: 'Know how much copper pipe, insulation and duct is at the store and at every site, and who received it. Material tracking software for HVAC contractors in India.',
    h1: 'HVAC inventory software for material that never stays in one place',
    intro: 'In HVAC work, most material goes straight to site. A store register cannot follow it. ZENO keeps stock for the store and for every site.',
    points: [
      ['Direct-to-site purchases are counted', 'Material sent by the vendor to the site is received there and added to that site’s stock.'],
      ['Move material between sites', 'One site sends, the other accepts. Stock moves only after it is accepted.'],
      ['Compare rates before you buy', 'See recent purchase rates of the last 12 months for the same item.'],
      ['Leftover comes back on record', 'Unused and defective material is returned against the project, not forgotten at site.'],
    ],
    faqs: [
      ['The rate is often fixed after delivery. Will this work?', 'Yes. Receive the goods first and fill in the rate when it is agreed or when the bill comes.'],
      ['Do we have to enter all old stock first?', 'No. You can start counting from the day you start using ZENO.'],
      ['Does it track tools too?', 'Yes. Each tool shows who has it now and who had it before.'],
    ],
  },
  'amc-management-software': {
    nav: 'Service and AMC', visual: 'phone',
    title: 'AMC management software for AC and HVAC service companies | ZENO',
    description: 'AMC and service management software for HVAC companies in India. Contracts, invoice reminders, technician jobs, site photos and service reports, with a simple phone screen.',
    h1: 'AMC management software your technicians can use on day one',
    intro: 'The office keeps the contracts and gives out the jobs. The technician gets one clear job on the phone: accept, start, send the report.',
    points: [
      ['Every contract in one list', 'See contract dates and invoice reminders without opening a register.'],
      ['Hindi or English', 'Each technician picks the language he is comfortable with.'],
      ['Location check at the start', 'When location is on, ZENO checks that the technician is within 200 metres of the site.'],
      ['Every machine has a history', 'Brand, model, serial number, warranty and all jobs linked to the machine.'],
      ['Chargeable work gets billed', 'The office sees which jobs are chargeable and makes the bill from the closed job.'],
    ],
    faqs: [
      ['Do technicians need an app from the Play Store?', 'No. ZENO opens in the phone browser and can be added to the home screen.'],
      ['What if a technician cannot update the job?', 'The manager can fill it in for them, and ZENO records who did it.'],
      ['How much training do technicians need?', 'There are 2 short videos for technicians.'],
    ],
  },
};
export const solutionLinks = Object.entries(solutions).map(([slug, s]) => [`/${slug}`, s.nav]);
