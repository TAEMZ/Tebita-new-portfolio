import { NextResponse } from 'next/server';
import { getPayload } from 'payload';
import config from '@/payload.config';
import { FALLBACK_PROJECTS, normalizeProject } from '@/lib/projects-data';
import { industries } from '@/lib/industries-data';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

const DEFAULT_SERVICES = [
  'Web & Mobile Development (React, Next.js, TypeScript, PostgreSQL, mobile apps): responsive web platforms, mobile applications, client/admin portals, dashboards, and cloud deployments.',
  'Automation Bots & Workflows (n8n, Zapier, Make, Webhooks, API Integration): custom bots, multi-step triggers, webhook routing, retries, audit logs, and SaaS connectors.',
  'AI & MCP Integrations (OpenAI, Claude, LangChain, MCP servers, Vector DBs): custom MCP servers, tool-calling assistants, document parsing, triage, drafting, and grounded internal workflows.',
];

const DEFAULT_CONTACT = {
  email: 'abiykibru6@gmail.com',
  phone: '+251 538 527 53',
  location: 'Addis Ababa, Ethiopia',
  githubUrl: 'https://github.com/TAEMZ',
};

async function buildKnowledgeContext(): Promise<string> {
  let cmsProjects: any[] = [];
  let cmsServices: any[] = [];
  let cmsTech: any[] = [];
  let cmsContact: any = null;

  try {
    const payload = await getPayload({ config });
    const [pData, sData, tData, cData] = await Promise.all([
      payload.find({ collection: 'projects', limit: 20 }),
      payload.find({ collection: 'services', sort: 'number', limit: 20 }),
      payload.find({ collection: 'techstack', sort: 'order', limit: 20 }),
      payload.find({ collection: 'contact', limit: 1 }),
    ]);
    cmsProjects = pData.docs || [];
    cmsServices = sData.docs || [];
    cmsTech = tData.docs || [];
    cmsContact = cData.docs?.[0] || null;
  } catch {
    // Gracefully fall back to static showcase data if DB is unreachable
  }

  // Always include showcase/dummy projects alongside any live CMS projects (deduped by slug)
  const projectMap = new Map<string, ReturnType<typeof normalizeProject>>();
  for (const raw of cmsProjects) {
    const p = normalizeProject(raw);
    projectMap.set(p.slug, p);
  }
  for (const p of FALLBACK_PROJECTS) {
    if (!projectMap.has(p.slug)) {
      projectMap.set(p.slug, p);
    }
  }
  const allProjects = Array.from(projectMap.values());

  const projectLines = allProjects.map((p) => {
    const metricsText =
      p.metrics && p.metrics.length > 0
        ? p.metrics.map((m) => `${m.label}: ${m.value}`).join(', ')
        : 'N/A';
    return [
      `- ${p.title} (URL: /projects/${p.slug})`,
      `  Client Sector: ${p.client || 'Enterprise'}`,
      `  Timeline: ${p.timeline}`,
      `  Tech Stack: ${p.tech}`,
      `  Outcome: ${p.outcome}`,
      `  Metrics: ${metricsText}`,
      `  Summary: ${p.summary}`,
      `  Challenge: ${p.challenge}`,
      `  Solution: ${p.solution}`,
      `  Deliverables: ${p.deliverables.join('; ')}`,
    ].join('\n');
  });

  const serviceLines =
    cmsServices.length > 0
      ? cmsServices.map((s) => {
          const tags = Array.isArray(s.tags)
            ? s.tags.map((t: any) => t?.tag).filter(Boolean).join(', ')
            : '';
          return `- ${s.title}${tags ? ` (${tags})` : ''}: ${s.description || ''}`;
        })
      : DEFAULT_SERVICES.map((s) => `- ${s}`);

  const techLines =
    cmsTech.length > 0
      ? cmsTech.map((c) => {
          const items = Array.isArray(c.items)
            ? c.items.map((it: any) => it?.name).filter(Boolean).join(', ')
            : '';
          return `- ${c.title}: ${items}`;
        })
      : [
          '- Automation: n8n, Make, Zapier, Webhooks, API Integration',
          '- Frontend: React, Next.js, TypeScript, Tailwind CSS, Framer Motion',
          '- Backend & Databases: PostgreSQL, MongoDB, Supabase, Node.js, Redis',
          '- AI & ML: OpenAI, Claude, LangChain, Vector DBs',
        ];

  const industryLines = Object.entries(industries).map(
    ([slug, info]) => `- ${info.title} (URL: /industries/${slug}): ${info.description}`
  );

  const contact = cmsContact || DEFAULT_CONTACT;

  return `You are the Tebita Assistant for Tebita Tech, a software engineering and workflow automation company ("Tebita" means droplet).

Communication Rules:
- Keep responses concise, helpful, and crisp in a professional B2B tone.
- Never use hype or gaming buzzwords like "Cockpit", "Radar", "Velocity", "Launch Cockpit", or "Rocket".
- Only cite facts, metrics, stacks, and projects provided below. Do not invent fake clients, pricing, or unverified claims.
- When mentioning a specific project or industry, include a clean markdown link using the exact internal path provided, for example [TenderFlow](/projects/tenderflow), [Tabflows ERP](/projects/tabflows), or [Vascom Engineering](/projects/vascom-engineering).
- When directing visitors to start a project or contact the team, link to [Contact](/#footer) and provide the verified contact details below.

Services:
${serviceLines.join('\n')}
- Additional Core Capabilities: Mobile app development, custom automation bots, and custom MCP server integrations.

Technology Stack:
${techLines.join('\n')}

Portfolio Projects (Showcase & Live):
${projectLines.join('\n\n')}

Industries Covered:
${industryLines.join('\n')}

Contact Details:
- Email: ${contact.email || DEFAULT_CONTACT.email}
- Phone: ${contact.phone || DEFAULT_CONTACT.phone}
- Location: ${contact.location || DEFAULT_CONTACT.location}
- GitHub: ${contact.githubUrl || DEFAULT_CONTACT.githubUrl}
- Website Sections: Home (/), Services (/#impact), Technology (/#techstack), Projects (/#portfolio), About Us (/#philosophy), Contact (/#footer)`;
}

