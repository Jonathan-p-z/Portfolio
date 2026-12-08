import { setRequestLocale } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import Hero from '@/components/sections/Hero';
import Proofs from '@/components/sections/Proofs';
import Projects from '@/components/sections/Projects';
import Demo from '@/components/sections/Demo';
import Skills from '@/components/sections/Skills';
import Backtrace from '@/components/sections/Backtrace';
import Contact from '@/components/sections/Contact';

type Props = {
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Hero />
      <Proofs />
      <Projects />
      <Demo />
      <Skills />
      <Backtrace />
      <Contact />
    </>
  );
}
