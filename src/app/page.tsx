import HeroSection from '@/components/home/HeroSection';
import PlanningSection from '@/components/home/PlanningSection';
import ExploreRoomsSection from '@/components/home/ExploreRoomsSection';
import DesignToRealitySection from '@/components/home/DesignToRealitySection';
import FeaturedProjectsSection from '@/components/home/FeaturedProjectsSection';
import CostEstimatorSection from '@/components/home/CostEstimatorSection';
import TrustCredibilitySection from '@/components/home/TrustCredibilitySection';
import VisualProjectWizard from '@/components/home/VisualProjectWizard';

export default function HomePage() {
  return (
    <main className="min-h-screen">
      {/* Section 1 — Hero */}
      <HeroSection />

      {/* Section 2 — What are you planning? */}
      <PlanningSection />

      {/* Section 3 — Explore by room */}
      <ExploreRoomsSection />

      {/* Section 4 — Design to reality */}
      <DesignToRealitySection />

      {/* Section 5 — Featured projects */}
      <FeaturedProjectsSection />

      {/* Section 6 — How much will it cost? */}
      <CostEstimatorSection />

      {/* Section 7 — Trust and credibility */}
      <TrustCredibilitySection />

      {/* Section 8 — Start your project (Visual Wizard) */}
      <VisualProjectWizard />
    </main>
  );
}
