import { Code, ExternalLink, ImageIcon } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { PROJECTS } from "@/lib/constants";

// Real links open in a new tab; placeholder "#" links stay on the page
function linkProps(href: string) {
  return href === "#"
    ? {}
    : { target: "_blank", rel: "noopener noreferrer" };
}

export default function Projects() {
  return (
    <section id="projects" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading label="Projects" title="Things I've Built" />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, i) => (
            <Reveal key={project.title} delay={(i % 3) * 0.1}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-indigo-400/40">
                {/* Image placeholder: swap for a real <Image /> later */}
                <div
                  aria-label="Project image placeholder"
                 className="flex aspect-video items-center justify-center bg-linear-to-br from-indigo-500/20 to-sky-400/10 text-white/30 transition group-hover:from-indigo-500/30"
                >
                  <ImageIcon size={36} />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-semibold">{project.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-white/60">
                    {project.description}
                  </p>

                  <ul className="mt-4 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full bg-indigo-500/10 px-3 py-1 text-xs text-indigo-300"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex items-center gap-4 border-t border-white/10 pt-4 text-sm">
                    <a
                      href={project.liveUrl}
                      {...linkProps(project.liveUrl)}
                      className="inline-flex items-center gap-1.5 text-white/70 transition hover:text-white"
                    >
                      <ExternalLink size={15} />
                      Live Demo
                    </a>
                    <a
                      href={project.codeUrl}
                      {...linkProps(project.codeUrl)}
                      className="inline-flex items-center gap-1.5 text-white/70 transition hover:text-white"
                    >
                      <Code size={15} />
                      Code
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}