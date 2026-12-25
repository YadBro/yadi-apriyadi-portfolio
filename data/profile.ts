import type { NavItem, Profile } from "@/types/content";

export const profile: Profile = {
  name: "Yadi Apriyadi",
  firstName: "Yadi",
  headline: "Full-Stack Developer | Web, Mobile & AI-Assisted Development",
  roles: [
    "Full-Stack Developer",
    "Mobile Engineer (React Native & Flutter)",
    "Cloud & AI-Assisted Builder",
  ],
  location: "Cimahi, Indonesia",
  status: "Available for opportunities",
  email: "yadi042003@gmail.com",
  siteUrl: "https://yadi-apriyadi-portfolio.vercel.app",
  cvUrl: "/cv.pdf",
  cvFileName: "CV - YADI APRIYADI v5 - 2026.pdf",
  shortIntro:
    "I build and ship production web apps, cross-platform mobile apps, and internal operational systems — from stakeholder requirements to UAT-ready releases.",
  summary:
    "Full-Stack and Mobile Developer with 3+ years of commercial experience across software houses and logistics businesses. I deliver multi-client projects with React Native, React, Next.js, Vue, Laravel, Node.js, and relational databases — translating non-technical requirements into production software. In 2026 I completed the AWS AI Academy (Dicoding × AWS Scholarship), adding Python, machine learning pipelines, AWS cloud fundamentals, and spec-driven AI-assisted development to my toolkit.",
  stats: [
    { value: 3, suffix: "+", label: "Years Experience" },
    { value: 5, suffix: "+", label: "Commercial Clients" },
    { value: 4, suffix: "", label: "AWS AI Academy Certs" },
  ],
  focus: ["Next.js", "React Native", "Laravel", "Python", "AWS"],
  education: {
    degree: "Bachelor's Degree in Information Systems",
    school: "Universitas Terbuka",
    period: "2024 – Present",
  },
  socials: [
    {
      label: "GitHub",
      href: "https://github.com/yadbro",
      icon: "github",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/yadi-apriyadi",
      icon: "linkedin",
    },
    {
      label: "Email",
      href: "mailto:yadi042003@gmail.com",
      icon: "mail",
    },
  ],
};

export const navItems: NavItem[] = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "certifications", label: "Certs" },
  { id: "contact", label: "Contact" },
];
