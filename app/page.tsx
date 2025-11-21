import dynamic from "next/dynamic";
import HeroSectionNew from "@/components/gsap-new/hero-section-new";
import TrustedByLogos from "@/components/gsap-new/trusted-by-logos";
import { HeaderLight } from "@/components/header-light";
import Footer from "@/components/footer";

// Lazy load heavy components for better performance
const FeaturesStickyScroll = dynamic(() => import("@/components/gsap-new/features-sticky-scroll"), {
  loading: () => <div className="min-h-screen bg-white" />,
});

const HorizontalScrollSection = dynamic(() => import("@/components/gsap-new/horizontal-scroll-section"), {
  loading: () => <div className="min-h-screen bg-white" />,
});

const StickyFeaturesSection = dynamic(() => import("@/components/gsap-new/sticky-features-section"), {
  loading: () => <div className="min-h-screen bg-white" />,
});

const GlobeSection = dynamic(() => import("@/components/gsap-new/globe-section"), {
  loading: () => <div className="min-h-screen bg-white" />,
});

const CTASection = dynamic(() => import("@/components/gsap-new/cta-section"), {
  loading: () => <div className="min-h-screen bg-white" />,
});

export default function Home() {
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
