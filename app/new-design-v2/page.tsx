import HeroSectionNew from "@/components/gsap-new/hero-section-new";
import TrustedByLogos from "@/components/gsap-new/trusted-by-logos";
import FeaturesStickyScroll from "@/components/gsap-new/features-sticky-scroll";
import HorizontalScrollSection from "@/components/gsap-new/horizontal-scroll-section";
import StickyFeaturesSection from "@/components/gsap-new/sticky-features-section";
import GlobeSection from "@/components/gsap-new/globe-section";
import CTASection from "@/components/gsap-new/cta-section";
import { HeaderLight } from "@/components/header-light";
import Footer from "@/components/footer";

export default function NewDesignV2Page() {
  return (
    <div className="relative">
      <HeaderLight />
      <HeroSectionNew />
      <TrustedByLogos />
      <FeaturesStickyScroll />
      <HorizontalScrollSection />
      <StickyFeaturesSection />
      <GlobeSection />
      <CTASection />
      <Footer />
    </div>
  );
}
