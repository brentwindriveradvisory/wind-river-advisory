// Case study content shared by the homepage (featured) and the Work page (full set).

import type { ReactNode } from 'react'

export type CaseStudy = {
  id: string
  tag: string
  title: string
  problemLabel?: string
  problem: ReactNode
  problemItems?: string[]
  problemAfter?: string
  solutionLabel?: string
  solutionName: ReactNode
  solution: string
  solutionItems?: { label: string; text: string }[]
  results?: string[]
  quote?: { text: string; attribution: ReactNode }
}

export const cases: Record<string, CaseStudy> = {
  marginReport: {
    id: 'margin-report',
    tag: 'Margin Reporting',
    title: 'Automated margin reporting by customer segment, product line and product category',
    problem:
      "The brand sells through its website, international dealers, Amazon and more than 30 trade shows a year, but had no clear way to compare profitability across products, channels or customer segments. Answering that meant exporting data from Fishbowl and Shopify, matching thousands of order lines by hand, and rebuilding pivot tables. Each report took a full day of senior staff time, and the team needed one about 20 times a year, counting month-end and ad hoc requests.",
    solutionName: 'Automated margin report',
    solution:
      'An automation that pulls sales and cost data from Fishbowl, matches every order to its sales channel and customer segment using Shopify data, brings in Amazon sales and fees so Amazon margins sit alongside every other channel, and delivers a finished report on the 1st of each month or whenever the team needs one. It shows previous-month and year-to-date margins by product, series, category and customer segment, with no manual work. A weekly check flags any newly sold products that haven\'t been categorized yet, with a suggested product line and category based on similar items, so every sale is categorized correctly before the monthly report runs.',
    results: [
      'Saves about 186 hours of staff time a year, roughly $15,810',
      'Runs on its own in about two minutes',
      'For the first time, the team can see margins by customer segment, product line and product category',
    ],
    quote: {
      text: 'Working with Brent has been fantastic. He grasped our business and our needs very quickly, pulled information from our various platforms and turned it into a very usable margin report. We now have our margins by product line, category and customer segment in a well-built automated report just when we need it. We now use it for monthly reviews of our pricing and discount strategy as well as quarterly reviews of customer and product pricing.',
      attribution: 'Co-owner and CFO, outdoor DTC brand',
    },
  },
  orderAudit: {
    id: 'order-audit',
    tag: 'Order Operations',
    title: 'A daily order audit that catches problems before customers do',
    problem:
      'Every morning, staff spent 30 minutes reviewing new Shopify orders for fraud risk, missing addresses and special instructions. Each week, they spent another 45 minutes checking open orders against ShippingEasy to find shipments running late. It was slow, it was easy to miss things, and it gave no view of patterns over time.',
    solutionName: 'Automated daily order audit',
    solution:
      'Every weekday at 6 a.m., an automation checks new orders and every open order across Shopify and ShippingEasy against 16 rules, and emails a short list of orders that need attention. Staff adjust thresholds and exceptions in a simple sheet, and a monthly summary tracks flag types, on-time shipping rates and median days to ship.',
    results: [
      'Saves about 164 hours of staff time a year, roughly $13,940',
      'In its first full month, it caught 68 issues that needed action across 1,289 orders, including fraud-risk orders, accessory mismatches, orders missing from the shipping system, and shipped orders with no tracking',
      'New shipping analytics: 99.2% of orders shipped on time in November, with a median of 0.6 days to ship',
    ],
    quote: {
      text: 'The audit goes so much faster with that summary email, and it catches things we used to miss. It has turned out to be a project with a lasting effect.',
      attribution: 'Director of Systems and Admin, outdoor DTC brand',
    },
  },
  amazonSku: {
    id: 'amazon-sku',
    tag: 'Amazon Reporting',
    title: 'Amazon sales and margin by SKU, across the US and Canada',
    problem:
      'The brand sells on Amazon in both the US and Canada and tracked sales by product throughout the month. Each report meant downloading exports from both marketplaces, converting Canadian dollars, and combining everything in a spreadsheet. That took 45 minutes for the mid-month and month-end reports and 10 minutes for each weekly check. Even then, the reports showed sales only, not what each product actually earned.',
    solutionName: 'Automated Amazon sales and margin report',
    solution:
      'Staff email three files: the Amazon US and Canada sales exports and a product cost export from Fishbowl. Within minutes they get back a finished Google Sheet. It converts Canadian sales at the Bank of Canada rate, matches every Amazon SKU to its cost in Fishbowl, and shows sales and margin by SKU for each marketplace and combined. Because it can run any week, the team can watch sales and margin during busy periods and decide where advertising spend is paying off.',
    results: [
      'Saves about 32 hours of staff time a year, roughly $2,720',
      'For the first time, the team can see margin by SKU on Amazon, not just sales',
      'Weekly, mid-month and month-end reports arrive in the same format every time',
    ],
    quote: {
      text: "I used to download the US and Canada exports, convert the Canadian sales and piece it all together in a spreadsheet every time. Now the report just shows up, in the same format every time, whether it's the weekly check or month-end. We've already used it to track advertising spending over a large holiday selling weekend.",
      attribution: 'Director of Systems and Admin, outdoor DTC brand',
    },
  },
  monthEnd: {
    id: 'month-end',
    tag: 'Month-End Finance',
    title: 'Month-end Shopify reporting for sales, sales tax and payout reconciliation',
    problem: 'Every month, staff built three reports by hand from Shopify:',
    problemItems: [
      'An orders report with a tab for every trade show and sales channel (60 minutes)',
      'A payouts report covering Shopify and Amazon, used to file sales tax (50 minutes)',
      "A check of the payout balance for the CFO's month-end reconciliation (20 minutes)",
    ],
    problemAfter:
      'The balance check was the most fragile. If anyone ran it late, they had to back out every payout made after the 1st.',
    solutionName: 'Automated month-end Shopify reports',
    solution: 'Three automations now run on their own each month:',
    solutionItems: [
      { label: 'Orders report', text: 'sorts every order to the right trade show or sales channel, using rules staff edit in a shared sheet, and adds cash totals per show.' },
      { label: 'Payouts report', text: 'combines Shopify and Amazon payouts and breaks out sales tax by state, and by county for their home state, ready for filing.' },
      { label: 'Payout balance', text: 'captured at 12:01 a.m. on the 1st, so the CFO gets the exact month-end figure.' },
    ],
    results: [
      'Saves about 26 hours of staff time a year, roughly $2,210',
      'Sales tax by state and by county is ready to file each month',
      'The month-end payout balance is exact every time, with no payouts to back out',
    ],
    quote: {
      text: "Month-end is a lot easier now. Our Shopify orders, payouts and sales tax reports show up on their own, the sales tax is broken out and ready to file, and the payout balance is right every time. It's one less thing I have to chase down each month.",
      attribution: 'Co-owner and CFO, outdoor DTC brand',
    },
  },
  academy: {
    id: 'academy',
    tag: 'Education Services · Language Academy',
    title: 'A custom web app to run a full multi-subject academy from any phone',
    problem:
      'Running an academy across eight subjects and dozens of classes meant tracking attendance, payments, and teacher hours entirely by hand. Payment reconciliation happened at the end of each month from scattered records, parent notifications required individual messages, and there was no way to see enrollment, revenue, or expenses in one place.',
    solutionName: 'Rise Academy Attendance & Payments, custom operations web app',
    solution:
      "A browser-based app that manages the full operation in one place: attendance with session lock and confirm, automated WhatsApp and email notifications for absences and cancellations, monthly payment tracking with running balances, bank statement import with auto-categorized expenses, and a one-click P&L report. Enrollment stats and per-student attendance percentages update automatically. Monthly schedules self-generate based on each class's recurring pattern. Runs from any phone or computer, no download needed.",
    quote: {
      text: "With more than 100 students, we used to juggle several spreadsheets to schedule make-up classes, track payments, calculate teacher hours and monitor attendance. Now it's all in one place. Brent took the time to understand how we actually work before building anything, and our staff were using the app almost immediately. It has cut our errors and saved us many hours of administrative time.",
      attribution: 'Ketevan Chogovadze, CEO, Rise Academy',
    },
  },
  tennis: {
    id: 'tennis',
    tag: 'Cardio Tennis · Instruction Business',
    title: 'A custom web app to run attendance, emails, and scheduling in one place',
    problem:
      'Coaches were marking attendance manually with no connection to the booking system. Absence and reminder emails had to be written and sent one by one. There was no record of makeup sessions, no way to lock finalized attendance, and no single place to see the full schedule.',
    solutionName: 'Yo! Attend, custom attendance + communications web app',
    solution:
      'A browser-based app (no download needed) that syncs confirmed bookings directly from the existing booking system, lets coaches tap to mark attendance, automates absence and reminder emails, tracks makeup sessions, and exports a full attendance backup with one click; accessible from any phone or computer, with all data saved in real time.',
    quote: {
      text: 'I was having trouble tracking attendance for my tennis business, and after our first consultation, Brent created a prototype app within 48 hours. He is highly attentive to your pain points and overall needs, and it was an absolute joy working with him.',
      attribution: (
        <>
          Yoofi Derby, Owner,{' '}
          <a href="https://www.yo-tennis.com/" target="_blank" rel="noopener noreferrer">Yo! Tennis</a>
        </>
      ),
    },
  },
  workshop: {
    id: 'workshop',
    tag: 'Small Business Education · Workshop',
    title: 'An AI for Small Business workshop built around what owners wanted to learn',
    problemLabel: 'The brief',
    problem:
      <>
        Central Wyoming College&apos;s{' '}
        <a href="https://www.cwc.edu/bootstrap-collaborative/" target="_blank" rel="noopener noreferrer"><strong>Bootstrap Collaborative</strong></a>{' '}
        wanted a practical introduction to AI for local business owners, grounded in their real day-to-day work.
      </>,
    solutionLabel: 'What we delivered',
    solutionName: (
      <a href="https://www.cwc.edu/event/ai-for-small-business-workshop/" target="_blank" rel="noopener noreferrer">AI for Small Business workshop</a>
    ),
    solution:
      'Before the session, we surveyed participants about their businesses, current use of AI, and biggest obstacles, then built the content around what they actually wanted to learn, from everyday time-saving tools to getting started on a limited budget. 25 people attended in person.',
  },
}

