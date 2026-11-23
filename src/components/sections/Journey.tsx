"use client";

import { useRef } from "react";
import {
  motion,
  useInView,
  useScroll,
  useSpring,
} from "motion/react";
import { Briefcase, GraduationCap } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { JOURNEY } from "@/lib/constants";

type Item = (typeof JOURNEY)[number];

function JourneyItem({ item, index }: { item: Item; index: number }) {
  const ref = useRef<HTMLLIElement>(null);
  // Lights the node up once the entry reaches the lower-middle of the screen
  const active = useInView(ref, { once: true, margin: "0px 0px -45% 0px" });
  const onLeft = index % 2 === 0;
  const Icon = item.type === "education" ? GraduationCap : Briefcase;

  return (
    <li
      ref={ref}
      className="relative pl-12 md:grid md:grid-cols-2 md:gap-16 md:pl-0"
    >
      {/* Node on the line */}
      <span
        className={`absolute left-4 top-6 z-10 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full border-2 transition-all duration-500 md:left-1/2 ${
          active
            ? "border-indigo-400 bg-indigo-500/30 text-indigo-200 shadow-[0_0_20px_rgba(129,140,248,0.7)]"
            : "border-white/20 bg-[#05060a] text-white/30"
        }`}
      >
        <Icon size={14} />
      </span>

      {/* Card slides in from its own side */}
      <motion.div
        initial={{ opacity: 0, x: onLeft ? -40 : 40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={onLeft ? "md:col-start-1" : "md:col-start-2"}
      >
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-indigo-400/40 hover:shadow-[0_0_40px_-10px_rgba(129,140,248,0.4)]">
          <span className="inline-block rounded-full bg-indigo-500/15 px-3 py-1 text-xs font-medium text-indigo-300">
            {item.dates}
          </span>
          <h4 className="mt-3 text-lg font-semibold">{item.title}</h4>
          <p className="text-sm font-medium text-sky-300">{item.place}</p>

          <ul className="mt-4 space-y-2">
            {item.points.map((point) => (
              <li
                key={point}
                className="flex gap-2 text-sm leading-relaxed text-white/60"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400" />
                {point}
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </li>
  );
}

export default function Journey() {
  const containerRef = useRef<HTMLDivElement>(null);

  // The glowing line fills downward as you scroll through the timeline
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 60%"],
  });
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div className="mt-24">
      <Reveal className="mb-12 text-center">
        <h3 className="text-2xl font-bold tracking-tight">My Journey</h3>
      </Reveal>

      <div ref={containerRef} className="relative mx-auto max-w-4xl">
        {/* Dim base line */}
        <div
          aria-hidden="true"
          className="absolute left-4 top-0 h-full w-px -translate-x-1/2 bg-white/10 md:left-1/2"
        />

        {/* Glowing progress line */}
        <div
          aria-hidden="true"
          className="absolute left-4 top-0 h-full w-0.5 -translate-x-1/2 md:left-1/2"
        >
          <motion.div
            style={{ scaleY }}
            className="h-full w-full origin-top bg-linear-to-b from-indigo-400 to-sky-300 shadow-[0_0_12px_rgba(129,140,248,0.7)]"
          />
        </div>

        <ol className="space-y-12">
          {JOURNEY.map((item, i) => (
            <JourneyItem key={item.title} item={item} index={i} />
          ))}
        </ol>
      </div>
    </div>
  );
}