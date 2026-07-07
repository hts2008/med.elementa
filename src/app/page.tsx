'use client';

import dynamic from 'next/dynamic';

// Dynamic imports for all sections — code-split for performance
const S01Hero = dynamic(() => import('@/components/sections/S01Hero'));
const S02MaterialOverview = dynamic(() => import('@/components/sections/S02MaterialOverview'));
const S03MaterialAnatomy = dynamic(() => import('@/components/sections/S03MaterialAnatomy'));
const S04FeaturesValue = dynamic(() => import('@/components/sections/S04FeaturesValue'));
const S05MedicalUniforms = dynamic(() => import('@/components/sections/S05MedicalUniforms'));
const S06PatientCare = dynamic(() => import('@/components/sections/S06PatientCare'));
const S07OperationalSupport = dynamic(() => import('@/components/sections/S07OperationalSupport'));
const S08QualityFramework = dynamic(() => import('@/components/sections/S08QualityFramework'));
const S09PartnershipModel = dynamic(() => import('@/components/sections/S09PartnershipModel'));
const S10FinalStatement = dynamic(() => import('@/components/sections/S10FinalStatement'));

export default function Home() {
  return (
    <main>
      <S01Hero />
      <S02MaterialOverview />
      <S03MaterialAnatomy />
      <S04FeaturesValue />
      <S05MedicalUniforms />
      <S06PatientCare />
      <S07OperationalSupport />
      <S08QualityFramework />
      <S09PartnershipModel />
      <S10FinalStatement />
    </main>
  );
}
