import type { SkillCategory } from "@/types/portfolio";

export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    title: "Programming Languages",
    description: "Core languages for systems, mobile, web and AI prototyping.",
    accent: "#39ff14",
    skills: [
      { name: "Python", level: 90, tag: "AI & Backend" },
      { name: "JavaScript / TypeScript", level: 88, tag: "Full-Stack" },
      { name: "Dart", level: 84, tag: "Flutter Mobile" },
      { name: "C / C++", level: 82, tag: "ESP32 Firmware" },
      { name: "Java", level: 78, tag: "OOP & Core CS" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend & Mobile",
    description: "Responsive interfaces and cross-platform mobile applications.",
    accent: "#00ff88",
    skills: [
      { name: "Next.js & React", level: 86, tag: "App Router" },
      { name: "Flutter", level: 85, tag: "Cross-Platform" },
      { name: "Tailwind CSS", level: 88, tag: "Design Systems" },
      { name: "HTML5 / CSS3", level: 92, tag: "Semantic UI" },
      { name: "Framer Motion & GSAP", level: 80, tag: "Motion" },
    ],
  },
  {
    id: "backend",
    title: "Backend & APIs",
    description: "Scalable REST services and real-time communication layers.",
    accent: "#39ff14",
    skills: [
      { name: "Node.js", level: 86, tag: "Runtime" },
      { name: "Express.js", level: 85, tag: "REST APIs" },
      { name: "REST API Design", level: 88, tag: "Role-Based" },
      { name: "WebSockets", level: 82, tag: "Real-Time IoT" },
    ],
  },
  {
    id: "cloud",
    title: "Databases & Cloud",
    description: "Data persistence, auth, messaging and Google Cloud services.",
    accent: "#00ffaa",
    skills: [
      { name: "MongoDB & Atlas", level: 86, tag: "NoSQL" },
      { name: "Firebase", level: 88, tag: "Auth & RTDB" },
      { name: "Google Cloud Platform", level: 80, tag: "Cloud Boost" },
      { name: "MySQL", level: 78, tag: "Relational" },
    ],
  },
  {
    id: "ai",
    title: "AI & Computer Vision",
    description: "Multimodal LLMs, speech pipelines and real-time object detection.",
    accent: "#5cff3d",
    skills: [
      { name: "Gemini API & Vertex AI", level: 88, tag: "GenAI" },
      { name: "YOLO & OpenCV", level: 84, tag: "Vision" },
      { name: "PyTorch", level: 78, tag: "Deep Learning" },
      { name: "Whisper (STT) & TTS", level: 82, tag: "Voice Pipeline" },
    ],
  },
  {
    id: "iot",
    title: "Embedded Systems & Tools",
    description: "Multi-node microcontrollers, sensors and modern dev tooling.",
    accent: "#39ff14",
    skills: [
      { name: "ESP32 & Arduino", level: 88, tag: "Hardware" },
      { name: "ESP-NOW & UART", level: 84, tag: "Protocols" },
      { name: "Git & GitHub", level: 90, tag: "Version Control" },
      { name: "Postman / VS Code / Android Studio", level: 88, tag: "Workflow" },
    ],
  },
];

export const skillFilterTabs = [
  { id: "all", label: "All Stack" },
  { id: "languages", label: "Languages" },
  { id: "frontend", label: "Frontend & Mobile" },
  { id: "backend", label: "Backend" },
  { id: "cloud", label: "Cloud & DB" },
  { id: "ai", label: "AI & Vision" },
  { id: "iot", label: "IoT & Tools" },
] as const;
