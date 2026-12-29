import Hero from '@/components/sections/Hero';
import Impact from '@/components/sections/Impact';
import Portfolio from '@/components/sections/Portfolio';
import LiveMetrics from '@/components/sections/LiveMetrics';
import Testimonials from '@/components/sections/Testimonials';
import Philosophy from '@/components/sections/Philosophy';
import Footer from '@/components/sections/Footer';
import Header from '@/components/sections/Header';
import CustomCursor from '@/components/ui-custom/CustomCursor';
import LoadingScreen from '@/components/ui-custom/LoadingScreen';
import ScrollProgress from '@/components/ui-custom/ScrollProgress';
import TechStack from '@/components/sections/TechStack';
import { getPayload } from 'payload';
import config from '@/payload.config';

export const revalidate = 60;

export default async function Home() {
  let services: any[] = [];
  let projects: any[] = [];
  let philosophy: any[] = [];
  let testimonials: any[] = [];
  let metrics: any[] = [];
  let contact: any = null;
  let techCategories: any[] = [];
  let cta: any = null;

  const fetchHomeData = async () => {
    const payload = await getPayload({ config });
    return Promise.all([
      payload.find({ collection: 'services', sort: 'number' }),
      payload.find({ collection: 'projects' }),
      payload.find({ collection: 'philosophy' }),
      payload.find({ collection: 'testimonials' }),
      payload.find({ collection: 'metrics', sort: 'order' }),
      payload.find({ collection: 'contact', limit: 1 }),
      payload.find({ collection: 'techstack', sort: 'order' }),
      payload.find({ collection: 'cta', limit: 1 }),
    ]);
  };

  try {
    let result;
    try {
      result = await fetchHomeData();
    } catch {
      // Retry once cleanly for transient serverless Postgres idle wake-ups
      await new Promise((resolve) => setTimeout(resolve, 350));
      result = await fetchHomeData();
    }

    const [
      servicesData,
      projectsData,
      philosophyData,
      testimonialsData,
      metricsData,
      contactData,
      techCategoriesData,
      ctaData,
    ] = result;

    services = servicesData.docs;
    projects = projectsData.docs;
    philosophy = philosophyData.docs;
    testimonials = testimonialsData.docs;
    metrics = metricsData.docs;
    contact = contactData.docs[0] || null;
    techCategories = techCategoriesData.docs;
    cta = ctaData.docs[0] || null;
  } catch (error) {
    console.warn(
      'PayloadCMS temporarily unavailable; serving fallback portfolio data.',
      error instanceof Error ? error.message : String(error)
    );
  }

  return (
    <>
      <LoadingScreen />
      <CustomCursor />
      <ScrollProgress />
      <Header />
      <main className="relative overflow-x-hidden">
        <Hero />
        <Impact initialServices={services} />
        <TechStack initialTechCategories={techCategories} />
        <Portfolio initialProjects={projects} />
        <LiveMetrics initialMetrics={metrics} />
        <Testimonials initialTestimonials={testimonials} />
        <Philosophy initialPhilosophy={philosophy} />
        <Footer initialContact={contact} initialCTA={cta} />
      </main>
    </>
  );
}
