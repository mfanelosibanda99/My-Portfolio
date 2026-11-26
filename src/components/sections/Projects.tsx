"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Code, ExternalLink, ImageIcon, Maximize2 } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { PROJECTS } from "@/lib/constants";
import Image from "next/image";
import ImageLightbox from "@/components/ui/ImageLightbox";

const CATEGORIES = ["All", ...Array.from(new Set(PROJECTS.map((p) => p.category)))];

// Real links open in a new tab; placeholder "#" links stay on the page
function linkProps(href: string) {
  return href === "#"
    ? {}
    : { target: "_blank", rel: "noopener noreferrer" };
}

export default function Projects() {
  const [active, setActive] = useState("All");
  const [viewer, setViewer] = useState<{
  title: string;
  images: string[];
  index: number;
} | null>(null);

  const visible =
    active === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === active);

  return (
    <section id="projects" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading label="Projects" title="Things I've Built" />

        {/* Filter buttons */}
        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {CATEGORIES.map((category) => {
            const isActive = active === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActive(category)}
                aria-pressed={isActive}
                className={`relative rounded-full px-5 py-2 text-sm transition-colors ${
                  isActive ? "text-white" : "text-white/60 hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="filter-pill"
                    className="absolute inset-0 rounded-full bg-indigo-500/30"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((project, i) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <Reveal delay={(i % 3) * 0.1} className="h-full">
                  <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-indigo-400/40">
                   <div className="relative aspect-video overflow-hidden bg-linear-to-br from-indigo-500/20 to-sky-400/10">
{project.image ? (
  <button
    type="button"
    onClick={() =>
      setViewer({
        title: project.title,
        images: project.gallery ?? [project.image!],
        index: 0,
      })
    }
    aria-label={`View ${project.title} mockups`}
    className="group/view relative block aspect-video w-full cursor-zoom-in overflow-hidden bg-linear-to-br from-indigo-500/20 to-sky-400/10"
  >
    <Image
      src={project.image}
      alt={`${project.title} screenshot`}
      fill
      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
      className="object-cover object-top transition duration-500 group-hover/view:scale-105"
    />
    <span className="absolute inset-0 flex items-center justify-center bg-black/0 text-white opacity-0 transition group-hover/view:bg-black/40 group-hover/view:opacity-100">
      <Maximize2 size={28} />
    </span>
    <span className="absolute left-3 top-3 z-10 rounded-full bg-black/40 px-3 py-1 text-xs text-white/70 backdrop-blur-sm">
      {project.category}
    </span>
  </button>
) : (
  <div className="relative flex aspect-video items-center justify-center bg-linear-to-br from-indigo-500/20 to-sky-400/10 text-white/30">
    <ImageIcon size={36} />
    <span className="absolute left-3 top-3 rounded-full bg-black/40 px-3 py-1 text-xs text-white/70 backdrop-blur-sm">
      {project.category}
    </span>
  </div>
)}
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
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
      {viewer && (
  <ImageLightbox
    images={viewer.images}
    index={viewer.index}
    alt={`${viewer.title} mockup`}
    onClose={() => setViewer(null)}
    onChange={(i) => setViewer({ ...viewer, index: i })}
  />
)}
    </section>
  );
}