export function CaseCard({ c, maxResults, compact }: { c: CaseStudy; maxResults?: number; compact?: boolean }) {
  const results = c.results ? c.results.slice(0, maxResults ?? c.results.length) : []
  return (
    <div className={`case-card${compact ? ' case-card--compact' : ''}`} id={c.id}>
      <span className="case-tag">{c.tag}</span>
      <h3>{c.title}</h3>
      <div className="case-problem">
        <span className="case-problem-label">{c.problemLabel ?? 'The problem'}</span>
        <p>{c.problem}</p>
        {c.problemItems && (
          <ul className="case-list">
            {c.problemItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}
        {c.problemAfter && <p>{c.problemAfter}</p>}
      </div>
      {!compact && (
        <>
          <span className="case-solution-label">{c.solutionLabel ?? 'The solution we built'}</span>
          <p className="case-solution-name">{c.solutionName}</p>
          <p className="case-solution-body">{c.solution}</p>
          {c.solutionItems && (
            <ul className="case-list">
              {c.solutionItems.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}:</strong> {item.text}
                </li>
              ))}
            </ul>
          )}
        </>
      )}
      {results.length > 0 && (
        <div className="case-results">
          <span className="case-solution-label">The result</span>
          <ul>
            {results.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </div>
      )}
      {c.quote && (
        <blockquote className="case-quote">
          <p>&ldquo;{c.quote.text}&rdquo;</p>
          <cite>{c.quote.attribution}</cite>
        </blockquote>
      )}
      {compact && (
        <a href={`/work#${c.id}`} className="case-card-link">Read the full case →</a>
      )}
    </div>
  )
}

