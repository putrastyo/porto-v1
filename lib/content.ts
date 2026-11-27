import type {
  Achievement,
  ExperienceItem,
  NavLink,
  Profile,
  Project,
  StackGroup,
} from "./types";

export const navLinks: NavLink[] = [
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Stack", href: "#stack" },
  { label: "Achievements", href: "#achievements" },
];

export const contactLink: NavLink = { label: "Contact", href: "#contact" };

export const profile: Profile = {
  name: "Putra Setyonugroho",
  title: "Software Engineering Student · Backend & DevOps Engineer",
  location: "North Jakarta, Indonesia",
  email: "me.putrasetyo@gmail.com",
  cv: "/putra-setyonugroho-cv.pdf",
  headline: ["Hi, I'm Putra Setyonugroho"],
  intro:
    "A Software Engineer focused on building scalable backend systems, reliable infrastructure, and AI-powered applications. I turn complex ideas into practical solutions through thoughtful architecture, robust APIs, and production-ready engineering.",
  education: {
    school: "IPB University",
    program: "D4 Teknologi Rekayasa Perangkat Lunak",
    period: "2024 - Present",
  },
  links: {
    github: "https://github.com/putrastyo",
    linkedin: "https://linkedin.com/in/putrasetyo",
    email: "mailto:me.putrasetyo@gmail.com",
  },
};

export const experience: ExperienceItem[] = [
  {
    company: "Gravix",
    role: "WordPress & Shopify Developer",
    period: "Jan 2026 - Aug 2026",
    summary:
      "Agency work on production WordPress and Shopify storefronts, from theme engineering to performance and deployment.",
    highlights: [
      "Build and customize advanced WordPress sites with custom themes, plugins, and performance work.",
      "Develop Shopify storefronts with Liquid templating and third-party app integrations.",
      "Implement e-commerce features: dynamic product filtering, checkout enhancements, and conversion-focused UI.",
      "Integrate payment, analytics, and marketing APIs, then optimize Core Web Vitals.",
      "Manage staging and production environments, deployments, technical SEO, and cross-browser issues.",
    ],
    stack: ["WordPress", "Shopify", "Liquid", "PHP", "JavaScript"],
  },
  {
    company: "DosDev",
    role: "Backend Engineer",
    period: "Jan 2025 - Jun 2025",
    summary:
      "Backend for a clinic consultation and management platform with multi-role workflows and digital payments.",
    highlights: [
      "Built a clinic platform covering online appointments, consultation, and digital payments.",
      "Designed role-based dashboards for superadmin, doctor, patient, and staff.",
      "Implemented health calculations (BMI, calories) and geolocation-based clinic search.",
      "Secured endpoints with JWT authentication, middleware, and role-based authorization.",
      "Structured the backend in layers for maintainability and clear data relationships.",
    ],
    stack: ["Laravel", "MySQL", "JWT", "REST APIs", "Geolocation"],
  },
  {
    company: "PT Gianira Digital Solusi",
    role: "Fullstack & DevOps Engineer",
    period: "Aug 2024 - Jan 2025",
    summary:
      "A school management system spanning nine services, five databases, and two frontend applications.",
    highlights: [
      "Built a school management system across nine services, five MySQL databases, and two frontends.",
      "Implemented microservices for authentication, teachers, academics, payments, and notifications.",
      "Integrated an AI-based academic recommendation engine and the Razorpay payment gateway.",
      "Handled complex CRUD operations and data relationships across services.",
      "Contributed to deployment, cloud hosting management, and CI/CD.",
    ],
    stack: ["Microservices", "MySQL", "Razorpay", "Docker", "CI/CD"],
  },
];

