import type { Metadata } from 'next';
import RegionalLandingView from '@/components/seo/RegionalLandingView';
import { STATE_LANDING_PAGES } from '@/data/seoRegions';

const pageData = STATE_LANDING_PAGES['construction-company-in-jharkhand'];

export const metadata: Metadata = {
  title: pageData.seoTitle,
  description: pageData.metaDescription,
  keywords: pageData.keywords,
};

export default function ConstructionCompanyJharkhandPage() {
  return <RegionalLandingView data={pageData} />;
}