// ── Outdoor DTC client story (one client, four case cards) ─────────────────

export const outdoorStoryCases = ['marginReport', 'orderAudit', 'amazonSku', 'monthEnd']

const impact = [
  { value: '407 hours', label: 'of staff time saved each year' },
  { value: '$34,600', label: 'in staff time each year' },
  { value: '10', label: 'integrated automations now in use' },
]

export function ClientStoryHeader({ showIntro = true }: { showIntro?: boolean }) {
  return (
    <div className="story-header">
      <h2 className="section-heading">Outdoor DTC brand: from manual reports to automated operations</h2>
      <p className="story-client">
        About 20 employees · more than $10M revenue · sells online, on Amazon in the US and Canada,
        through international dealers and at more than 30 trade shows a year
      </p>
      {showIntro && (
        <p className="story-intro">
          The brand&apos;s small team was spending hours every week pulling exports from Shopify, Fishbowl, Amazon and
          ShippingEasy. They matched orders by hand and rebuilt the same spreadsheets month after month. Over four
          months, we built ten integrated automations that connect those systems and deliver finished reports and alerts, so the team has more time to act on the numbers. Since the work began, the brand has also added a new position to its team.
        </p>
      )}
      <div className="impact-grid">
        {impact.map((i) => (
          <div className="impact-tile" key={i.value}>
            <span className="impact-value">{i.value}</span>
            <span className="impact-label">{i.label}</span>
          </div>
        ))}
      </div>
      {showIntro && (
        <p className="story-extra">
          Plus visibility the team never had before: margins by customer segment, product line and category, margin
          by SKU on Amazon, and monthly on-time shipping rates.
        </p>
      )}
    </div>
  )
}
