"use client";

import { motion } from "motion/react";
import { Monitor, Palette, Server, Wrench } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { SKILL_GROUPS } from "@/lib/constants";

const ICONS = {
  frontend: Monitor,
  backend: Server,
  design: Palette,
  tools: Wrench,
};

export default function Skills() {
  return (
    <section id="skills" className="px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <SectionHeading label="Skills" title="What I Work With" />

        <div className="grid gap-5 md:grid-cols-2">
          {SKILL_GROUPS.map((group, groupIndex) => {
            const Icon = ICONS[group.icon];
            return (
              <Reveal key={group.title} delay={groupIndex * 0.08}>
                <div className="h-full rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition hover:border-indigo-400/40">
                  <div className="mb-4 flex items-center gap-3">
                    <span className="rounded-xl bg-indigo-500/15 p-2.5 text-indigo-400">
                      <Icon size={20} />
                    </span>
                    <h3 className="text-lg font-semibold">{group.title}</h3>
                  </div>

                  <ul className="flex flex-wrap gap-2">
                    {group.skills.map((skill, i) => (
                      <motion.li
                        key={skill}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 0.3,
                          delay: groupIndex * 0.08 + i * 0.05,
                        }}
                        whileHover={{ y: -3 }}
                        className="cursor-default rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm text-white/80 transition-colors hover:border-indigo-400/50 hover:text-white"
                      >
                        {skill}
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}