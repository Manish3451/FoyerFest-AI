import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ProblemSolutionSection from "@/components/ProblemSolutionSection";
import PillarsSection from "@/components/PillarsSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import CaseStudiesSection from "@/components/CaseStudiesSection";
import TechStackSection from "@/components/TechStackSection";
import LeadCaptureSection from "@/components/LeadCaptureSection";
import FinalCTASection from "@/components/FinalCTASection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <ProblemSolutionSection />
        <PillarsSection />
        <HowItWorksSection />
        <CaseStudiesSection />
        <TechStackSection />
        <FinalCTASection />
      </main>
      <Footer />
    </>
  );
}
