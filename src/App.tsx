import { useCallback, useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollProgress } from "./components/ScrollProgress";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { AboutSection } from "./components/AboutSection";
import { ExpertiseSection } from "./components/ExpertiseSection";
import { WhyUsSection } from "./components/WhyUsSection";
import { ProcessSection } from "./components/ProcessSection";
import { PortfolioSection } from "./components/PortfolioSection";
import { GallerySection } from "./components/GallerySection";
import { CommitmentSection } from "./components/CommitmentSection";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const [prefillProject, setPrefillProject] = useState<string | undefined>(undefined);

  // Refresh ScrollTrigger positions once fonts and initial images settle
  useEffect(() => {
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);
    const timeout = window.setTimeout(() => ScrollTrigger.refresh(), 600);
    return () => {
      window.removeEventListener("load", onLoad);
      window.clearTimeout(timeout);
    };
  }, []);

  const handleEnquireProject = useCallback((projectTitle: string) => {
    setPrefillProject(projectTitle);
    window.setTimeout(() => {
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 80);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F7F7F4] text-[#202633]">
        <ScrollProgress />
        <Navbar />
        <main>
          <Hero />
          <AboutSection />
          <ExpertiseSection />
          <WhyUsSection />
          <ProcessSection />
          <PortfolioSection onEnquireProject={handleEnquireProject} />
          <GallerySection />
          <CommitmentSection />
          <ContactSection prefillProject={prefillProject} />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
