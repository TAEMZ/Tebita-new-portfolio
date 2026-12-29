export interface IndustryBenefit {
  label: string;
  detail: string;
}

export interface IndustrySolution {
  title: string;
  description: string;
  icon: string;
  benefits: IndustryBenefit[];
}

export interface IndustryEntry {
  title: string;
  slug: string;
  description: string;
  hero: string;
  solutions: IndustrySolution[];
}

export const industries = {
  'retail-ecommerce': {
    title: 'Retail & eCommerce',
    slug: 'retail-ecommerce',
    description: 'Keep catalogs, stock counts, orders, and customer updates in sync across every sales channel.',
    hero: 'Stop juggling spreadsheets between your online store, warehouse, and courier. We connect inventory, fulfillment, and social channels so orders move cleanly from checkout to doorstep.',
    solutions: [
      {
        title: 'Multi-Channel Inventory Sync',
        description: 'Update stock levels automatically across Shopify, WooCommerce, POS terminals, and warehouse counts the moment an item sells or arrives.',
        icon: '📦',
        benefits: [
          { label: 'Live stock updates', detail: 'Webhooks adjust quantities across every storefront right after each sale or return.' },
          { label: 'Low-stock alerts', detail: 'Automated Telegram or email alerts ping buyers before best-sellers run out.' },
          { label: 'Supplier reorder drafts', detail: 'Generate purchase orders automatically when SKU levels drop below reorder points.' },
        ],
      },
      {
        title: 'Order Fulfillment & Tracking',
        description: 'Move paid orders straight to packing lists, courier labels, and customer tracking messages without copying addresses by hand.',
        icon: '🚚',
        benefits: [
          { label: 'Automatic dispatch notes', detail: 'Confirmed orders appear directly in the warehouse queue with SKU and packing details.' },
          { label: 'Live tracking links', detail: 'Customers receive SMS, WhatsApp, or email updates when orders ship and arrive.' },
          { label: 'Exception routing', detail: 'Delayed or failed deliveries open a support ticket with order history already attached.' },
        ],
      },
      {
        title: 'Social & Content Automation',
        description: 'Schedule product launches, cross-post promos, and route customer DMs and comments straight to your sales or support team.',
        icon: '👥',
        benefits: [
          { label: 'Scheduled cross-posting', detail: 'Publish product photos and videos across channels from one shared content calendar.' },
          { label: 'Comment and DM triage', detail: 'Flag pricing questions and stock inquiries automatically so staff answer hot leads first.' },
          { label: 'Catalog-linked campaigns', detail: 'Pause ads or promo posts automatically whenever a featured item sells out.' },
        ],
      },
      {
        title: 'Storefronts & Mobile Apps',
        description: 'Custom web storefronts and Flutter or Kotlin mobile shopping apps built for fast browsing, local payments, and repeat orders.',
        icon: '🤖',
        benefits: [
          { label: 'Mobile-first checkout', detail: 'Short, thumb-friendly checkout flows tailored for regional cards and mobile wallets.' },
          { label: 'Order history & reorders', detail: 'Returning shoppers check past receipts and repeat favorite baskets in two taps.' },
          { label: 'Push order alerts', detail: 'Native app notifications keep buyers informed on promos, restocks, and delivery times.' },
        ],
      },
    ],
  },
  fintech: {
    title: 'Fintech',
    slug: 'fintech',
    description: 'Reconciliation pipelines, secure auth, compliance workflows, and real-time reporting for payment teams.',
    hero: 'Financial software leaves zero room for silent failures. We build ledger reconciliation workers, role-gated portals, and audit-ready reporting that hold up under real transaction volume.',
    solutions: [
      {
        title: 'Settlement Reconciliation',
        description: 'Match processor payouts, bank feeds, and internal ledger records automatically instead of spending mornings merging CSV exports.',
        icon: '💳',
        benefits: [
          { label: 'Automated payout matching', detail: 'Background workers reconcile gateway webhooks against ledger rows on a set schedule.' },
          { label: 'Exception review queues', detail: 'Mismatched amounts or missing fees surface cleanly for analysts to resolve once.' },
          { label: 'Full audit trail', detail: 'Every automated match and manual override keeps a timestamped user record.' },
        ],
      },
      {
        title: 'Onboarding & KYC Workflows',
        description: 'Guide new merchants or account holders through document upload, verification checks, and reviewer sign-off inside one portal.',
        icon: '🔐',
        benefits: [
          { label: 'Document extraction', detail: 'Read submitted IDs and registration PDFs into structured fields for faster review.' },
          { label: 'MFA & role permissions', detail: 'Enforce JWT sessions, TOTP MFA, and strict role access on sensitive applicant records.' },
          { label: 'Status notifications', detail: 'Applicants receive clear updates when documents pass or need resubmission.' },
        ],
      },
      {
        title: 'Reporting & Treasury Dashboards',
        description: 'Pull live balances, fee breakdowns, and daily volume straight from PostgreSQL, banks, and payment APIs into clear finance views.',
        icon: '📊',
        benefits: [
          { label: 'Daily close summaries', detail: 'Scheduled morning digests send net volume, refunds, and pending settlements to leads.' },
          { label: 'Exportable statements', detail: 'Generate clean CSV or PDF reports grouped by merchant, currency, or channel.' },
          { label: 'Read-only viewer roles', detail: 'Give auditors and executives live access without risking changes to live records.' },
        ],
      },
      {
        title: 'Risk Alerts & Transaction Monitoring',
        description: 'Flag unusual volume spikes, duplicate transfers, or frequency anomalies early with instant escalation to operations.',
        icon: '🛡️',
        benefits: [
          { label: 'Rule-based flagging', detail: 'Catch duplicate references, threshold breaches, and odd-hour payouts immediately.' },
          { label: 'Instant escalation bots', detail: 'Send critical alerts to Slack, Telegram, or SMS the second an anomaly triggers.' },
          { label: 'Case resolution logs', detail: 'Track every flagged event from open review through final clear or hold decision.' },
        ],
      },
    ],
  },
  'transportation-logistics': {
    title: 'Transportation & Logistics',
    slug: 'transportation-logistics',
    description: 'Dispatch boards, live shipment updates, driver apps, and warehouse workflows built for daily operations.',
    hero: 'When cargo moves across cities, late status updates create costly phone tag. We connect dispatch teams, drivers, and customers through clear workflows and reliable tracking.',
    solutions: [
      {
        title: 'Fleet & Maintenance Tracking',
        description: 'Log vehicle mileage, fuel receipts, inspections, and service schedules in one operational database instead of paper clipboards.',
        icon: '🚛',
        benefits: [
          { label: 'Service due reminders', detail: 'Trigger maintenance alerts automatically based on mileage logs or inspection dates.' },
          { label: 'Fuel & expense tracking', detail: 'Spot abnormal fuel consumption per vehicle or route from structured driver logs.' },
          { label: 'Document expiry alerts', detail: 'Notify fleet managers ahead of insurance, permit, or license renewal deadlines.' },
        ],
      },
      {
        title: 'Dispatch & Driver Mobile Apps',
        description: 'Android and cross-platform Flutter or Kotlin apps giving drivers job assignments, route notes, and proof-of-delivery capture offline.',
        icon: '🗺️',
        benefits: [
          { label: 'Digital proof of delivery', detail: 'Capture recipient signatures, photos, and timestamps even in low-signal areas.' },
          { label: 'Job acceptance flow', detail: 'Dispatchers assign loads and see driver confirmation immediately on the board.' },
          { label: 'Offline sync queue', detail: 'Field updates save locally and sync automatically once connectivity returns.' },
        ],
      },
      {
        title: 'Shipment Status & Alerts',
        description: 'Keep shippers and consignees updated at pickup, transit checkpoints, customs holds, and final delivery automatically.',
        icon: '📍',
        benefits: [
          { label: 'Milestone notifications', detail: 'Send automated WhatsApp, SMS, or email updates as shipments change status.' },
          { label: 'Self-service tracking links', detail: 'Cut repetitive "where is my order" calls with clean live status pages.' },
          { label: 'Delay escalations', detail: 'Highlight stalled legs automatically so coordinators step in before clients complain.' },
        ],
      },
      {
        title: 'Warehouse Receiving & Handoffs',
        description: 'Connect incoming manifests, shelf locations, and outbound loads so warehouse clerks and dispatchers read from the same numbers.',
        icon: '🏭',
        benefits: [
          { label: 'Barcode-ready intake', detail: 'Check incoming cartons against purchase orders quickly on phone or tablet.' },
          { label: 'Shortage reporting', detail: 'Log damaged or missing units on arrival and notify vendors immediately.' },
          { label: 'Daily manifest exports', detail: 'Generate clean loading sheets and handoff packets ready for each departure.' },
        ],
      },
    ],
  },
  enterprises: {
    title: 'Enterprises',
    slug: 'enterprises',
    description: 'Internal portals, procurement tracking, cross-team automations, and role-gated AI tooling for complex organizations.',
    hero: 'Large teams lose hours moving data between departments and legacy tools. We build durable internal apps, background queues, and permission-aware automations that fit your governance rules.',
    solutions: [
      {
        title: 'Procurement & Bid Tracking',
        description: 'Centralize tender monitoring, internal assignments, approval deadlines, and document prep inside one structured operations system.',
        icon: '🏢',
        benefits: [
          { label: 'Portal monitoring', detail: 'Track new procurement notices automatically and filter out irrelevant bids early.' },
          { label: 'Deadline & bond alerts', detail: 'Remind owners before submission cutoffs, site visits, and bid-bond expiries.' },
          { label: 'Structured review checklists', detail: 'Keep technical, finance, and legal sign-offs traceable before anything submits.' },
        ],
      },
      {
        title: 'Role-Gated AI & MCP Tooling',
        description: 'Connect Claude, OpenAI, or Gemini safely to approved internal tools using MCP servers and strict per-role permissions.',
        icon: '⚙️',
        benefits: [
          { label: 'Tool-level permissions', detail: 'Restrict both what data a user can read and which tools an assistant can call.' },
          { label: 'Execution monitoring', detail: 'Trace prompts, tool calls, latency, and guardrails with Langfuse observability.' },
          { label: 'Grounded internal answers', detail: 'Pull replies from vetted internal databases and docs instead of guessing.' },
        ],
      },
      {
        title: 'Cross-Department Workflows',
        description: 'Replace endless email approval chains between HR, Finance, Sales, and IT with clear queues, SLAs, and automated handoffs.',
        icon: '📈',
        benefits: [
          { label: 'Approval routing', detail: 'Route requests to the right manager based on department, budget, or priority.' },
          { label: 'Overdue escalations', detail: 'Nudge pending owners automatically and escalate stalled items before SLAs slip.' },
          { label: 'Audit-ready history', detail: 'Record every request, attachment, comment, and approval inside PostgreSQL.' },
        ],
      },
      {
        title: 'Executive Reporting Portals',
        description: 'Bring live KPIs from CRMs, databases, and operational tools into clean role-based dashboards with zero manual slide assembly.',
        icon: '🧠',
        benefits: [
          { label: 'Unified data layer', detail: 'Schedule clean ETL syncs from internal APIs into one reliable reporting schema.' },
          { label: 'Scheduled digests', detail: 'Email concise weekly summaries to department heads every Monday morning.' },
          { label: 'Self-hosted options', detail: 'Deploy inside your own Docker, cloud VPC, or on-premise Linux infrastructure.' },
        ],
      },
    ],
  },
  edtech: {
    title: 'EdTech',
    slug: 'edtech',
    description: 'Enrollment workflows, student portals, mobile learning apps, and automated grading support for educators.',
    hero: 'Teachers and program teams should spend time with students, not chasing registration sheets and payment screenshots. We automate enrollment, communication, and progress tracking cleanly.',
    solutions: [
      {
        title: 'Enrollment & Fee Workflows',
        description: 'Collect applications, verify payments, assign cohorts, and send welcome instructions automatically the moment a student registers.',
        icon: '🎓',
        benefits: [
          { label: 'Online registration forms', detail: 'Validate prerequisites, documents, and cohort capacity during submission.' },
          { label: 'Automated payment checks', detail: 'Confirm receipts and flip student status to enrolled with zero manual entry.' },
          { label: 'Onboarding sequences', detail: 'Send schedules, LMS invites, and group links immediately after approval.' },
        ],
      },
      {
        title: 'Student & Parent Portals',
        description: 'Give learners and guardians clean web or mobile access to schedules, attendance, grades, and tuition reminders.',
        icon: '📚',
        benefits: [
          { label: 'Mobile companion apps', detail: 'Flutter and Kotlin apps keep schedules, assignments, and alerts in every pocket.' },
          { label: 'Attendance tracking', detail: 'Teachers mark sessions fast and trigger absence notices when needed.' },
          { label: 'Certificate generation', detail: 'Issue downloadable completion PDFs automatically once requirements are met.' },
        ],
      },
      {
        title: 'AI Study & Q&A Assistants',
        description: 'Add course-grounded tutoring assistants trained strictly on your own syllabus, readings, and past examples.',
        icon: '🤖',
        benefits: [
          { label: 'Syllabus-grounded answers', detail: 'Use vector search so students get explanations sourced from your actual materials.' },
          { label: 'Quiz & rubric drafting', detail: 'Help instructors generate practice questions and review open-ended drafts faster.' },
          { label: 'Safe guardrails', detail: 'Guide students step by step with clear topic boundaries instead of handing out keys.' },
        ],
      },
      {
        title: 'Cohort Progress Reporting',
        description: 'Highlight inactive students, overdue assignments, and drop-off points early so advisors can reach out in time.',
        icon: '📊',
        benefits: [
          { label: 'At-risk flags', detail: 'Surface learners who miss consecutive classes or skip key milestones.' },
          { label: 'Automated advisor nudges', detail: 'Schedule check-in reminders via email, SMS, or Telegram for student coordinators.' },
          { label: 'Term summaries', detail: 'Export completion rates and feedback metrics for instructors and leadership.' },
        ],
      },
    ],
  },
  healthcare: {
    title: 'Healthcare',
    slug: 'healthcare',
    description: 'Clinic operations overlays, patient intake, scheduling reminders, and permission-safe AI workflows.',
    hero: 'Care teams already rely on EHRs, messaging apps, and billing software. We connect the gaps between those tools so staff stop copying notes between tabs and patients get faster follow-ups.',
    solutions: [
      {
        title: 'Clinic Operations Overlay',
        description: 'Tie together existing EHR records, patient messaging, and membership billing into one unified task list with clear ownership.',
        icon: '🏥',
        benefits: [
          { label: 'Unified task queues', detail: 'Attach lab follow-ups, refills, and callbacks directly to the right owner and due date.' },
          { label: 'Less tab switching', detail: 'Pull relevant context from connected tools without forcing a full EHR migration.' },
          { label: 'Clear shift handoffs', detail: 'Leave structured status notes so oncoming nurses and front-desk staff stay aligned.' },
        ],
      },
      {
        title: 'Digital Intake & Scheduling',
        description: 'Collect multilingual intake forms, consent documents, and appointment requests online with automated confirmation reminders.',
        icon: '📅',
        benefits: [
          { label: 'Pre-visit intake packets', detail: 'Turn submitted forms into clean summaries ready before the patient walks in.' },
          { label: 'Reminder workflows', detail: 'Send timely SMS or email reminders that cut missed appointments and rescheduling lag.' },
          { label: 'Multilingual forms', detail: 'Support patients clearly in their preferred language from the first click.' },
        ],
      },
      {
        title: 'Inbox Triage & Reply Drafting',
        description: 'Sort incoming messages, faxes, and routine requests with AI-assisted drafting that keeps clinical staff in final control.',
        icon: '💻',
        benefits: [
          { label: 'Priority sorting', detail: 'Separate urgent symptom messages from routine refill or billing questions right away.' },
          { label: 'Human-reviewed drafts', detail: 'Prepare clear replies in your clinic voice for staff to check and approve before sending.' },
          { label: 'Structured attachments', detail: 'Extract key dates and values from incoming referral or lab PDFs into tidy records.' },
        ],
      },
      {
        title: 'Permission-Safe AI Infrastructure',
        description: 'Run AI assistants behind role-based permissions, encrypted storage, and full trace monitoring for sensitive healthcare operations.',
        icon: '🔬',
        benefits: [
          { label: 'Strict RBAC enforcement', detail: 'Ensure staff and agents only read data and call tools allowed by their assigned role.' },
          { label: 'Trace observability', detail: 'Log prompt inputs, tool executions, and guardrails for accountability and debugging.' },
          { label: 'Encrypted data handling', detail: 'Protect records in transit and at rest with scoped database access and audit logs.' },
        ],
      },
    ],
  },
  automotive: {
    title: 'Automotive',
    slug: 'automotive',
    description: 'Dealership CRMs, service bay booking, parts stock sync, and fleet upkeep tools built for auto teams.',
    hero: 'Showrooms and service bays juggle inquiries, parts orders, and recurring maintenance every day. We wire up the software behind the counter so leads never go cold and bays stay booked.',
    solutions: [
      {
        title: 'Showroom Lead & CRM Workflows',
        description: 'Capture website, phone, and social inquiries into one pipeline with fast salesperson assignment and automated follow-up reminders.',
        icon: '🚗',
        benefits: [
          { label: 'Instant lead routing', detail: 'Send new vehicle inquiries straight to the right sales rep based on model or branch.' },
          { label: 'Test-drive scheduling', detail: 'Let buyers book available slots online and receive automatic confirmation messages.' },
          { label: 'Social inquiry capture', detail: 'Pull comments and DMs from social channels straight into the dealership CRM.' },
        ],
      },
      {
        title: 'Service Bay Booking & Reminders',
        description: 'Let drivers schedule oil changes, diagnostics, and repairs online while keeping mechanics and parts desks synced.',
        icon: '🔧',
        benefits: [
          { label: 'Live bay calendars', detail: 'Prevent overbooking by matching repair duration against real technician availability.' },
          { label: 'Service interval nudges', detail: 'Remind past customers when periodic maintenance or inspection dates come due.' },
          { label: 'Repair status updates', detail: 'Text customers automatically when estimates are ready or vehicles clear checkout.' },
        ],
      },
      {
        title: 'Parts Inventory & Supplier Orders',
        description: 'Track fast-moving parts across workshops and automatically prepare restock requests before repairs stall on backorders.',
        icon: '⚙️',
        benefits: [
          { label: 'Cross-branch stock lookup', detail: 'Check whether a part sits at another location before ordering externally.' },
          { label: 'Low-quantity triggers', detail: 'Notify procurement automatically when filters, pads, or fluids dip below par.' },
          { label: 'Supplier quote logs', detail: 'Store vendor lead times and unit pricing cleanly inside one searchable table.' },
        ],
      },
      {
        title: 'Inspection & Fleet Portals',
        description: 'Digitize multi-point inspection checklists with photo uploads on mobile devices so corporate fleet clients approve work fast.',
        icon: '🚙',
        benefits: [
          { label: 'Photo-backed reports', detail: 'Technicians attach clear fault photos directly from a mobile checklist app.' },
          { label: 'One-tap approval links', detail: 'Send itemized repair quotes clients can review and approve right from their phone.' },
          { label: 'Vehicle service history', detail: 'Keep every mileage entry, part swap, and invoice tied permanently to each VIN.' },
        ],
      },
    ],
  },
  startups: {
    title: 'Startups',
    slug: 'startups',
    description: 'Production MVPs, mobile apps, growth automations, and AI features shipped fast with clean architecture.',
    hero: 'Early teams need working software in front of real users quickly, without building throwaway spaghetti. We ship full-stack web apps, mobile builds, and lean automations built to grow with you.',
    solutions: [
      {
        title: 'Web & Mobile MVP Engineering',
        description: 'Launch clean Next.js web apps and Flutter or Kotlin mobile products with real auth, payments, and database structure from day one.',
        icon: '🚀',
        benefits: [
          { label: 'Focused first release', detail: 'Scope the core user loop tightly so you ship in weeks instead of quarters.' },
          { label: 'Maintainable codebase', detail: 'TypeScript, PostgreSQL, and clean APIs that your future hires can pick up easily.' },
          { label: 'Ready to deploy', detail: 'Containerized setups on Vercel, DigitalOcean, or cloud hosts with proper env hygiene.' },
        ],
      },
      {
        title: 'Lean Operations & Bots',
        description: 'Automate waitlists, onboarding emails, support triage, and internal Telegram or Slack alerts while the team stays small.',
        icon: '⚡',
        benefits: [
          { label: 'Automated onboarding', detail: 'Welcome signups, provision workspace defaults, and log accounts in your CRM instantly.' },
          { label: 'Founder alert bots', detail: 'Get concise pings for new paying customers, failed jobs, or urgent user bugs.' },
          { label: 'Zero busywork handoffs', detail: 'Connect billing, analytics, and support tools through reliable n8n or Make.com flows.' },
        ],
      },
      {
        title: 'AI Features & MCP Integrations',
        description: 'Embed Claude, OpenAI, Gemini, or Groq capabilities into your product with structured outputs, evaluation, and cost controls.',
        icon: '🤖',
        benefits: [
          { label: 'Custom tool execution', detail: 'Expose typed MCP actions so assistants take real verified steps inside your app.' },
          { label: 'Fast low-latency models', detail: 'Match each feature to the right model speed and cost tier instead of overpaying.' },
          { label: 'Usage tracing', detail: 'Track token spend, errors, and prompt versions from day one with Langfuse.' },
        ],
      },
      {
        title: 'Social & Outbound Automation',
        description: 'Keep product updates, research scraping, and lead enrichment running in the background while founders focus on customers.',
        icon: '📈',
        benefits: [
          { label: 'Targeted web scraping', detail: 'Gather clean structured directories and market signals via Apify actors.' },
          { label: 'Scheduled social publishing', detail: 'Queue changelogs and product clips consistently across channels without manual logins.' },
          { label: 'Lead enrichment flows', detail: 'Clean, qualify, and route inbound signups straight to your CRM pipeline.' },
        ],
      },
    ],
  },
  'travel-hospitality': {
    title: 'Travel & Hospitality',
    slug: 'travel-hospitality',
    description: 'Direct booking portals, guest messaging, channel sync, and staff task workflows for hotels and tour operators.',
    hero: 'Hospitality teams live on fast replies and accurate availability. We connect booking channels, guest messaging, and housekeeping operations so staff stay focused on guests in front of them.',
    solutions: [
      {
        title: 'Direct Booking & Channel Sync',
        description: 'Build fast direct booking websites synced with OTA calendars so room availability and rates stay accurate everywhere.',
        icon: '🏨',
        benefits: [
          { label: 'Prevent double bookings', detail: 'Sync reservations immediately across your website, front desk, and listing channels.' },
          { label: 'Direct payment checkout', detail: 'Accept deposits and full stays online with instant booking confirmations.' },
          { label: 'Rich media showcases', detail: 'Highlight rooms and tours with fast auto-optimized galleries and looping video.' },
        ],
      },
      {
        title: 'Guest Messaging Automation',
        description: 'Deliver timely pre-arrival directions, check-in details, local tips, and checkout follow-ups via WhatsApp, SMS, or email.',
        icon: '💬',
        benefits: [
          { label: 'Pre-arrival prep', detail: 'Send directions, ID instructions, and airport pickup options before guests land.' },
          { label: 'Multilingual replies', detail: 'Greet international guests clearly in their own language with staff escalation backup.' },
          { label: 'Post-stay review requests', detail: 'Ask happy guests for reviews automatically right after smooth checkout.' },
        ],
      },
      {
        title: 'Tour & Itinerary Builders',
        description: 'Generate clean custom trip packets, vendor confirmations, and daily driver schedules straight from confirmed bookings.',
        icon: '💰',
        benefits: [
          { label: 'Auto-built itineraries', detail: 'Turn selected dates and excursions into crisp shareable PDFs or web links.' },
          { label: 'Vendor notifications', detail: 'Alert guides, drivers, and partner lodges automatically when headcounts change.' },
          { label: 'Seasonal package updates', detail: 'Edit pricing and itineraries in a live CMS without waiting on a developer.' },
        ],
      },
      {
        title: 'Housekeeping & Maintenance Ops',
        description: 'Turn checkouts and guest reports into prioritized room-turnover checklists and repair tickets on staff phones.',
        icon: '🧹',
        benefits: [
          { label: 'Checkout task triggers', detail: 'Mark rooms ready for cleaning the instant front desk closes out a stay.' },
          { label: 'Issue photo logging', detail: 'Housekeepers snap maintenance photos so engineering brings the right fix first try.' },
          { label: 'Manager shift board', detail: 'See ready, dirty, and out-of-order rooms clearly at a glance during peak check-in.' },
        ],
      },
    ],
  },
  'real-estate': {
    title: 'Real Estate',
    slug: 'real-estate',
    description: 'Listing portals, lead capture, viewing reminders, and tenant management systems for agencies and developers.',
    hero: 'Property buyers and tenants expect quick answers and clean listings. We build custom property sites, CRM pipelines, and maintenance workflows that keep deals and leases moving cleanly.',
    solutions: [
      {
        title: 'Custom Property Portals',
        description: 'Publish searchable sale and rental listings with neighborhood filters, map views, optimized photos, and instant inquiry forms.',
        icon: '🏠',
        benefits: [
          { label: 'Live CMS editing', detail: 'Agents add properties, update prices, and mark units sold with zero redeploys.' },
          { label: 'Fast photo & video media', detail: 'Automatically compress high-res walkthrough photos and looping clips for mobile speed.' },
          { label: 'Filter by budget & area', detail: 'Let serious buyers narrow down bedrooms, neighborhood, and availability in seconds.' },
        ],
      },
      {
        title: 'Inquiry Capture & Lead Routing',
        description: 'Funnel website forms, phone leads, and social DMs into one CRM queue assigned automatically to the right agent.',
        icon: '📋',
        benefits: [
          { label: 'Fast first response', detail: 'Notify the assigned agent immediately on Telegram, WhatsApp, or email.' },
          { label: 'Follow-up schedules', detail: 'Keep warm buyers engaged with automatic showing reminders and listing alerts.' },
          { label: 'Source tracking', detail: 'See which listing channels and campaigns actually produce signed viewings.' },
        ],
      },
      {
        title: 'Viewing & Offer Coordination',
        description: 'Coordinate tour calendars, buyer notes, document checklists, and broker handoffs without losing threads across chat apps.',
        icon: '📧',
        benefits: [
          { label: 'Calendar confirmation', detail: 'Send clear map pins, contact details, and reminders before every property tour.' },
          { label: 'Document collection', detail: 'Track reservation forms, IDs, and deposit proofs cleanly per buyer deal.' },
          { label: 'Overdue nudges', detail: 'Flag deals waiting on counter-signatures or bank letters before momentum stalls.' },
        ],
      },
      {
        title: 'Tenant & Maintenance Desk',
        description: 'Streamline rent reminders, lease renewals, and repair tickets inside one straightforward portal for managers and residents.',
        icon: '🔑',
        benefits: [
          { label: 'Rent due reminders', detail: 'Send polite payment notices and log receipts automatically each billing cycle.' },
          { label: 'Repair request tracking', detail: 'Tenants submit photos and track technician updates without repeated calls.' },
          { label: 'Lease renewal alerts', detail: 'Flag expiring contracts 60 or 90 days out so occupancy stays predictable.' },
        ],
      },
    ],
  },
  'on-demand': {
    title: 'On Demand',
    slug: 'on-demand',
    description: 'Dispatch systems, rider/provider mobile apps, live tracking, and payout automation for marketplace platforms.',
    hero: 'On-demand marketplaces depend on tight timing between customer orders, available providers, and accurate payouts. We engineer the apps, queues, and bots that keep both sides synced.',
    solutions: [
      {
        title: 'Smart Dispatch & Matching',
        description: 'Assign incoming orders to the closest available provider automatically using real-time status, capacity, and zone rules.',
        icon: '📍',
        benefits: [
          { label: 'Zone-based assignment', detail: 'Match tasks cleanly by service area, availability flag, and active workload.' },
          { label: 'Timeout reassignment', detail: 'Roll unaccepted jobs to the next provider automatically before customers wait.' },
          { label: 'Dispatcher override UI', detail: 'Let ops coordinators reassign stuck orders manually in one click.' },
        ],
      },
      {
        title: 'Customer & Provider Mobile Apps',
        description: 'Dedicated Flutter or Kotlin apps for booking, order updates, in-app chat, and provider shift toggling.',
        icon: '💳',
        benefits: [
          { label: 'Live order states', detail: 'Move clearly from requested to accepted, en route, and completed.' },
          { label: 'Push alerts', detail: 'Notify providers instantly of new jobs and customers of arrival updates.' },
          { label: 'Lightweight Android builds', detail: 'Tuned for smooth performance on everyday phones and spotty connections.' },
        ],
      },
      {
        title: 'Payments & Partner Payouts',
        description: 'Automate order charges, platform commissions, promo codes, and weekly driver or vendor settlement logs.',
        icon: '🗺️',
        benefits: [
          { label: 'Automatic commission splits', detail: 'Calculate platform fee and provider share consistently on every completed order.' },
          { label: 'Settlement reconciliation', detail: 'Verify payouts against payment gateway logs with clear audit history.' },
          { label: 'Refund & dispute tracking', detail: 'Tie adjustments directly to order receipts so finance books stay accurate.' },
        ],
      },
      {
        title: 'Support Bots & Quality Loops',
        description: 'Collect ratings right after delivery, spot recurring delays early, and handle common status checks automatically.',
        icon: '⭐',
        benefits: [
          { label: 'Post-job feedback', detail: 'Send quick rating prompts while the experience is still fresh.' },
          { label: 'Instant status bots', detail: 'Answer routine ETA and receipt questions cleanly over chat or Telegram.' },
          { label: 'Partner scorecards', detail: 'Track acceptance rate, completion speed, and ratings per provider automatically.' },
        ],
      },
    ],
  },
  'government-public-sector': {
    title: 'Government & Public Sector',
    slug: 'government-public-sector',
    description: 'Accessible citizen portals, multilingual intake, document routing, and self-hosted workflow systems.',
    hero: 'Public institutions need software that works reliably for every citizen, respects strict data ownership, and keeps every approval traceable. We deliver accessible portals and self-hosted systems built to last.',
    solutions: [
      {
        title: 'Multilingual Citizen Portals',
        description: 'Replace crowded paper queues with clear online application and request forms available in local and international languages.',
        icon: '🏛️',
        benefits: [
          { label: 'Local language support', detail: 'Serve communities clearly across English, Amharic, Afaan Oromo, Tigrinya, and more.' },
          { label: 'Case reference tracking', detail: 'Give applicants a clear status link so staff answer fewer walk-in inquiries.' },
          { label: 'Accessible mobile layouts', detail: 'Keep forms simple, lightweight, and easy to submit on any smartphone.' },
        ],
      },
      {
        title: 'Document Routing & Approvals',
        description: 'Digitize permit applications, letters, and internal reviews with structured sign-off steps, timestamps, and archival storage.',
        icon: '📄',
        benefits: [
          { label: 'Step-by-step routing', detail: 'Move submissions cleanly from intake clerk through reviewer and final signatory.' },
          { label: 'Overdue reminders', detail: 'Flag stalled files automatically so public service deadlines stay on track.' },
          { label: 'Searchable archives', detail: 'Store signed PDFs and metadata cleanly in PostgreSQL with full retrieval history.' },
        ],
      },
      {
        title: 'Self-Hosted Data Systems',
        description: 'Deploy containerized applications on local infrastructure, private cloud, or dedicated servers with strict role-based security.',
        icon: '🔗',
        benefits: [
          { label: 'Full data ownership', detail: 'Keep records inside your chosen hosting environment using Docker and PostgreSQL.' },
          { label: 'Role-scoped access', detail: 'Enforce strict read/write permissions per department, branch, and officer role.' },
          { label: 'Reliable backups', detail: 'Schedule verified database snapshots and audit logs for long-term resilience.' },
        ],
      },
      {
        title: 'Public Notices & Alerts',
        description: 'Publish announcements, tender notices, and service alerts once and deliver them consistently across web, SMS, and messaging channels.',
        icon: '📢',
        benefits: [
          { label: 'Live CMS publishing', detail: 'Staff post notices, schedules, and PDFs immediately without technical intervention.' },
          { label: 'Multi-channel broadcasts', detail: 'Reach residents across SMS, Telegram, email, and web portals from one trigger.' },
          { label: 'Clear status logs', detail: 'Confirm which notices went out, when they posted, and who approved them.' },
        ],
      },
    ],
  },
} satisfies Record<string, IndustryEntry>;

export type IndustrySlug = keyof typeof industries;
