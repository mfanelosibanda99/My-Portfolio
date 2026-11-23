import { Award, ExternalLink } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { CERTIFICATES } from "@/lib/constants";
import Image from "next/image";

export default function Certificates() {
  return (
    <div className="mt-20">
      <Reveal className="mb-8 text-center">
        <h3 className="text-2xl font-bold tracking-tight">
          Qualifications &amp; Certificates
        </h3>
      </Reveal>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {CERTIFICATES.map((cert, i) => (
          <Reveal key={cert.title} delay={(i % 3) * 0.1}>
            <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-indigo-400/40">
              {/* Picture placeholder: swap for a real <Image /> later */}
              <div className="relative aspect-video overflow-hidden bg-linear-to-br from-indigo-500/20 to-sky-400/10">
  {cert.image ? (
    <Image
      src={cert.image}
      alt={`${cert.title} certificate`}
      fill
      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
      className="object-cover object-top transition duration-500 group-hover:scale-105"
    />
  ) : (
    <div className="flex h-full items-center justify-center text-white/30">
      <Award size={36} />
    </div>
  )}
</div>
              <div className="flex flex-1 flex-col p-6">
                <h4 className="font-semibold">{cert.title}</h4>
                <p className="mt-1 text-sm text-indigo-300">{cert.institution}</p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-white/60">
                  {cert.description}
                </p>

                <a
                  href={cert.url}
                  {...(cert.url.startsWith("http")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="mt-5 inline-flex items-center gap-1.5 border-t border-white/10 pt-4 text-sm text-white/70 transition hover:text-white"
                >
                  <ExternalLink size={15} />
                  Visit institution
                </a>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  );
}