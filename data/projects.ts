import type { Project, ProjectCategory } from "@/types/content";

export const projectFilters: ("All" | ProjectCategory)[] = [
  "All",
  "Commercial",
  "Open Source",
  "Archive",
];

export const projects: Project[] = [
  {
    id: "tlx",
    title: "TLX",
    category: "Commercial",
    client: "PT Dokumen Paket Ekspres",
    summary:
      "Internal operational platform and CMS supporting daily courier and logistics workflows.",
    problem:
      "A fast-moving logistics business needed better operational tracking and administrative efficiency across its daily courier workflows without an in-house technology team.",
    role: "Full-Stack Developer gathered requirements with the business owner and operational staff, then designed, built, and maintained features end to end.",
    stack: [
      "Laravel",
      "PHP",
      "Filament",
      "Livewire",
      "Alpine.js",
      "Tailwind CSS",
      "PostgreSQL",
      "MySQL",
    ],
    outcomes: [
      "Shipped new features, bug fixes, and continuous improvements to the CMS and internal tools.",
      "Turned workflow bottlenecks reported by non-technical staff into practical software solutions.",
      "Owned internal software initiatives end to end inside a non-technology organization.",
    ],
    links: [{ label: "tlx.co.id", href: "https://tlx.co.id/" }],
    image: {
      src: "/assets/images/portfolio/tlx.jpg",
      width: 2560,
      height: 1097,
      alt: "TLX brand artwork",
      fit: "contain",
      background: "bg-zinc-950",
    },
  },
  {
    id: "jrku-partner",
    title: "JRku Partner",
    category: "Commercial",
    client: "PT Jasa Raharja · via PT GITS Indonesia",
    summary:
      "Partner dashboard for PT Jasa Raharja's JRku ecosystem, built to client specifications.",
    problem:
      "PT Jasa Raharja needed a responsive partner-facing dashboard whose UI matched detailed client specifications.",
    role: "Freelance Frontend Developer engineered frontend modules, new features, bug fixes, and improvements.",
    stack: [
      "Next.js",
      "React",
      "JavaScript",
      "Formik",
      "Tailwind CSS",
      "Material Tailwind",
      "Nanostores",
      "Axios",
    ],
    outcomes: [
      "Delivered responsive UI modules aligned with client specifications.",
      "Implemented new dashboard features and resolved reported bugs.",
      "Improved existing screens and form flows for partner users.",
    ],
    links: [
      {
        label: "jrku-app.jasaraharja.co.id",
        href: "https://jrku-app.jasaraharja.co.id/partner",
      },
    ],
    image: {
      src: "/assets/images/portfolio/jrku-ifg-logo.svg",
      width: 184,
      height: 64,
      alt: "JRku Partner brand mark",
      fit: "contain",
      background: "bg-zinc-950",
      unoptimized: true,
    },
  },
  {
    id: "jiep",
    title: "JIEP & PPID JIEP",
    category: "Commercial",
    client: "PT JIEP · via PT Millenia Solusi Informatika",
    summary:
      "Rebuilt PT JIEP's corporate website and its public information portal (PPID) as modern Nuxt 3 sites.",
    problem:
      "PT JIEP's main corporate site and its PPID public information portal needed to be rebuilt into fresh, modern websites.",
    role: "Frontend Developer rebuilt every page element of both sites with Vue 3 and Nuxt 3.",
    stack: [
      "Vue 3",
      "Nuxt 3",
      "JavaScript",
      "Pinia",
      "TanStack Query",
      "Bootstrap",
    ],
    outcomes: [
      "Rebuilt each element of both websites with a modern component architecture.",
      "Two production websites live for the client.",
      "Server-state caching with TanStack Query and global state with Pinia.",
    ],
    links: [
      { label: "jiep.co.id", href: "https://jiep.co.id/" },
      { label: "ppid.jiep.co.id", href: "https://ppid.jiep.co.id/" },
    ],
    image: {
      src: "/assets/images/portfolio/logo-jiep.png",
      width: 284,
      height: 178,
      alt: "JIEP brand mark",
      fit: "contain",
      background: "bg-white",
    },
  },
  {
    id: "jiep-record-center",
    title: "JIEP Record Center",
    category: "Commercial",
    client: "PT JIEP · via PT Millenia Solusi Informatika",
    summary:
      "Records-management admin and customer portals feature development and debugging.",
    problem:
      "The Record Center admin and customer portals needed new records workflows and ongoing stabilization.",
    role: "Frontend Developer built features such as Pemusnahan (records destruction) and Otorisasi (authorization), plus debugging.",
    stack: ["Vue 2", "JavaScript", "Vuelidate", "Bootstrap", "Axios"],
    outcomes: [
      "Delivered the Pemusnahan and Otorisasi feature flows.",
      "Debugged and stabilized existing admin and customer screens.",
      "Form validation with Vuelidate across data-entry workflows.",
    ],
    links: [
      { label: "Admin portal", href: "https://recordcenter.jiep.co.id" },
      { label: "Customer portal", href: "https://internal-rc.jiep.co.id" },
    ],
    image: {
      src: "/assets/images/portfolio/logo-jiep.png",
      width: 284,
      height: 178,
      alt: "JIEP Record Center brand mark",
      fit: "contain",
      background: "bg-white",
    },
  },
  {
    id: "pintaredu",
    title: "PintarEdu LMS & Mobile",
    category: "Commercial",
    client: "PintarEdu",
    summary:
      "Learning management system for schools web V1 maintenance, V2 rebuild, and a React Native mobile app.",
    problem:
      "PintarEdu needed its V1 LMS maintained, its student portal rebuilt as a V2 with more features, and a mobile app for students.",
    role: "Web & Mobile Developer maintained the React V1, rebuilt the student portal in Nuxt 3, and built the React Native app.",
    stack: [
      "React",
      "Redux",
      "Vue 3",
      "Nuxt 3",
      "Vuelidate",
      "TanStack Query",
      "React Native",
      "Bootstrap",
    ],
    outcomes: [
      "LMS V1: features, bug fixes, and improvements (maintenance).",
      "Student portal rebuilt to V2 with additional features.",
      "Mobile app published on Google Play for LMS students.",
    ],
    links: [
      { label: "LMS", href: "https://lms.pintaredu.id/" },
      { label: "Student portal", href: "https://siswa.pintaredu.id/" },
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.pintaredu.lms&hl=id",
      },
    ],
    image: {
      src: "/assets/images/portfolio/pintar-edu.png",
      width: 768,
      height: 218,
      alt: "PintarEdu brand mark",
      fit: "contain",
      background: "bg-white",
    },
  },
  {
    id: "pnm",
    title: "PNM CMS",
    category: "Commercial",
    client: "PT Permodalan Nasional Madani",
    summary:
      "Content management for PNM's corporate website features, fixes, and improvements.",
    problem:
      "PNM's corporate website CMS needed new features and ongoing quality improvements.",
    role: "Frontend Developer new features, bug fixing, and improvements on the Next.js CMS.",
    stack: ["Next.js", "React", "JavaScript", "Tailwind CSS"],
    outcomes: [
      "Implemented new CMS features.",
      "Resolved bugs and improved existing pages.",
    ],
    links: [{ label: "pnm.co.id", href: "https://www.pnm.co.id/" }],
    image: {
      src: "/assets/images/portfolio/pnm.png",
      width: 1280,
      height: 521,
      alt: "PNM brand artwork",
      fit: "contain",
      background: "bg-white",
    },
  },
  {
    id: "exposql-queries",
    title: "exposql-queries",
    category: "Open Source",
    client: "npm package",
    summary:
      "My first npm package an Eloquent-style query module for PostgreSQL in Express.js.",
    problem:
      "Writing raw PostgreSQL queries in Express.js felt verbose compared to Laravel's Eloquent ORM.",
    role: "Author & maintainer designed the API, implemented it, and published it to npm.",
    stack: ["JavaScript", "Node.js", "Express.js", "PostgreSQL"],
    outcomes: [
      "Published and publicly available on the npm registry.",
      "Chainable, Eloquent-inspired query API for Express.js projects.",
    ],
    links: [
      {
        label: "npm",
        href: "https://www.npmjs.com/package/expostsql-queries",
      },
    ],
    image: {
      src: "/assets/images/portfolio/npm.png",
      width: 695,
      height: 391,
      alt: "exposql-queries package page on npm",
      fit: "cover",
    },
  },
  {
    id: "waysbeans",
    title: "Waysbeans",
    category: "Archive",
    client: "Dumbways.id bootcamp",
    summary:
      "Full-stack e-commerce web app built during the Dumbways.id bootcamp.",
    problem:
      "Bootcamp capstone: build a complete coffee e-commerce experience with real-time features.",
    role: "Full-Stack Developer (bootcamp task).",
    stack: ["React", "Express.js", "Node.js", "Socket.IO", "Axios"],
    outcomes: [
      "End-to-end e-commerce flow with real-time chat via Socket.IO.",
      "Deployed live on Netlify.",
    ],
    links: [
      { label: "Live demo", href: "https://waysbeans-by-yadi.netlify.app/" },
    ],
    image: {
      src: "/assets/images/portfolio/waysbeans.png",
      width: 945,
      height: 531,
      alt: "Waysbeans e-commerce homepage",
      fit: "cover",
    },
  },
  {
    id: "dumbways-mobile",
    title: "Dumbways Mobile App",
    category: "Archive",
    client: "Dumbways.id bootcamp",
    summary: "React Native mobile app built as a Dumbways.id bootcamp task.",
    problem:
      "Bootcamp task: build a cross-platform mobile app consuming a REST API.",
    role: "Mobile Developer (bootcamp task).",
    stack: ["React Native", "JavaScript", "Axios"],
    outcomes: ["Cross-platform mobile app integrated with a REST API."],
    links: [
      {
        label: "Demo video",
        href: "https://drive.google.com/file/d/1RiIW9FKMNFHVo1swDvKwzgGLedmkT4YB/view?usp=sharing",
      },
    ],
    image: {
      src: "/assets/images/portfolio/mobile-app.png",
      width: 1280,
      height: 720,
      alt: "Dumbways mobile app screens",
      fit: "cover",
    },
  },
  {
    id: "jewel",
    title: "Jewel Landing Page",
    category: "Archive",
    client: "freeCodeCamp challenge",
    summary:
      "Framework-free responsive landing page from the freeCodeCamp Responsive Web Design track.",
    problem:
      "freeCodeCamp challenge: build a responsive landing page without any framework.",
    role: "Frontend Developer (static task).",
    stack: ["HTML", "CSS", "JavaScript"],
    outcomes: [
      "Passed the freeCodeCamp test suite with added custom sections.",
    ],
    links: [
      { label: "CodePen", href: "https://codepen.io/yadbro/full/ExQarJx" },
    ],
    image: {
      src: "/assets/images/portfolio/jewel.jpg",
      width: 800,
      height: 450,
      alt: "Jewel landing page",
      fit: "cover",
    },
  },
  {
    id: "technical-document",
    title: "Technical Document Page",
    category: "Archive",
    client: "freeCodeCamp challenge",
    summary:
      "Framework-free technical documentation page from the freeCodeCamp Responsive Web Design track.",
    problem:
      "freeCodeCamp challenge: build a technical documentation page without any framework.",
    role: "Frontend Developer (static task).",
    stack: ["HTML", "CSS", "JavaScript"],
    outcomes: [
      "Responsive documentation layout passing the freeCodeCamp tests.",
    ],
    links: [
      { label: "CodePen", href: "https://codepen.io/yadbro/full/NWyPyMY" },
    ],
    image: {
      src: "/assets/images/portfolio/css-layout.png",
      width: 1268,
      height: 713,
      alt: "Technical documentation page layout",
      fit: "cover",
    },
  },
];
