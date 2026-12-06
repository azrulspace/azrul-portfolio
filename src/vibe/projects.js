import { formatMoney, totals, transactionsFor } from './finance.js'

const path = '/vibe/ledgerly'
const overviewImage = '/images/ledgerly/finance-overview.webp'
const demoPath = `${path}/demo`

export const ledgerly = {
  name: 'Ledgerly',
  path,
  demoPath,
  category: 'Finance dashboard',
  summary: 'A monthly finance workspace for independent studios to track income, expenses, and cash flow.',
  technology: 'React',
  metadata: {
    Role: 'Product design & frontend',
    'Project type': 'Self-initiated',
    Status: 'Interactive prototype',
    Stack: 'React · CSS · JavaScript',
    Scope: 'Cash flow overview and transaction filters',
  },
  overview: 'At month end, studio owners need to see how much cash they kept and which payments explain it. Ledgerly pairs a monthly snapshot with a transaction list so they can trace each total to its entries.',
  demoHint: `Select Total expenses to trace ${formatMoney(totals.expenses)} back to the ${transactionsFor('expense').length} sample payments that make up the total.`,
  screens: [
    {
      name: 'Finance Overview',
      image: overviewImage,
      width: 1102,
      height: 658,
      alt: 'Ledgerly overview with income, expenses, net cash flow, and a running balance chart',
      caption: 'Income, expenses, and net cash flow sit side by side. The running balance shows when expenses reduced the cash kept that month.',
    },
    {
      name: 'Transactions',
      image: '/images/ledgerly/transactions.webp',
      width: 1102,
      height: 646,
      alt: 'Ledgerly Transactions with the Expense filter selected and the matching payment rows',
      caption: 'The Expense filter carries over from the summary card. Each row shows the account, date, type, and amount behind the total.',
    },
  ],
  buildNotes: [
    {
      title: 'One dataset for both screens',
      text: 'The summary, balance chart, and filtered table all read from the same signed transactions. AI assisted with the React prototype and the expense drill-down.',
    },
    {
      title: 'Verify the expense drill-down',
      text: 'Open the demo, select Total expenses, and check that the Expense filter is active and the displayed payments add up to the overview total. The demo runs in the browser with one month of sample data.',
    },
  ],
}

const falconImages = '/images/tmfalcon-vibe'
const falconScreen = (name, file, alt, caption, width = 2212) => ({ name, image: `${falconImages}/${file}`, width, height: 1316, alt, caption })

