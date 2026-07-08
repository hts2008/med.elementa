'use client';

import dynamic from 'next/dynamic';

const Section1Hero = dynamic(() => import('@/components/sections/Section1Hero'));
const Section2Anatomy = dynamic(() => import('@/components/sections/Section2Anatomy'));
const Section3Uniforms = dynamic(() => import('@/components/sections/Section3Uniforms'));
const Section4PatientCare = dynamic(() => import('@/components/sections/Section4PatientCare'));
const Section5Operations = dynamic(() => import('@/components/sections/Section5Operations'));

export default function Home() {
  return (
    <main>
      <Section1Hero />
      <Section2Anatomy />
      <Section3Uniforms />
      <Section4PatientCare />
      <Section5Operations />
    </main>
  );
}
