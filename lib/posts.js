// Blog articles. Newest first. Keep draft: true until the article is approved: a draft is not built and is not in the sitemap.
// Blocks: ['h2', text], ['p', text], ['ul', [items]], ['ol', [items]]
export const posts = [
  {
    slug: 'copper-pipe-tracking-hvac',
    draft: true,
    date: '2027-01-13',
    title: 'Copper pipe tracking: from BOQ to site, without losing the count',
    description: 'Five numbers every HVAC contractor should have for copper pipe, where the difference usually comes from, and how to start tracking it with a register.',
    body: [
      ['p', 'Ask one question in your office today: how much copper pipe is lying at each site right now? If the answer needs three phone calls, the count is already loose.'],
      ['h2', 'Five numbers that should match'],
      ['ol', ['Quantity in the BOQ', 'Quantity bought', 'Quantity sent to each site', 'Quantity installed', 'Quantity returned to the store']],
      ['p', 'Keep these for each pipe size. A total in kilograms or rupees hides the problem, because extra 1/4 inch and missing 5/8 inch cancel each other out.'],
      ['p', 'What was sent to site should equal what is installed, what is lying at site and what came back. If it does not, find out this week. After handover nobody remembers.'],
      ['h2', 'Where the difference comes from'],
      ['ul', [
        'Cut pieces. Short lengths stay at site and are never written down.',
        'Site-to-site transfer. Pipe goes to another job in a hurry, and both sites think the other one has written it.',
        'Direct delivery. The vendor sends pipe straight to site, so it never enters the store register.',
        'Issue without a slip. It was urgent, and the entry was left for the evening.',
      ]],
      ['h2', 'How to start with a register'],
      ['ul', [
        'Give every pipe size its own line.',
        'Write the project name on every issue, even for one coil.',
        'Make one person at each site responsible for receiving.',
        'Count the pipe lying at site once a week and compare.',
      ]],
      ['h2', 'How ZENO does it'],
      ['p', 'ZENO is software made only for HVAC contractors in India. For each item in a project you see the budget, how much is issued and how much is left, with a warning when little is left. Material sent by the vendor directly to site is received there. When one site sends pipe to another, stock moves only after the other site accepts it.'],
    ],
  },
  {
    slug: 'hvac-project-costing',
    draft: false,
    date: '2027-01-06',
    title: 'HVAC project costing: how to know your margin before the job ends',
    description: 'Four numbers to check every week on an HVAC project, where the money goes, and how to start project costing with a register or Excel.',
    body: [
      ['p', 'Many HVAC contractors find out the real margin of a project after the final bill. By then nothing can be changed. The fix is simple: compare spending with work done every week, while the job is running.'],
      ['h2', 'Where the money goes'],
      ['p', 'A VRF or ducted job has five main costs: material, labour, subcontractors, transport and small site expenses. Material is usually the one to watch first, because copper, insulation, cable and drain pipe leave the store in many small lots.'],
      ['p', 'The small costs matter too. One extra trip or two extra days of labour often do not get noted against the project. They become a general expense, and the project looks better than it is.'],
      ['h2', 'Four numbers to check every week'],
      ['ol', ['Money received from the client so far', 'Money spent so far, including material already sent to site', 'Percentage of work done', 'Percentage of budget spent']],
      ['p', 'Now compare the last two. If 40% of the work is done and 60% of the budget is spent, ask why today, not at handover. There may be a good reason, such as machines bought early. If there is none, you still have time to act.'],
      ['h2', 'How to start with a register or Excel'],
      ['ul', [
        'Give every project its own sheet, with a budget for each stage: refrigerant piping, drain, electrical, stands.',
        'Write the project name on every issue slip, purchase bill and expense.',
        'Fix one day a week to update it, and one person who is responsible.',
      ]],
      ['p', 'This works for one or two projects. With more sites it gets hard, because the same entry must be written in the store register, the purchase file and the project sheet.'],
      ['h2', 'How ZENO does it'],
      ['p', 'ZENO is software made only for HVAC contractors in India. When material is issued or an expense is approved against a project, the project cost updates from that same entry. The owner sees income, spending, margin and work done on one screen.'],
    ],
  },
];

export const livePosts = posts.filter((p) => !p.draft);
export const showDate = (d) => new Date(`${d}T00:00:00Z`).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
