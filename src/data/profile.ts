import type { Profile } from "@/types/portfolio";

export const profile: Profile = {
  name: "Shovin Michel David",
  shortName: "Shovin",
  initials: "SMD",
  tagline: "Building full-stack platforms, AI pipelines & connected IoT hardware.",
  roles: [
    "Software Developer",
    "Full-Stack Engineer",
    "AI & Computer Vision Builder",
    "IoT & ESP32 Prototyper",
  ],
  summary:
    "First-year MCA student and Computer Science graduate with hands-on experience delivering full-stack applications, REST APIs, AI-enabled features and ESP32-based IoT prototypes. Co-author of an IJIRT research publication on an integrated healthcare platform.",
  bio: [
    "I'm Shovin Michel David — a developer who enjoys bridging clean software engineering with intelligent models and physical hardware. Whether I'm architecting role-based REST APIs, wiring a Gemini-powered voice pipeline onto an ESP32 node, or training computer vision detectors for urban mobility, I focus on systems that actually ship and solve real problems.",
    "Through AWIE Technology Studio, I coordinate prototypes end-to-end across firmware, connected cloud services, backend APIs and responsive user interfaces. My academic work spans a B.Sc. in Computer Science (CGPI 8.14) from the University of Mumbai and my ongoing Master of Computer Applications at MVIT, Puducherry.",
    "I'm currently open to entry-level Software Development, Full-Stack Engineering, AI Application and IoT Development roles where I can contribute across the stack and keep pushing the boundary between web, AI and embedded systems.",
  ],
  location: "Puducherry & Mumbai, India",
  availability: "Open to Software, Full-Stack, AI & IoT roles",
  email: "shovinmicheldavid1285@gmail.com",
  phone: "+91 9321923550",
  portrait: "/images/shovin-portrait-upper.png",
  resumeUrl: "/resume/Shovin_Michel_David_Resume.docx",
  resumeFilename: "Shovin_Michel_David_Resume.docx",
  stats: [
    {
      label: "Flagship Prototypes",
      value: "4+",
      detail: "Full-stack, AI, Robotics & IoT",
    },
    {
      label: "Research Paper",
      value: "IJIRT",
      detail: "Vol. 12, Issue 6 · Nov 2025",
    },
    {
      label: "B.Sc. CS CGPI",
      value: "8.14",
      detail: "University of Mumbai",
    },
    {
      label: "Hackathon",
      value: "Round 2",
      detail: "Zephyr Hackathon 2026",
    },
  ],
  languages: [
    { name: "English", level: "Intermediate — Reading, Writing & Speaking" },
    { name: "Hindi", level: "Intermediate — Reading & Speaking" },
    { name: "Tamil", level: "Intermediate — Speaking" },
  ],
  socials: [
    {
      id: "github",
      label: "GitHub",
      href: "https://github.com/shovinmd",
      handle: "@shovinmd",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      href: "https://linkedin.com/in/shovin-michel-david/",
      handle: "shovin-michel-david",
    },
    {
      id: "credly",
      label: "Credly",
      href: "https://credly.com/users/shovin-michel-david/",
      handle: "shovin-michel-david",
    },
    {
      id: "awie",
      label: "AWIE Studio",
      href: "https://awie.in",
      handle: "awie.in",
    },
    {
      id: "email",
      label: "Email",
      href: "mailto:shovinmicheldavid1285@gmail.com",
      handle: "shovinmicheldavid1285@gmail.com",
    },
  ],
  education: [
    {
      id: "mca",
      degree: "Master of Computer Applications (MCA)",
      institution: "Manakula Vinayagar Institute of Technology (MVIT)",
      location: "Puducherry, India",
      period: "2026 – Present",
      status: "First Year",
      highlights: [
        "Deepening foundations in software architecture, distributed systems, AI engineering and applied computing.",
        "Continuing independent hardware, IoT and full-stack product prototyping through AWIE Technology Studio.",
      ],
    },
    {
      id: "bsc-cs",
      degree: "Bachelor of Science in Computer Science",
      institution: "Lords Universal College, University of Mumbai",
      location: "Mumbai, India",
      period: "2023 – 2026",
      score: "CGPI: 8.14",
      status: "Graduated",
      highlights: [
        "Co-authored and published healthcare platform research in IJIRT (Paper ID: IJIRT187142).",
        "Presented healthcare engineering research at Aavishkar Inter-Collegiate Research Convention (Zonal Round).",
      ],
    },
  ],
  experience: [
    {
      id: "awie-studio",
      role: "Founder & Developer",
      organization: "AWIE Technology Studio",
      organizationUrl: "https://awie.in",
      period: "2025 – Present",
      location: "India",
      type: "Founder",
      summary:
        "Independent R&D and prototyping studio developing software, AI and embedded-system concepts — including GEM Buddy, an ESP32-based smart desktop companion.",
      highlights: [
        "Develop software, AI and embedded-system concepts and functional hardware prototypes from ideation to working demo.",
        "Coordinate end-to-end architecture across ESP32 firmware, connected hardware sensors, backend REST/WebSocket services and user-facing interfaces.",
        "Document system designs, iterate on connected-device telemetry and integrate Gemini-powered conversational workflows.",
      ],
      technologies: [
        "ESP32",
        "C/C++",
        "Next.js",
        "Node.js",
        "Firebase",
        "WebSockets",
        "Gemini API",
      ],
    },
    {
      id: "ijirt-research",
      role: "Co-Author & Healthcare Platform Developer",
      organization: "Arcular+ Research Project · IJIRT",
      period: "2025",
      location: "Mumbai, India",
      type: "Research",
      summary:
        "Co-developed and published research on an integrated cross-platform healthcare application uniting patients and service providers.",
      highlights: [
        "Published in the International Journal of Innovative Research in Technology (Vol. 12, Issue 6, November 2025; Paper ID: IJIRT187142).",
        "Presented at Aavishkar Inter-Collegiate Research Convention (Zonal Round, Engineering & Technology UG category).",
        "Engineered role-based workflows covering appointments, digital prescriptions, lab reports, medicine orders and emergency support.",
      ],
      technologies: [
        "Flutter",
        "Dart",
        "Node.js",
        "Express.js",
        "MongoDB Atlas",
        "Firebase Auth",
        "Gemini API",
      ],
    },
  ],
};
