import { ArrowUpRight, Mail } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import {
  GithubIcon,
  LinkedinIcon,
  WhatsappIcon,
} from "@/components/ui/BrandIcons";
import { SOCIALS } from "@/lib/constants";
import ContactForm from "./ContactForm";

const CONTACT_LINKS = [
  { label: "Email", hint: "Send me an email", href: SOCIALS.email, icon: Mail },
  { label: "WhatsApp", hint: "Chat with me", href: SOCIALS.whatsapp, icon: WhatsappIcon },
  { label: "GitHub", hint: "See my code", href: SOCIALS.github, icon: GithubIcon },
  { label: "LinkedIn", hint: "Let's connect", href: SOCIALS.linkedin, icon: LinkedinIcon },
];

export default function Contact() {
  return (
    <section id="contact" className="px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <SectionHeading label="Contact" title="Let's Work Together" />

        <div className="grid gap-8 md:grid-cols-2">
          <Reveal>
            <p className="mb-6 text-white/60">
              I&apos;m looking for a full-time software role. Send me a message
              using the form, or reach me through any of these.
            </p>

            <ul className="space-y-3">
              {CONTACT_LINKS.map(({ label, hint, href, icon: Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(href.startsWith("http")
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm transition hover:-translate-y-0.5 hover:border-indigo-400/40 hover:bg-white/10"
                  >
                    <span className="rounded-xl bg-indigo-500/15 p-3 text-indigo-400">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="flex-1">
                      <span className="block font-medium">{label}</span>
                      <span className="block text-sm text-white/50">{hint}</span>
                    </span>
                    <ArrowUpRight
                      size={18}
                      className="text-white/30 transition group-hover:text-white"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}