import Hero from '@/components/sections/Hero';
import CredentialsMarquee from '@/components/sections/CredentialsMarquee';
import AboutPreview from '@/components/sections/AboutPreview';
import ExpertisePreview from '@/components/sections/ExpertisePreview';
import Philosophy from '@/components/sections/Philosophy';
import PatientEducationPreview from '@/components/sections/PatientEducationPreview';
import CTASection from '@/components/sections/CTASection';

export default function HomePage() {
  return (
    <>
      <Hero />
      <CredentialsMarquee />
      <AboutPreview />
      <ExpertisePreview />
      <Philosophy />
      <PatientEducationPreview />
      <CTASection />
    </>
  );
}
