import { SKILL_GROUPS } from "@/lib/constants";

const NAMES = SKILL_GROUPS.flatMap((group) =>
  group.skills.map((skill) => skill.name)
);

function Row({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 gap-4 pr-4">
      {NAMES.map((name) => (
        <li
          key={name}
          className="rounded-full border border-white/10 bg-white/5 px-6 py-2.5 text-sm text-white/70 backdrop-blur-sm"
        >
          {name}
        </li>
      ))}
    </ul>
  );
}

export default function TechMarquee() {
  return (
    <div
      aria-label="Technologies I work with"
      className="group overflow-hidden py-10' [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]'"
    >
      <div className="animate-marquee flex w-max group-hover:[animation-play-state:paused]">
        <Row />
        <Row hidden />
      </div>
    </div>
  );
}