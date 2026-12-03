import type { Career } from '../types';
import { PUBLIC_AND_EDU_CAREERS } from './careers/publicAndEdu';
import { TECH_AND_MEDIA_CAREERS } from './careers/techAndMedia';
import { BUSINESS_HOSPITALITY_HEALTH_LAW_CAREERS } from './careers/businessHospitalityHealthLaw';
import { ENGINEERING_ENV_TRANSPORT_CAREERS } from './careers/engineeringEnvTransport';
import { LIFESTYLE_SCIENCE_FREELANCE_CAREERS } from './careers/lifestyleScienceFreelance';

export const CAREERS: Career[] = [
  ...PUBLIC_AND_EDU_CAREERS,
  ...TECH_AND_MEDIA_CAREERS,
  ...BUSINESS_HOSPITALITY_HEALTH_LAW_CAREERS,
  ...ENGINEERING_ENV_TRANSPORT_CAREERS,
  ...LIFESTYLE_SCIENCE_FREELANCE_CAREERS,
];

export const CAREER_CATEGORIES = [...new Set(CAREERS.map((c) => c.category))];

export function getCareerById(id: string): Career | undefined {
  return CAREERS.find((c) => c.id === id);
}

export function getCareersByDomain(domainId: string): Career[] {
  return CAREERS.filter((c) => c.domainId === domainId);
}
