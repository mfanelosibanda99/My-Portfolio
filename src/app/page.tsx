import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import TechMarquee from "@/components/sections/TechMarquee";
import Projects from "@/components/sections/Projects";
import Contact from "@/components/sections/Contact";
import SectionCloser from "@/components/ui/SectionCloser";

export default function Home() {
  return (
    <>
      <Hero />

      <About />
      <SectionCloser
        next="skills"
      />

      <Skills />
      <TechMarquee />
      <SectionCloser
        next="projects"
      />

      <Projects />
      <SectionCloser  next="contact" />

      <Contact />
    </>
  );
}