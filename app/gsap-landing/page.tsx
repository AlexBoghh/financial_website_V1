import HeroSection from "@/components/gsap/hero-section";
import TrustStatsSection from "@/components/gsap/trust-stats-section";
import TransferDemoSection from "@/components/gsap/transfer-demo-section";
import FeaturesBentoSection from "@/components/gsap/features-bento-section";
import HowItWorksSection from "@/components/gsap/how-it-works-section";
import GlobalCoverageSection from "@/components/gsap/global-coverage-section";
import CTASection from "@/components/gsap/cta-section";
import Footer from "@/components/footer";

export default function GSAPLanding() {
  return (
    <>
      <HeroSection />
      <TrustStatsSection />
      <TransferDemoSection />
      <FeaturesBentoSection />
      <HowItWorksSection />
      <GlobalCoverageSection />
      <CTASection />
      <Footer />
    </>
  );
}
