import '../globals.css';
import type { Metadata } from 'next';
import { Outfit, Work_Sans, JetBrains_Mono } from 'next/font/google';
import WaterRippleCanvas from '@/components/ui-custom/WaterRippleCanvas';
import AssistantWidget from '@/components/ui-custom/AssistantWidget';

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-outfit',
  display: 'swap',
});

const workSans = Work_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-work-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'TEBITA TECH | Precision AI & Workflow Automation',
  description:
    'Tebita Tech provides enterprise-grade AI automation, full-stack web development, and intelligent workflow solutions. Scalable architecture for modern businesses.',
  keywords:
    'AI Automation, Workflow Optimization, Next.js Development, Custom Software Ethiopia, Tebita Tech, Intelligent Systems',
  authors: [{ name: 'Tebita Tech' }],
  openGraph: {
    title: 'TEBITA TECH | Precision AI & Workflow Automation',
    description:
      'Transforming businesses with intelligent automation and scalable architecture.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${workSans.variable} ${jetbrainsMono.variable} light-theme scroll-smooth`}
      data-scroll-behavior="smooth"
    >
      <body className="font-sans antialiased bg-[#f3f9fd] text-[#071b2e] selection:bg-sky-400/25 selection:text-sky-900 overflow-x-hidden">
        <WaterRippleCanvas />
        <div className="relative z-10">{children}</div>
        <AssistantWidget />
      </body>
    </html>
  );
}
