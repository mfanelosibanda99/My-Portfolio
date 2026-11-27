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
  email: "mailto:mfanelosibanda99@gmail.com",
  github: "https://github.com/mfanelosibanda99",
  linkedin: "https://www.linkedin.com/in/mfanelo-sibanda-ba4aaa24b",
  whatsapp: "https://wa.me/263783426298",
};

// Paste your Formspree form URL here (see the steps below)
export const FORM_ENDPOINT = "https://formspree.io/f/mgakzwlk";
// The levels below are PLACEHOLDERS: set your own honest numbers (0 to 100)
// Levels are out of 10. The Skills section sorts them strongest first.
export const SKILL_GROUPS = [
  {
    title: "Frontend",
    skills: [
      { name: "HTML", level: 8 },
      { name: "CSS", level: 8 },
      { name: "React", level: 7 },
      { name: "JavaScript", level: 6 },
      { name: "TypeScript", level: 6 },
      { name: "Next.js", level: 6 },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Python", level: 7 },
      { name: "Node.js", level: 6 },
      { name: "MongoDB", level: 6 },
      { name: "SQL", level: 6 },
    ],
  },
    {
    title: "Tools & AI",
    skills: [
      { name: "ChatGPT", level: 9 },
      { name: "Claude", level: 8 },
      { name: "GitHub", level: 8 },
      { name: "Git", level: 7 },
      { name: "Copilot", level: 8 },
    ],
  },
  {
    title: "Design",
    skills: [
      { name: "Figma", level: 8 },
      { name: "Canva", level: 8 },
    ],
  },
] as const;

// Replace the placeholder text and "#" links with your real project details later
type Project = {
  title: string;
  category: string;
  image?: string;     // card picture
  gallery?: string[]; // optional: several mockups for the viewer
  description: string;
  tags: string[];
  liveUrl: string;
  codeUrl: string;
};
export const PROJECTS: Project[] = [
  {
    title: "Mabale Primary Website",
    category: "Frontend and Backend",
    image: "/images/projects/mabale.png" ,
         gallery: [
  "/images/projects/mabale.jpg",
  "/images/projects/mabale-2.jpg",
  "/images/projects/mabale-3.jpg",
],
    description:
      "Mabale Primary School’s website, designed to help parents and prospective pupils learn about the school and apply. Built with React and Tailwind CSS, with animated page banners, a video hero, and demo dashboards for admin, parents, and the public.",
    tags: ["React", "Tailwind CSS", "Responsive"],
    liveUrl: "https://mabale-website2.vercel.app/",
    codeUrl: "#",
  },
  {
    title: "Nyamatusi Website",
    category: "Frontend",
    image: "/images/projects/nyamatusi.png",
    description:
      "A responsive website for Nyamatusi, built with React and Tailwind CSS from a Figma design. It walks visitors through the story, activities, wildlife sightings, itineraries, testimonials, and a photo gallery.",
    tags: ["React", "Tailwind CSS","Vite","Figma", "Responsive"],
    liveUrl: "https://nyamatusi-project-eight.vercel.app/",
    codeUrl: "#",
  },
  {
    title: "Software Educational Quiz",
    category: "Frontend",
    image: "/images/projects/quiz.png",
    description:
      "An interactive quiz app for revising software engineering topics, built with HTML, CSS, and TypeScript. It shows one multiple-choice question at a time with a progress bar, then marks the answers at the end and shows a final score with a restart option. It also has a dashboard for quiz history and achievements.",
    tags: ["HTML", "CSS", "TypeScript", "Responsive"],
    liveUrl: "https://mfanelo-knoward-sibanda-quiz-board.vercel.app/",
    codeUrl: "#",
  },
  {
    title: "TelOne Marketing Strategy",
    category: "Design",
    image: "/images/projects/telone.png",
    description:
      "An awareness and campaign strategy for TelOne, designed in Canva and built around the theme “The Future Is Better Together.” It covers market and competitor analysis, SWOT, customer personas, marketing channels, a content calendar, KPIs, and a budget plan, with promotional posters and AI-assisted content.",
    tags: ["Canva", "Pinterest", "AI Tools"],
    liveUrl: "https://canva.link/g7kdxg02msq5kde",
    codeUrl: "#",
  },
  {
    title: "IdleBid App",
    category: "Design",
    image: "/images/projects/idlebid.png",
    description:
      "A local auction and marketplace app designed in Figma, where buyers bid on unused items near them and suppliers list items for sale. The case study covers research, personas, competitor analysis, information architecture, and a UI design system, with live bidding, geolocation, and verified sellers.",
    tags: ["Figma", "Design System", "AI Tools"],
    liveUrl: "https://www.figma.com/design/Y464vsDRCdvIwnVx1AVbOZ/Untitled?node-id=333-95&t=9gOx6LpTpiB2lumg-1",
    codeUrl: "#",
  },
  {
    title: "Office Calculator",
    category: "Frontend",
    image: "/images/projects/calculator.png",
    description:
      "LeoCalc is an office calculator built with HTML, CSS, and JavaScript. It has a clean, phone-sized layout on a 4-by-5 button grid, a blue and white frame with orange and black accent keys, and quick controls for clear, delete, and percentages.",
    tags: ["HTML", "CSS", "JavaScript", "Calculator", "UI Design"],
    liveUrl: "https://mfanelo-knoward-sibanda-js-calculat.vercel.app/",
    codeUrl: "#",
  },
];

