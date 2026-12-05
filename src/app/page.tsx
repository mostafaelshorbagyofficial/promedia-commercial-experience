import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { ServicesSection } from "@/components/ServicesSection";
import { FounderSection } from "@/components/FounderSection";
import { ImpactSection } from "@/components/ImpactSection";
import { VideoShowcaseSection } from "@/components/VideoShowcaseSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { WhyPromediaSection } from "@/components/WhyPromediaSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-[#070709] text-[#f4f1ea]">
      <Header />
      <main>
        {/* Section 01 — ProMedia Introduction */}
        <HeroSection />
        {/* Section 02 — What ProMedia Offers */}
        <ServicesSection />
        {/* Section 03 — Introducing Mohamed Elhagan */}
        <FounderSection />
        {/* Section 04 — Social Media & Audience Impact */}
        <ImpactSection />
        {/* Section 05 — Video Showcase */}
        <VideoShowcaseSection />
        {/* Section 06 — Selected Brand Projects */}
        <ProjectsSection />
        {/* Section 07 — Why ProMedia */}
        <WhyPromediaSection />
        {/* Section 08 — Commercial Contact */}
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
