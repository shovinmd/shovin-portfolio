import type { AchievementItem, CertificationItem } from "@/types/portfolio";

export const achievements: AchievementItem[] = [
  {
    id: "ijirt-paper",
    title:
      "A Healthcare Application Platform for Integrated Management of Patient Care and Health Services",
    organization:
      "International Journal of Innovative Research in Technology (IJIRT)",
    date: "November 2025",
    category: "Publication",
    identifier: "Vol. 12, Issue 6 · Paper ID: IJIRT187142",
    description:
      "Co-authored peer-published research paper documenting the architecture, role-based workflows and integrated patient-care design behind the Arcular+ healthcare platform.",
    highlight: "Co-Author · Published",
    url: "https://ijirt.org/article?manuscript=187142",
    urlLabel: "Read IJIRT Paper",
  },
  {
    id: "aavishkar",
    title: "Aavishkar — Inter-Collegiate Research Convention",
    organization: "University of Mumbai · Zonal Round",
    date: "2025",
    category: "Convention",
    identifier: "Engineering & Technology (Undergraduate)",
    description:
      "Presented integrated healthcare platform research at the Zonal Round of Aavishkar Inter-Collegiate Research Convention in the Engineering & Technology category.",
    highlight: "Zonal Presenter",
  },
  {
    id: "zephyr-2026",
    title: "Zephyr Hackathon 2026 — Urban Mobility Track",
    organization: "Zephyr Hackathon",
    date: "2026",
    category: "Hackathon",
    identifier: "JunctionSense · AI & ESP32-CAM",
    description:
      "Advanced to Round 2 with JunctionSense, an AI-powered computer vision system for vehicle detection, tracking and traffic-condition analysis at urban road junctions.",
    highlight: "Round 2 Selected",
  },
];

export const certifications: CertificationItem[] = [
  {
    id: "ibm-ai",
    title: "Artificial Intelligence Fundamentals",
    issuer: "IBM SkillsBuild",
    category: "AI",
    credentialType: "Digital Credential",
    summary:
      "Foundational digital credential covering core AI concepts, machine learning workflows, natural language processing and responsible AI practices.",
    url: "https://credly.com/users/shovin-michel-david/",
  },
  {
    id: "gcp-badges",
    title: "Google Cloud Skills Boost Badges",
    issuer: "Google Cloud",
    category: "Cloud",
    credentialType: "9 Verified Skill Badges",
    summary:
      "Hands-on cloud engineering badges spanning serverless compute, APIs, storage, messaging, networking, vision AI and Vertex AI prompt design.",
    badges: [
      "Cloud Vision API",
      "Cloud Functions",
      "API Gateway",
      "Cloud Storage",
      "Dataplex",
      "Pub/Sub",
      "Networking Fundamentals",
      "Prompt Design in Vertex AI",
      "Google Compute",
    ],
    url: "https://credly.com/users/shovin-michel-david/",
  },
  {
    id: "gcp-genai-academy",
    title: "Google Cloud Gen AI Academy",
    issuer: "Google Cloud",
    category: "GenAI",
    credentialType: "Applied Learning Track",
    summary:
      "Applied generative AI program exploring production LLM workflows, image generation, rapid web prototyping and multimodal retrieval pipelines.",
    badges: [
      "Vertex AI",
      "Gemini APIs",
      "Imagen",
      "Streamlit",
      "Multimodal RAG",
    ],
    url: "https://credly.com/users/shovin-michel-david/",
  },
];
