import { IntroLoader } from "@/components/ui/IntroLoader";
import { CyberBackground } from "@/components/background/CyberBackground";
import { Navbar } from "@/components/navigation/Navbar";
import { HeroSection } from "@/components/hero/HeroSection";
import { AboutSection } from "@/components/about/AboutSection";
import { SkillsSection } from "@/components/skills/SkillsSection";
import { ProjectsSection } from "@/components/projects/ProjectsSection";
import { ExperienceSection } from "@/components/experience/ExperienceSection";
import { CertificationsSection } from "@/components/certifications/CertificationsSection";
import { ContactSection } from "@/components/contact/ContactSection";
import { Footer } from "@/components/navigation/Footer";

export default function HomePage() {
  return (
    <>
      <IntroLoader />
      <CyberBackground />
      <Navbar />
      <main className="relative">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <CertificationsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
