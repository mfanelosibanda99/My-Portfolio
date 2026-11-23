import { Briefcase, Code, GraduationCap, Palette } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { SITE } from "@/lib/constants";
import Certificates from "./Certificates";
import AboutVideo from "./AboutVideo";
import Journey from "./Journey";

const HIGHLIGHTS = [
  {
    icon: Code,
    title: "Full Stack Development",
    text: "Interfaces with React and Next.js, and back-end work with Node.js, Python and SQL.",
  },
  {
    icon: Palette,
    title: "Product Design",
    text: "I enjoy designing with Figma and Canva and thinking about how products feel to use.",
  },
  {
    icon: GraduationCap,
    title: "Always Learning",
    text: "Currently a student at uncommon.org, building projects and sharpening my skills.",
  },
  {
    icon: Briefcase,
    title: "Open to Work",
    text: "Looking for a full-time software role where I can keep growing.",
  },
];

export default function About() {
  return (
    <section id="about" className="px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <SectionHeading label="About Me" title="Who I Am" />

        <div className="grid items-center gap-10 md:grid-cols-5">
          {/* Photo placeholder: swap for a real <Image /> later */}
             <Reveal className="md:col-span-2">
                 <AboutVideo />
             </Reveal>

          <Reveal delay={0.1} className="space-y-4 text-white/70 md:col-span-3">
            <p>
              I&apos;m <span className="text-white">{SITE.name}</span>, a
              Software Engineer and Full Stack Developer with a strong interest
              in product design.
            </p>
            <p>
              I&apos;m a student at uncommon.org, where I keep building real
              projects. I work with HTML, CSS, JavaScript, TypeScript, React,
              Next.js, Node.js, Python and SQL, and I use Git and GitHub to
              manage my work.
            </p>
            <p>
              I&apos;m looking for a full-time software role where I can keep
              learning and build products people enjoy using.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2">
          {HIGHLIGHTS.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 0.08}>
              <div className="h-full rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition hover:-translate-y-1 hover:border-indigo-400/40 hover:bg-white/10">
                <Icon className="mb-3 text-indigo-400" size={24} />
                <h3 className="mb-1 font-semibold">{title}</h3>
                <p className="text-sm leading-relaxed text-white/60">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Certificates />
        <Journey />
      </div>
    </section>
  );
}