import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import RegionalLandingView from '@/components/seo/RegionalLandingView';
import { CITY_LANDING_PAGES } from '@/data/seoRegions';

interface PageProps {
  params: Promise<{ city: string }>;
}

export function generateStaticParams() {
  return Object.keys(CITY_LANDING_PAGES).map((city) => ({ city }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { city } = await params;
  const pageData = CITY_LANDING_PAGES[city.toLowerCase()];
  if (!pageData) {
    return { title: 'Location | Galaxy Interior' };
  }
  return {
    title: pageData.seoTitle,
    description: pageData.metaDescription,
    keywords: pageData.keywords,
  };
}

export default async function CityLandingPage({ params }: PageProps) {
  const { city } = await params;
  const pageData = CITY_LANDING_PAGES[city.toLowerCase()];
  if (!pageData) {
    notFound();
  }
  return <RegionalLandingView data={pageData} />;
}
