// Forced rebuild trigger
import ScrollyCanvas from "@/components/ScrollyCanvas";
import SkillsSection from "@/components/SkillsSection";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";

export default function Home() {
  return (
    <main className="bg-[#121212] min-h-screen text-white">
      <section id="home">
        <ScrollyCanvas />
      </section>

      <section id="about">
        <AboutSection />
      </section>

      <section id="skill">
        <SkillsSection />
      </section>

      <section id="contact">
        <ContactSection />
      </section>

      <footer className="py-12 text-center text-gray-500 text-sm bg-black border-t border-white/5">
        <p>&copy; {new Date().getFullYear()} Jayaram. All rights reserved.</p>
      </footer>
    </main>
  );
}
