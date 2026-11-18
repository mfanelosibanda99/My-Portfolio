export const SITE = {
  name: "Mfanelo Knoward Sibanda",
  role: "Software Engineer / Full Stack Developer",
};

// Each id must match the id="" on its section
export const NAV_LINKS = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Projects", id: "projects" },
  { label: "Contact", id: "contact" },
] as const;

export type SectionId = (typeof NAV_LINKS)[number]["id"];

// Replace "#" with your real links later
// Replace each "#" with your real details later:
//   email:    "mailto:your-email-here"
//   github:   "https://github.com/your-username"
//   linkedin: "https://www.linkedin.com/in/your-profile"
//   whatsapp: "https://wa.me/your-number" (digits only, with country code, no + or spaces)
export const SOCIALS = {
  email: "#",
  github: "#",
  linkedin: "#",
  whatsapp: "#",
};

// Paste your Formspree form URL here (see the steps below)
export const FORM_ENDPOINT = "#";
export const SKILL_GROUPS = [
  {
    title: "Frontend",
    icon: "frontend",
    skills: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js"],
  },
  {
    title: "Backend & Data",
    icon: "backend",
    skills: ["Node.js", "Python", "SQL"],
  },
  {
    title: "Design",
    icon: "design",
    skills: ["Figma", "Canva"],
  },
  {
    title: "Tools & AI",
    icon: "tools",
    skills: ["Git", "GitHub", "ChatGPT", "Claude", "Gemini"],
  },
] as const;

// Replace the placeholder text and "#" links with your real project details later
export const PROJECTS = [
  {
    title: "Project Title One",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    tags: ["Tag 1", "Tag 2", "Tag 3"],
    liveUrl: "#",
    codeUrl: "#",
  },
  {
    title: "Project Title Two",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
    tags: ["Tag 1", "Tag 2", "Tag 3"],
    liveUrl: "#",
    codeUrl: "#",
  },
  {
    title: "Project Title Three",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis aute irure dolor in reprehenderit in voluptate velit esse.",
    tags: ["Tag 1", "Tag 2", "Tag 3"],
    liveUrl: "#",
    codeUrl: "#",
  },
  {
    title: "Project Title Four",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Excepteur sint occaecat cupidatat non proident, sunt in culpa.",
    tags: ["Tag 1", "Tag 2", "Tag 3"],
    liveUrl: "#",
    codeUrl: "#",
  },
  {
    title: "Project Title Five",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit.",
    tags: ["Tag 1", "Tag 2", "Tag 3"],
    liveUrl: "#",
    codeUrl: "#",
  },
  {
    title: "Project Title Six",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet.",
    tags: ["Tag 1", "Tag 2", "Tag 3"],
    liveUrl: "#",
    codeUrl: "#",
  },
];

export const COPYRIGHT_YEAR = 2026;

// Replace the placeholder text and "#" links with your real details later
export const CERTIFICATES = [
  {
    title: "Certificate Title One",
    institution: "Institution Name",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    url: "#",
  },
  {
    title: "Certificate Title Two",
    institution: "Institution Name",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut enim ad minim veniam, quis nostrud exercitation ullamco.",
    url: "#",
  },
  {
    title: "Certificate Title Three",
    institution: "Institution Name",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis aute irure dolor in reprehenderit in voluptate velit.",
    url: "#",
  },
];

export const ABOUT_VIDEO = "/videos/about.mp4";