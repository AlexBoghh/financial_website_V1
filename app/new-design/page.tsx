import HeroSectionNew from "@/components/gsap-new/hero-section-new";
import NoHiddenFeesSection from "@/components/gsap-new/no-hidden-fees-section";
import TrustStatsSection from "@/components/gsap-new/trust-stats-section";
import HorizontalScrollSection from "@/components/gsap-new/horizontal-scroll-section";
import ScrollGallerySection from "@/components/gsap-new/scroll-gallery-section";
import ComparisonSection from "@/components/gsap-new/comparison-section";
import GlobeSection from "@/components/gsap-new/globe-section";
import CTASection from "@/components/gsap-new/cta-section";
import { HeaderLight } from "@/components/header-light";
import Footer from "@/components/footer";

export default function NewDesignPage() {
  return (
    <>
      <HeaderLight />
      <HeroSectionNew />
      <NoHiddenFeesSection />
      <TrustStatsSection />
      <HorizontalScrollSection />
      <ScrollGallerySection />
      <ComparisonSection />
      <GlobeSection />
      <CTASection />
      <Footer />
    </>
  );
}
