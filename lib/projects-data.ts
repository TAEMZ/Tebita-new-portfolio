export interface ProjectRecord {
  slug: string;
  title: string;
  client: string;
  tech: string;
  outcome: string;
  image: string;
  timeline: string;
  summary: string;
  challenge: string;
  solution: string;
  deliverables: string[];
  metrics?: Array<{ label: string; value: string }>;
}

export function slugifyProject(title: string): string {
  return (
    (title || 'project')
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'project'
  );
}

export function getProjectStack(tech: string): string[] {
  return (tech || '')
    .split(/[•,|·]+/)
    .map((s) => s.trim())
    .filter(Boolean);
}

export const FALLBACK_PROJECTS: ProjectRecord[] = [
  {
    slug: 'vascom-engineering',
    title: 'Vascom Engineering',
    client: 'Power, ICT & Electromechanical',
    tech: 'Next.js · React · TypeScript · Tailwind CSS · Motion',
    outcome: 'Live custom CMS portfolio with zero redeploys',
    image:
      'https://images.pexels.com/photos/257736/pexels-photo-257736.jpeg?auto=compress&cs=tinysrgb&w=1400',
    timeline: 'Custom Web Platform',
    summary:
      'Marketing and portfolio site for an Ethiopian power, ICT, and electromechanical engineering firm. Built on a custom CMS that lets edits go live without redeploys.',
    challenge:
      'Engineering teams needed a modern public presence to present large power and ICT installations with rich media, while publishing project updates independently without waiting on developer redeploys.',
    solution:
      'Engineered a Next.js and TypeScript platform backed by a custom live CMS, an automated image/video optimization pipeline producing transcoded looping MP4s, category-filtered galleries, full-screen lightboxes, and responsive dark/light theming deployed on cPanel with CloudLinux Node.js runtime.',
    deliverables: [
      'Custom CMS enabling instant live content updates without redeploys',
      'Category-filtered project gallery with full-screen media lightbox',
      'Automated image optimization and transcoded looping MP4 video pipeline',
      'Responsive light/dark theming with refined interface motion',
      'Self-hosted deployment on cPanel with CloudLinux Node.js runtime',
    ],
    metrics: [
      { label: 'Updates', value: 'No Redeploy' },
      { label: 'Media', value: 'Auto MP4' },
      { label: 'Hosting', value: 'CloudLinux' },
    ],
  },
  {
    slug: 'tenderflow',
    title: 'TenderFlow',
    client: 'Procurement SaaS',
    tech: 'Next.js · NestJS · PostgreSQL · pgvector · BullMQ · Redis · Docker',
    outcome: 'End-to-end automated bid pipeline with RAG scoring',
    image:
      'https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=1400',
    timeline: 'Full-Stack SaaS',
    summary:
      'Full-stack SaaS automating the public-procurement bid pipeline for engineering firms, from scraping government tender portals to AI-assisted proposal drafting.',
    challenge:
      'Engineering firms tracked bids manually across fragmented portals like 2Merkato and eGP, risking missed deadlines, expired bid bonds, and inconsistent qualification screening.',
    solution:
      'Built a containerized Next.js and NestJS platform with BullMQ and Redis background workers scraping 2Merkato and eGP automatically, pgvector and OpenAI RAG scoring tenders against the company profile, JWT auth with TOTP MFA and RBAC, plus multi-channel alerts across Postmark, WhatsApp, and SMS.',
    deliverables: [
      'Automated scraping pipelines for 2Merkato and eGP tender portals',
      'OpenAI RAG + pgvector scoring matched to the company capability profile',
      'Assignment tracking, deadlines, bid bond records, and AI proposal drafting',
      'JWT authentication with TOTP MFA and role-based access control',
      'Multi-channel notifications via Postmark email, WhatsApp, and SMS',
    ],
    metrics: [
      { label: 'Portals', value: '2Merkato & eGP' },
      { label: 'Security', value: 'TOTP MFA' },
      { label: 'AI Scoring', value: 'OpenAI RAG' },
    ],
  },
  {
    slug: 'medrek-intake-desk',
    title: 'Medrek Intake Desk',
    client: 'Legal Operations CRM',
    tech: 'Next.js · PostgreSQL · Prisma · n8n · Docker',
    outcome: 'Multilingual legal intake CRM replacing Airtable',
    image:
      'https://images.pexels.com/photos/5668473/pexels-photo-5668473.jpeg?auto=compress&cs=tinysrgb&w=1400',
    timeline: 'Self-Hosted CRM',
    summary:
      'Legal intake and case-management CRM for a personal-injury law firm, replacing an Airtable workflow with a self-hosted DigitalOcean stack.',
    challenge:
      'The firm outgrew Airtable while handling multilingual accident intakes across diverse communities, slowing call-backs, attorney handoffs, and follow-up escalations.',
    solution:
      'Delivered a containerized Next.js, PostgreSQL, and Prisma CRM paired with n8n automation for lead routing and overdue escalations, featuring a four-language intake form, callback queue, AI-generated case summaries, automated attorney handoff packets, and push notifications.',
    deliverables: [
      'Multilingual intake form supporting English, Amharic, Afaan Oromo, and Tigrinya',
      'Structured callback queue and case-management workspace replacing Airtable',
      'AI-generated case summaries and auto-built attorney handoff packets',
      'n8n automation workflows for lead routing and overdue escalations',
      'Push notifications self-hosted via Docker on DigitalOcean',
    ],
    metrics: [
      { label: 'Languages', value: '4 Native' },
      { label: 'Automation', value: 'n8n Routing' },
      { label: 'Hosting', value: 'DigitalOcean' },
    ],
  },
  {
    slug: 'tabflows',
    title: 'Tabflows ERP',
    client: 'DPC Healthcare Operations',
    tech: 'Claude · Supabase · HubSpot · Intercom · Linear · GitHub · Langfuse',
    outcome: 'Role-gated AI ERP with 7-agent task orchestration',
    image:
      'https://images.pexels.com/photos/7579831/pexels-photo-7579831.jpeg?auto=compress&cs=tinysrgb&w=1400',
    timeline: 'AI Operations ERP',
    summary:
      'Internal ERP for Tabflows, a HIPAA-compliant Direct Primary Care (DPC) clinic operations platform (tabflows.com), unifying Claude API tool execution across emails, Intercom, tl;dv, Supabase, HubSpot, Linear, and GitHub alongside a 7-agent team workspace.',
    challenge:
      'Operating a fast-moving DPC software platform meant juggling customer threads, meeting recordings, CRM updates, engineering issues, and databases across separate tools while enforcing strict per-member permissions.',
    solution:
      'Integrated the Claude API with custom Claude Skills and MCP servers connected to embedded emails, Intercom, tl;dv, Supabase, HubSpot (read/write/send), Linear, and GitHub. Strict role-based access control gates every source including tl;dv so members cannot view restricted data or even invoke unauthorized tools. Langfuse monitors traces and guardrails, while a 7-agent team (leader, reviewer, coder, and specialists) collaborates end-to-end when any task is assigned to one agent.',
    deliverables: [
      'Claude API integration powered by custom Claude Skills and MCP servers',
      'Live read, write, and send tool execution across embedded emails, Intercom, tl;dv, Supabase, HubSpot, Linear, and GitHub',
      'Strict RBAC covering all data and tool calls including tl;dv (unauthorized members cannot read or invoke restricted tools)',
      'Langfuse observability, prompt/trace monitoring, and execution guardrails',
      '7-agent autonomous team section (leader, reviewer, coder, and specialists) orchestrating assigned tasks end-to-end',
    ],
    metrics: [
      { label: 'Agent Team', value: '7 Agents' },
      { label: 'Guardrails', value: 'Langfuse' },
      { label: 'Access Control', value: 'Tool-Level RBAC' },
    ],
  },
];

