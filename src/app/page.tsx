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
    <div className="relative min-h-screen bg-white text-[#0f172a]">
      <Header />
      <main>
        {/* 01 — ProMedia Introduction */}
        <HeroSection />
        {/* 02 — Services & Capabilities */}
        <ServicesSection />
        {/* 03 — Mohamed Elhagan (Media Leadership) */}
        <FounderSection />
        {/* 04 — Audience & Media Impact */}
        <ImpactSection />
        {/* 05 — Video Showcase */}
        <VideoShowcaseSection />
        {/* 06 — Selected Brand Projects */}
        <ProjectsSection />
        {/* 07 — Why ProMedia */}
        <WhyPromediaSection />
        {/* 08 — Commercial Contact */}
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
