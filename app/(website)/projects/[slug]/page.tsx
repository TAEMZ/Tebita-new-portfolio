import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getPayload } from 'payload';
import config from '@/payload.config';
import Header from '@/components/sections/Header';
import Footer from '@/components/sections/Footer';
import CustomCursor from '@/components/ui-custom/CustomCursor';
import ScrollProgress from '@/components/ui-custom/ScrollProgress';
import ProjectDetailContent from '@/components/sections/ProjectDetailContent';
import {
  FALLBACK_PROJECTS,
  normalizeProject,
  type ProjectRecord,
} from '@/lib/projects-data';

export const revalidate = 60;

async function loadProjectsAndFooter() {
  let projects: ProjectRecord[] = FALLBACK_PROJECTS;
  let contact: any = null;
  let cta: any = null;

  const fetchAll = async () => {
    const payload = await getPayload({ config });
    return Promise.all([
      payload.find({ collection: 'projects' }),
      payload.find({ collection: 'contact', limit: 1 }),
      payload.find({ collection: 'cta', limit: 1 }),
    ]);
  };

  try {
    let result;
    try {
      result = await fetchAll();
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 350));
      result = await fetchAll();
    }
    const [projectsData, contactData, ctaData] = result;

    if (projectsData.docs && projectsData.docs.length > 0) {
      projects = projectsData.docs.map(normalizeProject);
    }
    contact = contactData.docs[0] || null;
    cta = ctaData.docs[0] || null;
  } catch (error) {
    console.warn(
      'PayloadCMS temporarily unavailable for project detail; serving fallback data.',
      error instanceof Error ? error.message : String(error)
    );
  }

  return { projects, contact, cta };
}

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { projects } = await loadProjectsAndFooter();
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: 'Project Not Found | Tebita Tech',
    };
  }

  return {
    title: `${project.title} | Case Study | Tebita Tech`,
    description: project.summary || project.outcome,
    openGraph: {
      title: `${project.title} | Tebita Tech`,
      description: project.summary || project.outcome,
      type: 'article',
    },
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const { projects, contact, cta } = await loadProjectsAndFooter();
  const index = projects.findIndex((p) => p.slug === slug);

  if (index === -1) {
    notFound();
  }

  const project = projects[index];
  const prevProject =
    projects.length > 1
      ? projects[(index - 1 + projects.length) % projects.length]
      : null;
  const nextProject =
    projects.length > 1 ? projects[(index + 1) % projects.length] : null;

  return (
    <>
      <CustomCursor />
      <ScrollProgress />
      <Header />
      <main className="relative overflow-x-hidden">
        <ProjectDetailContent
          project={project}
          prevProject={prevProject}
          nextProject={nextProject}
        />
        <Footer initialContact={contact} initialCTA={cta} />
      </main>
    </>
  );
}