export const COPYRIGHT_YEAR = 2026;

// Replace the placeholder text and "#" links with your real details later
export const CERTIFICATES = [
  {
    title: "Introduction to Software Engineering",
    institution: "Coursera : IBM",
    image: "/images/certificates/ibm-software-engineering.png",
    description:
      "Covers the software development life cycle, front-end and back-end development, software architecture and design with UML, and the roles, career paths, and ethics of software engineering.",
    url: "https://coursera.org/share/91b39b4c7c9030cfecd54f81366e214d",
  },
  {
    title: "Crash Course On Python",
    institution: "Coursera : Google",
    image: "/images/certificates/crash-course-on-python.png",
    description:
      "A beginner course on Python fundamentals: writing short scripts to automate tasks, using functions, conditionals, and loops, working with strings, lists, and dictionaries, and creating your own Python objects.",
    url: "https://coursera.org/share/c2d6b1f6227500f2cbd9cee925bb0e0b",
  },
  {
    title: "Product Designer",
    institution: "Uxcel",
    image: "/images/certificates/uxcel-product-design.png",
    description:
      "Interactive product design training that covers wireframing, common design patterns, how AI fits into UX and UI design, and collaborative practices like workshop facilitation and service design.",
    url: "https://app.uxcel.com/certificates/AOO1KPGKKF36?utm_source=share-certificate",
  },
  {
    title: "Ordinary Level",
    institution: "Mabhikwa High School",
    image: "/images/certificates/ordinary.png",
    description:
      "Completed the Zimbabwe Ordinary Level in the Commercial class and passed all 9 of 9 subjects. This was my first national qualification, and it gave me a broad academic foundation before moving on to Advanced Level.",
    url: "#",
  },
  {
    title: "Advanced Level",
    institution: "Mabhikwa High School",
    image: "/images/certificates/advanced.png",
    description:
      "Completed the Zimbabwe Advanced Level in the Commercial class and finished with 10 points. This built on my Ordinary Level results and deepened my understanding of the commercial side of the curriculum..",
    url: "#",
  },

];

export const ABOUT_VIDEO = "/videos/about.mp4";

export const CV_URL = "/cv/Mfanelo-Sibanda-CV.pdf";
export const CV_FILENAME = "Mfanelo-Sibanda-CV.pdf";

// The Hero types these out one after another
export const TYPED_ROLES = [
  "Software Engineer",
  "Full Stack Developer",
  "Product Design Enthusiast",
] as const;

// Placeholder entries: replace with your real journey (newest first).
// type: "work" shows a briefcase icon, "education" shows a graduation cap.
export const JOURNEY: {
  type: "work" | "education";
  title: string;
  place: string;
  dates: string;
  points: string[];
}[] = [
  {
    type: "education",
    title: "Software Engineering Specialisation",
    place: "Painted Dog Conservation · uncommon.org",
    dates: "Sep 2026 – Present",
    points: [
      "Specialising in full stack development with React, Next.js, TypeScript, Node.js, Python, and SQL.",
      "Building real projects, including a multi-page school website, a website for Nyamatusi, an interactive quiz app, and this portfolio.",
    ],
  },
  {
    type: "education",
    title: "Software Engineering Foundations",
    place: "Painted Dog Conservation · uncommon.org",
    dates: "Jul – Aug 2026",
    points: [
      "Built the foundations for software engineering, including core web technologies, Git, and GitHub.",
      "Studied Python web development with Django.",
    ],
  },
  {
    type: "education",
    title: "Digital Marketing",
    place: "Painted Dog Conservation · uncommon.org",
    dates: "May – Jun 2026",
    points: [
      "Learned the basics of digital marketing and campaign planning.",
      "Created an awareness and campaign strategy for TelOne in Canva.",
    ],
  },
  {
    type: "education",
    title: "Product Design",
    place: "Painted Dog Conservation · uncommon.org",
    dates: "Mar – Apr 2026",
    points: [
      "Learned product design fundamentals and worked in Figma.",
      "Designed IdleBid, an auction and marketplace app.",
    ],
  },
];

export const LOCATION = "Lupane, Matabeleland North, Zimbabwe";
 