export const tmFalcon = {
  name: 'TM Falcon',
  path: '/vibe/tm-falcon',
  demoPath: 'https://tm-falcon-visual-sample.vercel.app/',
  sourceUrl: 'https://github.com/azrulspace/TM-Falcon-Visual-Sample.git',
  logo: `${falconImages}/tm_falcon_logo.svg`,
  logoSize: { width: 187, height: 40 },
  pageTitle: 'TM Falcon, operations console | Vibe project',
  description: 'TM Falcon is an operations console prototype that turns AI camera alarms on poles and cables into triaged events, cases and preventive work.',
  category: 'Operations console',
  summary: 'An operations console that turns AI camera alarms on poles and cables into events, cases and preventive work.',
  technology: 'React · TypeScript',
  metadata: {
    Role: 'Product design and frontend',
    'Project type': 'Client project, Krenovator Technology',
    Status: 'Interactive prototype',
    Stack: 'React · TypeScript · Vite · Tailwind CSS · Radix UI · Mapbox',
    Scope: 'Event triage, AI risk, cases, preventive work, assets, live view, reports',
  },
  overview: 'Cameras on poles raise AI alarms when something comes near a cable. TM Falcon gives operators one console to check the riskiest alarms first, review the evidence and open a case. I designed it in Figma and built the prototype with AI assisted coding.',
  cover: { image: `${falconImages}/tm_falcon_og_cover.webp`, width: 2214, height: 1316, alt: 'TM Falcon Overview with a satellite map of poles and cable spans.' },
  overviewScreen: { image: `${falconImages}/tm_falcon_hero_overview.webp`, width: 2214, height: 1316, alt: 'TM Falcon Overview with a satellite map of poles and cable spans, a KPI strip and an attention queue of events.' },
  screens: [
    falconScreen('Overview', 'tm_falcon_walkthrough_01_overview.webp',
      'Overview map with layer controls, a time bar and an event popup.',
      'Operators start on a map of poles, cable spans and devices with an attention queue beside it. Layers and a time bar change what the map shows, and an event popup links straight to its case.', 2214),
    falconScreen('Event inbox', 'tm_falcon_walkthrough_02_event_inbox.webp',
      'Event inbox table with risk badges, tags, case codes and filters for risk, case, acknowledgement, time, site and tags.',
      'Every row shows the AI risk, the case and the tags, and the summary appears on hover. The High risk card counts the events to look at first and filters the table when clicked.'),
    falconScreen('Event detail', 'tm_falcon_walkthrough_03_event_detail.webp',
      'Event detail page with the camera snapshot, location map, key facts and tags.',
      'The evidence comes first: snapshot and clip next to the location, the source device, the case and the tags. A note on the page reminds the operator that a detection is not proof of damage.'),
    falconScreen('Case detail', 'tm_falcon_walkthrough_04_case_detail.png.webp',
      'Case detail page with the source event, assignee, status and activity.',
      'An event that needs action becomes a case. The case keeps the source event, the assignee and the status together, and links back to the evidence.'),
    falconScreen('Risk and preventive work', 'tm_falcon_walkthrough_05_risk_preventive.webp',
      'Risk page with ranked cable segments, priority filters, a confidence meter and a map.',
      'Cable segments are ranked into high, medium and low priority with a confidence meter, so the team knows which spans to inspect first. A sheet explains how the ranking works.'),
    falconScreen('Assets and registers', 'tm_falcon_walkthrough_06_assets_register.png.webp',
      'Asset register table with category colours, pinned columns, filters and bulk actions.',
      'Assets, cables, passive protection, categories and imports share one register pattern with pinned columns, category colours and bulk actions. Asset Maps shows the same records on the map.'),
    falconScreen('Live view', 'tm_falcon_walkthrough_07_live_view.webp',
      'Live view monitor wall with several camera tiles and a camera switcher.',
      'Operators can watch one camera or a monitor wall of grouped cameras. Offline cameras and long sessions have their own states, including a prompt that asks whether the operator is still watching.'),
    falconScreen('Tag Management', 'tm_falcon_walkthrough_08_tag_management.webp',
      'Tag Management table with tag names, source, event counts, status and last changed.',
      'Admins and operators manage the tags used on events. The event count opens a list of the tagged events, and a History tab records every change.'),
  ],
  buildNotes: [
    {
      title: 'A design system a coding agent can follow',
      text: 'I wrote the Figma foundations as a style guide with tokens, naming rules and light and dark themes. The coding agent builds with tokens only, so no colour, size or spacing is hardcoded and the interface stays consistent across more than thirty screens.',
    },
    {
      title: 'User stories became run files',
      text: 'Each feature started as a Jira user story. I turned it into a run file with phases, acceptance checks and a short report, then ran it in the coding agent with one branch per feature and one commit per phase. The plans and reports stay in the repo next to the code, and over 270 automated tests guard the data rules, including the AI risk mapping.',
    },
    {
      title: 'Data behind adapters, not hardcoded',
      text: 'The prototype has no backend. Tags, sites and assets sit behind typed adapters with local implementations, simulated latency, and injected failures and conflicts. That is how empty, error and conflict states got designed instead of hoped for. A Prototype tools panel switches roles, resets data and runs connection checks across screens.',
    },
    {
      title: 'Verify the risk level',
      text: 'Open the demo, go to Event inbox and click the High risk card. The table filters to the events with a High AI risk, and each row shows its risk badge, case and tags. Open one to see the evidence and the AI risk on its page. The demo runs in the browser with sample data.',
    },
  ],
}

export const ordalinCV = {
  name: 'OrdalinCV',
  comingSoon: true,
  category: 'Coming soon',
  summary: 'The case study for this project is on its way.',
}

export const vibeProjects = [ordalinCV, tmFalcon]
