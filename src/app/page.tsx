'use client';

import HeroSection from '@/components/HeroSection';
import AcademyIntroduction from '@/components/AcademyIntroduction';
import InstructorIntroduction from '@/components/InstructorIntroduction';
import CurriculumSection from '@/components/CurriculumSection';
import LocationSection from '@/components/LocationSection';

export default function Home() {
  return (
    <main>
      <HeroSection />
      <AcademyIntroduction />
      <InstructorIntroduction />
      <CurriculumSection />
      <LocationSection />
    </main>
  );
}
