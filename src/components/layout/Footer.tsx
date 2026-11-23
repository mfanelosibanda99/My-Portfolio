import { ArrowUp, Mail, MapPin } from "lucide-react";
import { GithubIcon, LinkedinIcon, WhatsappIcon } from "@/components/ui/BrandIcons";
import { COPYRIGHT_YEAR, LOCATION, NAV_LINKS, SITE, SOCIALS } from "@/lib/constants";

const SOCIAL_LINKS = [
  { label: "Email", href: SOCIALS.email, icon: Mail },
  { label: "WhatsApp", href: SOCIALS.whatsapp, icon: WhatsappIcon },
  { label: "GitHub", href: SOCIALS.github, icon: GithubIcon },
  { label: "LinkedIn", href: SOCIALS.linkedin, icon: LinkedinIcon },
];

export default function Footer() {
  

  return (
    <footer className="border-t border-white/10 bg-black/30 px-6 py-12 backdrop-blur-sm">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col items-center gap-8 md:flex-row md:items-start md:justify-between">
          {/* Name and role */}
          <div className="text-center md:text-left">
            <a href="#home" className="text-lg font-semibold tracking-tight">
              {SITE.name.split(" ")[0]}
              <span className="text-indigo-400">.</span>
            </a>
            <p className="mt-2 max-w-xs text-sm text-white/50">{SITE.role}</p>
<p className="mt-2 flex items-center justify-center gap-1.5 text-sm text-white/50 md:justify-start">
  <MapPin size={14} className="text-indigo-400" />
  {LOCATION}
</p>
          </div>

          {/* Section links */}
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="text-white/60 transition hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social icons */}
          <ul className="flex items-center gap-3">
            {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  aria-label={label}
                  {...(href.startsWith("http")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="block rounded-full border border-white/10 p-2.5 text-white/60 transition hover:-translate-y-0.5 hover:bg-white/10 hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-sm text-white/40 sm:flex-row">
          <p>
            &copy; {COPYRIGHT_YEAR} {SITE.name}. All rights reserved.
          </p>

          <a
            href="#home"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-white/60 transition hover:bg-white/10 hover:text-white"
          >
            Back to top
            <ArrowUp size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
}