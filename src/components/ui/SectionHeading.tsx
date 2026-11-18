import Reveal from "./Reveal";

type SectionHeadingProps = {
  label: string;
  title: string;
};

export default function SectionHeading({ label, title }: SectionHeadingProps) {
  return (
    <Reveal className="mb-12 text-center">
      <p className="mb-2 text-sm font-medium uppercase tracking-widest text-indigo-400">
        {label}
      </p>
      <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
    </Reveal>
  );
}