import { Header } from "@/components/Header";
import { ProMediaOpeningSection } from "@/components/ProMediaOpeningSection";
import { ElhaganHeroSection } from "@/components/ElhaganHeroSection";
import { ElhaganStorySection } from "@/components/ElhaganStorySection";
import { ElhaganAchievementsSection } from "@/components/ElhaganAchievementsSection";
import { ElhaganStatsSection } from "@/components/ElhaganStatsSection";
import { ElTurkayaSection } from "@/components/ElTurkayaSection";
import { OtherVideosSection } from "@/components/OtherVideosSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-white text-[#0f172a]">
      <Header />
      <main>
        {/* 01 — ProMedia Visual Opening Only */}
        <ProMediaOpeningSection />
        {/* 02 — Introducing Mohamed Elhagan */}
        <ElhaganHeroSection />
        {/* 03 — Mohamed's Story & Personal Profile */}
        <ElhaganStorySection />
        {/* 04 — Mohamed's Achievements, Journey & Collaborations */}
        <ElhaganAchievementsSection />
        {/* 05 — Mohamed's Social Media Statistics */}
        <ElhaganStatsSection />
        {/* 06 — El Turkaya Featured Project */}
        <ElTurkayaSection />
        {/* 07 — Other Video Content — Including Tabasam (Tabsom) */}
        <OtherVideosSection />
        {/* 08 — Closing & Collaboration Experience */}
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