export function normalizeProject(raw: any): ProjectRecord {
  const title = raw?.title || 'Untitled Project';
  const client = raw?.client || '';
  const tech = raw?.tech || '';
  const stack = getProjectStack(tech);

  return {
    slug: raw?.slug || slugifyProject(title),
    title,
    client,
    tech,
    outcome: raw?.outcome || 'Delivered end-to-end production automation',
    image:
      raw?.image?.url ||
      (typeof raw?.image === 'string' ? raw.image : '/assets/image.png'),
    timeline: raw?.timeline || 'Custom Build',
    summary:
      raw?.summary ||
      raw?.description ||
      `Custom ${client ? `${client.toLowerCase()} ` : ''}system engineered for ${title}, integrating cleanly with existing tools and teams.`,
    challenge:
      raw?.challenge ||
      'Manual handoffs across disconnected platforms slowed daily execution, increased error risk, and limited visibility for decision makers.',
    solution:
      raw?.solution ||
      `Designed and shipped an automated architecture using ${stack.length > 0 ? stack.join(', ') : 'modern cloud workflows'} with monitoring, retry safety, and clean operator controls.`,
    deliverables:
      Array.isArray(raw?.deliverables) && raw.deliverables.length > 0
        ? raw.deliverables
            .map((d: any) => (typeof d === 'string' ? d : d?.item || d?.label || ''))
            .filter(Boolean)
        : [
            'End-to-end discovery and system architecture',
            'Production workflow and API integrations',
            'Operator-friendly interface and audit logging',
            'Deployment, testing, and team handoff documentation',
          ],
    metrics: Array.isArray(raw?.metrics) ? raw.metrics : undefined,
  };
}
