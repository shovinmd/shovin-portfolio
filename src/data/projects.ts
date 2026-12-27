import type { ProjectItem } from "@/types/portfolio";

export const projects: ProjectItem[] = [
  {
    id: "arcular-plus",
    slug: "arcular-plus",
    title: "Arcular+",
    subtitle: "Integrated Healthcare Application Platform",
    category: "Full-Stack",
    year: "2025",
    status: "Published · IJIRT",
    featured: true,
    badge: "Research Publication",
    summary:
      "A cross-platform healthcare application unifying patients and service providers through role-based workflows, digital health records, emergency support and a Gemini-powered healthcare assistant.",
    problem:
      "Patients often juggle disconnected apps and paper records for appointments, prescriptions, lab results and pharmacy orders, delaying care during emergencies.",
    architecture:
      "Flutter client authenticated via Firebase Authentication and Messaging, backed by Node.js/Express.js REST APIs on MongoDB Atlas with Google Maps services and Gemini API integration.",
    highlights: [
      "Role-based workflows for both patients and healthcare service providers.",
      "End-to-end appointment booking, digital prescriptions, lab report sharing and medicine orders.",
      "Digital health identity, patient records and rapid emergency support modules.",
      "Integrated Gemini-powered healthcare assistant with Firebase messaging and Google Maps.",
    ],
    metrics: [
      { label: "Publication", value: "IJIRT187142" },
      { label: "Convention", value: "Aavishkar Zonal" },
      { label: "Stack Layers", value: "Mobile · API · AI" },
    ],
    technologies: [
      "Flutter",
      "Dart",
      "Firebase Auth",
      "Node.js",
      "Express.js",
      "MongoDB Atlas",
      "Gemini API",
      "Google Maps",
    ],
    image: "/images/projects/arcular-plus.svg",
    githubUrl:
      "https://github.com/shovinmd/Arcular-Plus-A-Unified-Healthcare-Ecosystem",
    paperUrl: "https://ijirt.org/article?manuscript=187142",
    relatedRepos: [
      {
        label: "Backend API",
        url: "https://github.com/shovinmd/arcular-plus-backend",
      },
      {
        label: "Web Portal",
        url: "https://github.com/shovinmd/ArcularPluse-A-Unified-Healthcare-Ecosystem-Website",
      },
      {
        label: "Staff App",
        url: "https://github.com/shovinmd/arcular-plus-Staffs",
      },
    ],
  },
  {
    id: "lac-r",
    slug: "lac-r",
    title: "LAC-R",
    subtitle: "Live Automated Cognition Robot",
    category: "IoT & Robotics",
    year: "2025",
    status: "Working Prototype",
    featured: true,
    badge: "Multi-Node Robotics",
    summary:
      "A multi-node autonomous robot coordinated by a master ESP32, combining real-time sensing, expressive display, speech-to-text/Gemini/TTS voice interaction and adaptive motion control.",
    problem:
      "Single-microcontroller hobby robots quickly hit I/O and latency bottlenecks when combining navigation sensors, displays and conversational AI.",
    architecture:
      "Master ESP32 orchestrates distributed subsystem nodes over ESP-NOW, Wi-Fi and UART, bridging edge robotics to a Whisper STT → Gemini reasoning → Text-to-Speech voice pipeline.",
    highlights: [
      "Distributed multi-node architecture coordinated by a master ESP32 controller.",
      "End-to-end voice interaction pipeline using Whisper, Gemini processing and TTS.",
      "Four operating modes: autonomous movement, obstacle avoidance, line following and manual control.",
      "Reliable inter-node communication via ESP-NOW, Wi-Fi and UART.",
    ],
    metrics: [
      { label: "Drive Modes", value: "4 Modes" },
      { label: "Comms", value: "ESP-NOW / UART" },
      { label: "AI Pipeline", value: "STT → LLM → TTS" },
    ],
    technologies: [
      "ESP32",
      "Arduino",
      "ESP-NOW",
      "Wi-Fi",
      "UART",
      "Gemini",
      "Whisper",
      "Text-to-Speech",
    ],
    image: "/images/projects/lac-r.svg",
    githubUrl: "https://github.com/shovinmd/LAC-R-Version-1.0",
    relatedRepos: [
      {
        label: "LAC-R Backend",
        url: "https://github.com/shovinmd/LAC-R-Backend",
      },
      {
        label: "LAC-R Web",
        url: "https://github.com/shovinmd/LAC-R-Web",
      },
    ],
  },
  {
    id: "gem-buddy",
    slug: "gem-buddy",
    title: "GEM Buddy",
    subtitle: "Smart Desktop Companion · AWIE Studio",
    category: "IoT & Robotics",
    year: "2025 – Present",
    status: "Active Development",
    featured: true,
    badge: "AWIE Flagship",
    summary:
      "An interactive ESP32-based desktop companion featuring expressive OLED animations, capacitive touch, ambient-light sensing, LED feedback and real-time cloud alerts via Firebase and WebSockets.",
    problem:
      "Desktop status tools are usually trapped inside browser tabs instead of offering calm, glanceable physical presence with responsive feedback.",
    architecture:
      "ESP32 running C/C++ firmware drives an OLED expression engine, capacitive touch input, LDR ambient sensor and status LEDs, synced over WebSockets and Firebase to a companion app.",
    highlights: [
      "Expressive OLED face states reacting dynamically to user interaction and device status.",
      "Capacitive touch controls, LED visual feedback and LDR ambient-light adaptation.",
      "Connected-device telemetry for live alerts, status updates and companion app integration.",
      "Developed end-to-end under AWIE Technology Studio across hardware, firmware and cloud.",
    ],
    metrics: [
      { label: "Studio", value: "AWIE Tech" },
      { label: "Sync", value: "WebSockets" },
      { label: "Core", value: "ESP32 + OLED" },
    ],
    technologies: [
      "ESP32",
      "C/C++",
      "OLED",
      "Capacitive Touch",
      "LEDs",
      "LDR",
      "Firebase",
      "WebSockets",
    ],
    image: "/images/projects/gem-buddy.svg",
    githubUrl:
      "https://github.com/shovinmd/Design-and-Development-of-Gem-Buddy-An-ESP32-Based-Smart-Desktop-Companion",
    liveUrl: "https://design-and-development-of-gem-buddy.vercel.app",
    relatedRepos: [
      {
        label: "Mini-Gem v1.0",
        url: "https://github.com/shovinmd/Mini-Gem-v1.0",
      },
    ],
  },
  {
    id: "junction-sense",
    slug: "junction-sense",
    title: "JunctionSense",
    subtitle: "AI-Powered Urban Junction Monitoring",
    category: "AI & CV",
    year: "2026",
    status: "Zephyr Hackathon · Round 2",
    featured: true,
    badge: "Hackathon Finalist Path",
    summary:
      "A computer-vision prototype built for urban mobility that performs real-time vehicle detection, multi-object tracking and traffic-condition analysis from ESP32-CAM road junction feeds.",
    problem:
      "Manual traffic monitoring and fixed signal timers struggle to adapt to sudden urban junction congestion without affordable camera-edge analytics.",
    architecture:
      "ESP32-CAM streams junction video into a Python inference pipeline powered by YOLO, OpenCV and PyTorch to detect, track and analyze live traffic density.",
    highlights: [
      "Real-time vehicle detection, tracking and traffic-condition analysis at road junctions.",
      "Selected for Round 2 of Zephyr Hackathon 2026 under the Urban Mobility problem statement.",
      "Designed for low-cost ESP32-CAM deployment paired with PyTorch/YOLO inference.",
    ],
    metrics: [
      { label: "Recognition", value: "Zephyr Rd 2" },
      { label: "Vision", value: "YOLO + OpenCV" },
      { label: "Edge Cam", value: "ESP32-CAM" },
    ],
    technologies: [
      "Python",
      "YOLO",
      "OpenCV",
      "PyTorch",
      "ESP32-CAM",
    ],
    image: "/images/projects/junction-sense.svg",
    githubUrl: "https://github.com/shovinmd",
  },
];

export const projectCategories = [
  "All",
  "Full-Stack",
  "AI & CV",
  "IoT & Robotics",
] as const;