export const projects: Project[] = [
  {
    slug: "sibajawa",
    index: "01",
    name: "Sibajawa",
    tagline: "Flood vulnerability mapping and evacuation routing.",
    context: "Academic project",
    role: "Backend & GIS Developer",
    description:
      "A WebGIS for visualizing flood vulnerability and planning evacuation routes, built on a spatial database and a geospatial processing pipeline.",
    challenge:
      "Processing large geospatial datasets into structured spatial data, designing efficient spatial queries for flood vulnerability analysis, and building backend services to support evacuation route calculations.",
    contribution:
      "Designed and managed spatial data models in PostgreSQL/PostGIS, prepared and validated geographic datasets using QGIS, and developed FastAPI endpoints for spatial analysis, flood-risk queries, and evacuation routing using road network data.",
    stack: [
      "Next.js",
      "TypeScript",
      "FastAPI",
      "PostgreSQL",
      "PostGIS",
      "Leaflet",
      "QGIS",
    ],
    links: [
      { label: "GitHub", href: "https://github.com/bejir-orgz/bejir.git" },
      { label: "Website", href: "https://sibajawa.vercel.app/" },
    ],
  },
  {
    slug: "clinico",
    index: "02",
    name: "Clinico",
    tagline: "Clinic operations, appointments, and payments in one platform.",
    context: "DosDev · 2025",
    role: "Backend Engineer",
    description:
      "A healthcare management platform covering online appointments, consultation, digital payments, queueing, and role-specific dashboards.",
    challenge:
      "Coordinating four roles and their permissions across scheduling, queueing, and payment flows without leaking access between them.",
    contribution:
      "Designed the layered backend and relational schema, implemented JWT authentication and role-based authorization, and built appointment, queue, and payment endpoints with health calculations and geolocation search.",
    stack: ["Laravel", "MySQL", "JWT", "REST APIs"],
    links: [{ label: "Website", href: "https://clinico.site/" }],
  },
  {
    slug: "sentiment-pipeline",
    index: "03",
    name: "Sentiment Analysis Pipeline",
    tagline: "Collecting and classifying Indonesian social media sentiment.",
    context: "Academic project",
    role: "Data pipeline & backend",
    description:
      "An end-to-end pipeline that collects Indonesian social media text, processes it, and classifies sentiment for downstream analysis.",
    challenge:
      "Handling noisy, informal Indonesian text at volume while keeping the pipeline reproducible and the results queryable.",
    contribution:
      "Built collection and preprocessing stages in Python, used IndoBERT for sentiment classification, and stored processed results in PostgreSQL for analysis.",
    stack: [
      "Python",
      "Hadoop",
      "IndoBERT",
      "NLP",
      "PostgreSQL",
      "Data processing",
    ],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/putrastyo/sentimen_analyze_hdfs.git",
      },
    ],
  },
  {
    slug: "mps-online",
    index: "04",
    name: "MPSOnline",
    tagline: "A multi-service school management system.",
    context: "Gianira Digital Solusi · 2024 - 2025",
    role: "Fullstack & DevOps Engineer",
    description:
      "A school management system spanning academic, teacher, payment, and notification workflows across nine services.",
    challenge:
      "Keeping nine services and five databases consistent across two frontend applications while shipping continuously.",
    contribution:
      "Implemented core microservices and cross-service CRUD, integrated Razorpay payments and an AI recommendation engine, and supported deployment, cloud hosting, and CI/CD.",
    stack: ["Laravel", "MySQL", "Microservices", "Razorpay", "Docker", "CI/CD"],
    links: [],
  },
];

export const stack: StackGroup[] = [
  {
    category: "Languages",
    items: ["Go", "JavaScript", "TypeScript", "PHP", "Python"],
  },
  {
    category: "Backend",
    items: ["Laravel", "Gin", "NestJS", "Express"],
  },
  {
    category: "Frontend",
    items: ["React", "Next.js", "Vue"],
  },
  {
    category: "Database",
    items: ["PostgreSQL", "MySQL", "MongoDB", "Redis"],
  },
  {
    category: "DevOps & Infrastructure",
    items: ["Docker", "GitHub Actions", "NGINX", "Linux", "Kubernetes"],
  },
];

export const achievements: Achievement[] = [
  {
    year: "2026",
    result: "1st Place",
    competition: "Nusantara Website Competition",
    organizer: "Media Cloud",
  },
  {
    year: "2025",
    result: "1st Place",
    competition: "Website Competition",
    organizer: "Universitas Muhammadiyah Surakarta",
  },
  {
    year: "2024",
    result: "Top 5 Finalist",
    competition: "Competitive Programming",
    organizer: "Agriinformatic",
  },
  {
    year: "2024",
    result: "3rd Place",
    competition: "Programming Competition",
    organizer: "Universitas Lampung",
  },
  {
    year: "2023",
    result: "1st Place",
    competition: "Student Competency Competition - City Level",
    organizer: "Kemendikbud",
  },
  {
    year: "2023",
    result: "3rd Place",
    competition: "Student Competency Competition - Provincial Level",
    organizer: "Kemendikbud",
  },
  {
    year: "2022",
    result: "Consolation 1st Place",
    competition: "Student Competency Competition - Provincial Level",
    organizer: "Kemendikbud",
  },
  {
    year: "2022",
    result: "1st Place",
    competition: "Student Competency Competition - City Level",
    organizer: "Kemendikbud",
  },
  {
    year: "2022",
    result: "Best Category - Technology Innovation",
    competition: "Satuasa Student Award",
    organizer: "",
  },
  {
    year: "2022",
    result: "3rd Place",
    competition: "Governor's Cup - Satuasa Student Award",
    organizer: "",
  },
];