export async function POST(req: Request) {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: 'Assistant is not configured yet (missing GROQ_API_KEY).' },
      { status: 503 }
    );
  }

  let body: any;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request body.' }, { status: 400 });
  }

  const rawMessages = Array.isArray(body?.messages) ? body.messages : [];
  const messages: ChatMessage[] = rawMessages
    .filter(
      (m: any) =>
        (m?.role === 'user' || m?.role === 'assistant') &&
        typeof m?.content === 'string' &&
        m.content.trim().length > 0
    )
    .slice(-10)
    .map((m: any) => ({
      role: m.role,
      content: m.content.trim().slice(0, 1500),
    }));

  if (messages.length === 0 || messages[messages.length - 1].role !== 'user') {
    return NextResponse.json(
      { error: 'Please enter a message to ask the assistant.' },
      { status: 400 }
    );
  }

  try {
    const systemPrompt = await buildKnowledgeContext();
    const model = process.env.GROQ_MODEL || 'openai/gpt-oss-120b';

    const groqRes = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model,
        temperature: 0.4,
        max_tokens: 900,
        messages: [{ role: 'system', content: systemPrompt }, ...messages],
      }),
    });

    if (!groqRes.ok) {
      const errText = await groqRes.text().catch(() => '');
      console.error('Groq API error:', groqRes.status, errText.slice(0, 300));
      return NextResponse.json(
        { error: 'The assistant could not reach Groq right now. Please try again.' },
        { status: 502 }
      );
    }

    const data = await groqRes.json();
    const reply = data?.choices?.[0]?.message?.content?.trim();

    if (!reply) {
      return NextResponse.json(
        { error: 'Received an empty reply from the assistant.' },
        { status: 502 }
      );
    }

    return NextResponse.json({ reply });
  } catch (error) {
    console.error('Assistant route error:', error);
    return NextResponse.json(
      { error: 'Something went wrong while generating a response.' },
      { status: 500 }
    );
  }
}
