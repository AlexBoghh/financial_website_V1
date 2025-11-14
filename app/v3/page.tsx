import HeroSection from "@/components/hero-section";
import TrustStatsSection from "@/components/v3/trust-stats-section";
import TransferDemoSection from "@/components/v3/transfer-demo-section";
import FeaturesBentoSection from "@/components/v3/features-bento-section";
import HowItWorksSection from "@/components/v3/how-it-works-section";
import GlobalCoverageSection from "@/components/v3/global-coverage-section";
import CTASection from "@/components/v3/cta-section";
import Footer from "@/components/footer";

export default function V3Page() {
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
