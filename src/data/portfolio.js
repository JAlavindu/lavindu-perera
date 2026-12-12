// Single source of truth for portfolio content. Keep in sync with the CV
// (public/Lavindu Perera resume.pdf).

// Project images are resolved by filename so a missing screenshot falls back
// to a placeholder instead of breaking the build.
const projectImageFiles = import.meta.glob(
  "../assets/projectImages/*.{png,jpg,jpeg,webp}",
  { eager: true, import: "default" }
);

const projectImage = (fileName) =>
  projectImageFiles[`../assets/projectImages/${fileName}`] ?? null;

export const profile = {
  name: "Lavindu Perera",
  title: "Software Engineer · Full-Stack",
  stack: "Java, Spring Boot, Angular, React",
  location: "Colombo, Sri Lanka",
  email: "lavi156perera@gmail.com",
  phone: "+94 71 901 2156",
  github: "https://github.com/JAlavindu",
  linkedin: "https://www.linkedin.com/in/lavindu-perera/",
  resumeUrl: "/Lavindu Perera resume.pdf",
  availability: "Open to opportunities",
  summary: [
    "A curious and consistent learner with the courage to turn science into solutions. Grounded in physics and driven by technology, I'm an engineering enthusiast who believes innovation should serve a purpose beyond itself: the betterment of humanity.",
    "I approach problems with an analytical mind and an entrepreneurial spirit. Whether leading a team, organizing a community event, or building something new, I bring initiative, resilience, and a genuine drive to create technology that matters.",
  ],
};

export const skills = [
  {
    group: "Languages",
    items: ["Java", "TypeScript", "JavaScript", "Python", "SQL", "C"],
  },
  {
    group: "Frontend",
    items: ["Angular", "React", "Next.js", "Redux", "Tailwind CSS", "HTML/CSS"],
  },
  {
    group: "Backend",
    items: [
      "Spring Boot",
      "Spring Security",
      "REST APIs",
      "Node.js",
      "Express",
      "FastAPI",
      "Microservices",
      "JasperReports",
    ],
  },
  {
    group: "Databases",
    items: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Firebase", "Supabase"],
  },
  {
    group: "DevOps & Cloud",
    items: [
      "Linux",
      "Git",
      "Docker",
      "Jenkins",
      "Bitbucket Pipelines",
      "GitHub Actions",
      "Kubernetes",
      "Terraform",
      "Ansible",
      "Netlify",
      "AWS",
      "GCP",
    ],
  },
  {
    group: "AI/ML",
    items: ["PyTorch", "TensorFlow", "OpenAI API", "Gemini API", "Pinecone"],
  },
  {
    group: "Testing & Tools",
    items: ["Selenium", "Vitest", "Postman", "Sentry", "Agile/Scrum"],
  },
];

export const experience = [
  {
    role: "Software Engineering Intern (Full-Stack)",
    company: "Epic Lanka (Pvt) Ltd",
    location: "Colombo",
    period: "Dec 2025 – Present",
    groups: [
      {
        name: "Sri Lanka Tea Board: Tea Value Chain System",
        points: [
          "Built 22 admin reports with JasperReports (iReport) covering tea lands, production, subsidies, exports, brokers, dealers and warehouses, each with PDF and Excel export and a paginated Angular view.",
          "Wrote the MySQL queries behind these reports, joining data across the system's admin and self-service databases.",
          "Fixed bugs in the registration and renewal flows for brokers, warehouses, factories, packers and exporters, across the Angular front ends and Spring Boot microservices (service-to-service calls via RestTemplate).",
        ],
      },
      {
        name: "Epic Green ERP",
        points: [
          "Built OAuth 2.0 and JWT login and product price history for Epic's in-house ERP (a Spring Boot and Angular monolith).",
          "Wrote MySQL queries to present business data in Angular data tables.",
        ],
      },
      {
        name: "ERMS: Resource Management",
        points: [
          "Added product teams and effort, working-hours and BA reports to Epic's internal resource management system.",
        ],
      },
      {
        name: "Releases",
        points: [
          "Prepared QA and UAT releases, running builds and deployments through Jenkins and Bitbucket Pipelines.",
        ],
      },
    ],
    technologies: [
      "Java",
      "Spring Boot",
      "Angular",
      "MySQL",
      "JasperReports",
      "OAuth 2.0 / JWT",
      "Jenkins",
      "Bitbucket Pipelines",
    ],
  },
];

export const projects = [
  {
    id: "supplypulse",
    featured: true,
    tags: ["Full-Stack", "AI"],
    caseStudy: {
      problem:
        "Signs that a supplier is in trouble are scattered across the web, so teams often find out too late to act.",
      role: "Team project. I built the AI scoring pipeline and the scan job queue, built most of the Next.js front end, and set up CI, tests and monitoring.",
      architecture: [
        "Next.js and TypeScript app on Supabase (PostgreSQL), with Stripe billing.",
        "AI pipeline: web search, then an LLM (OpenAI/Gemini) extracts risk signals and produces a 0 to 100 score, a trend and recommendations.",
        "Scans run from a Postgres job queue: workers claim jobs with SKIP LOCKED, retry with backoff, and are scheduled by plan tier.",
        "Email and Slack alerts when a supplier's risk changes.",
        "GitHub Actions CI, Vitest, Sentry, and LLM cost tracking.",
      ],
      // TODO(Lavindu): add measurable results (users, scans/day, latency, cost per scan...).
      results: [],
    },
    title: "SupplyPulse",
    team: true,
    category: "SaaS · AI",
    description:
      "A SaaS that scores supplier risk from 0 to 100, with trends, recommendations, and email and Slack alerts.",
    highlights: [
      "Built the AI pipeline that searches the web, extracts risk signals with an LLM and produces a score, trend and recommendations.",
      "Moved scans to a Postgres job queue with SKIP LOCKED claims, retries with backoff and tier-based scheduling.",
      "Built most of the Next.js front end; added GitHub Actions CI, Vitest, Sentry and LLM cost tracking.",
    ],
    image: projectImage("supplyPulse.png"),
    technologies: [
      "Next.js",
      "TypeScript",
      "Supabase",
      "OpenAI/Gemini",
      "Stripe",
    ],
    githubUrl: "https://github.com/NexalyzeCC/SupplyPulse",
  },
  {
    id: "unisync",
    featured: true,
    tags: ["Full-Stack"],
    caseStudy: {
      problem:
        "Students and staff juggle separate channels for tasks, announcements, events and files.",
      role: "Team project. I built timetable scheduling and event management in the admin portal, and the event pages in the student-facing front end.",
      architecture: [
        "React front ends for students and for admins.",
        "Spring Boot REST API.",
        "PostgreSQL database.",
      ],
      // TODO(Lavindu): add results (e.g. who uses it, how many events/timetables).
      results: [],
    },
    title: "UniSync",
    team: true,
    category: "Web App",
    description:
      "A university platform that brings task tracking, announcements, event planning and file sharing into one dashboard for students and staff.",
    highlights: [
      "Built timetable scheduling and event management in the admin portal.",
      "Built the event pages in the student-facing front end.",
    ],
    image: projectImage("unisyncImage.webp"),
    technologies: ["React", "Spring Boot", "PostgreSQL"],
    githubUrl: null, // private repository
  },
  {
    id: "job-orchestrator",
    featured: true,
    tags: ["AI"],
    caseStudy: {
      problem:
        "A FIFO job queue ignores priority, deadlines and system load, so urgent jobs can wait behind long ones.",
      role: "Solo project. I designed and built the scheduler, the workers and the dashboard.",
      architecture: [
        "FastAPI scheduler service, separate from Redis-backed workers.",
        "A Deep Q-Network (PyTorch) picks the next job using priority, deadline and system load.",
        "DAG dependencies between jobs, and timeouts that kill stuck jobs.",
        "Scales horizontally with Docker Compose; a Streamlit dashboard shows the cluster.",
      ],
      // TODO(Lavindu): add results (e.g. deadline hit-rate vs FIFO, throughput).
      results: [],
    },
    title: "Autonomous AI Job Orchestrator",
    team: false,
    category: "AI · Distributed",
    description:
      "A distributed job scheduler where a Deep Q-Network picks the next job by priority, deadline and system load, instead of a FIFO queue.",
    highlights: [
      "Separated the FastAPI scheduler from Redis-backed workers so the cluster scales horizontally with Docker Compose.",
      "Added DAG dependencies, timeouts that kill stuck jobs, and a Streamlit dashboard.",
    ],
    image: projectImage("jobOrchestrator.png"),
    technologies: ["Python", "FastAPI", "PyTorch", "Redis", "Docker"],
    githubUrl: "https://github.com/JAlavindu/autonomous-AI-job-orechestrator",
  },
  {
    id: "sign-language",
    featured: true,
    tags: ["AI", "IoT"],
    caseStudy: {
      problem:
        "People who sign are often not understood by people who don't know ASL.",
      role: "Solo project. I built the web app, trained the recognition model and built the sensor glove.",
      architecture: [
        "React and TypeScript web app reads the webcam in real time.",
        "MediaPipe and a MobileNetV2 model (PyTorch), served by FastAPI, recognise ASL signs.",
        "Recognised signs are built into sentences and spoken aloud.",
        "An ESP32 glove with flex sensors and an IMU adds a second input source.",
      ],
      // TODO(Lavindu): add results (e.g. recognition accuracy, signs supported, latency).
      results: [],
    },
    title: "Sign Language to Text & Speech",
    team: false,
    category: "AI · IoT",
    description:
      "A web app that reads ASL signs from the webcam in real time with a MobileNetV2 model, builds sentences and speaks them aloud.",
    highlights: [
      "Combined camera recognition with an ESP32 glove (flex sensors and IMU) for a second input source.",
    ],
    image: projectImage("signLanguage.png"),
    technologies: [
      "FastAPI",
      "React",
      "TypeScript",
      "PyTorch",
      "MediaPipe",
      "ESP32",
    ],
    githubUrl: "https://github.com/JAlavindu/sign-language-to-text-speech",
  },
  {
    id: "freshplus",
    featured: false,
    tags: ["Full-Stack"],
    caseStudy: null,
    title: "FreshPlus",
    team: false,
    category: "Web App",
    description:
      "A digital marketplace that connects farmers directly with consumers, ensuring fair prices for farmers and affordable, fresh produce for consumers.",
    highlights: [],
    image: projectImage("FreshPlus.webp"),
    technologies: ["React", "JavaScript", "Node.js", "MongoDB"],
    githubUrl: "https://github.com/JAlavindu/fresh-plus",
  },
  {
    id: "smart-gas",
    featured: false,
    tags: ["IoT"],
    caseStudy: null,
    title: "Smart Gas Shutoff System",
    team: false,
    category: "IoT",
    description:
      "An IoT safety system that detects gas leaks with an ESP32 and MQ-2 sensor, shuts off the supply via a solenoid valve, and sends push notifications to a React Native app.",
    highlights: [],
    image: projectImage("SmartGassShutOffSystem.jpeg"),
    technologies: ["React Native", "Firebase", "Expo", "Arduino"],
    githubUrl: "https://github.com/JAlavindu/SmartGasShutOffSystem",
  },
  {
    id: "chat-with-pdf",
    featured: false,
    tags: ["AI"],
    caseStudy: null,
    title: "ChatWithPDF",
    team: false,
    category: "Web App · AI",
    description:
      "A web app for asking natural-language questions about PDF documents and getting instant answers, built on the OpenAI API and Pinecone.",
    highlights: [],
    image: projectImage("ChatWithPDF.webp"),
    technologies: ["React", "OpenAI API", "Pinecone"],
    githubUrl: "https://github.com/JAlavindu/chat-with-pdf-challenge",
  },
];

export const leadership = [
  {
    role: "Chairperson",
    org: "IEEE Computer Society, University of Sri Jayewardenepura",
    period: "2024 – Present",
    stats: [
      { value: 150, suffix: "+", label: "BeautyOfCloud teams" },
      { value: 150, suffix: "+", label: "AlgoAce participants" },
    ],
    points: [
      "Founded BeautyOfCloud 1.0, the first student-led cloud hackathon at USJ, with 150+ teams.",
      "Launched AlgoAce, an algorithms workshop series with 150+ participants.",
    ],
  },
  {
    role: "Project Chair, J'puraXtreme 1.0",
    org: "IEEE Student Branch, USJ",
    period: "May 2023 – Sep 2024",
    stats: [{ value: 300, suffix: "+", label: "Teams in round one" }],
    points: [
      "Led USJ's first inter-university hackathon, drawing 300+ teams to the opening round.",
    ],
  },
  {
    role: "Assistant Secretary",
    org: "IEEE Student Branch, USJ",
    period: "2023 – 2024",
    points: [
      "Coordinated branch events and kept records and reports for the committee.",
    ],
  },
];

export const achievements = [
  {
    title: "Outstanding Volunteer",
    detail: "IEEE Region 10 (Asia-Pacific)",
  },
  {
    title: "1st Place, Netlify Track",
    detail: "Cursor Colombo 24-Hour Buildathon",
  },
  {
    title: "Best Mission Concept",
    detail: "NASA Space Apps Challenge Colombo",
  },
  { title: "2nd Place", detail: "IdeaForge, University of Kelaniya" },
];

export const education = {
  degree: "BSc (Hons) in Applied Sciences, Physics specialisation",
  institution: "University of Sri Jayewardenepura, Sri Lanka",
  period: "Expected Oct 2027",
  note: "Three years of combined study in Mathematics, Physics and ICT.",
  modules: [
    "Data Structures and Algorithms",
    "Object-Oriented Programming",
    "Database Systems and Administration",
    "Software Engineering I and II",
    "Software Architecture and Design",
    "Software Quality Assurance",
    "Operating Systems",
    "Computer Networks and System Administration",
    "Mobile Application Development",
    "Introduction to Artificial Intelligence",
    "Data Mining and Data Warehousing",
  ],
};

export const certifications = [
  { name: "Meta Front-End Developer", issuer: "Coursera" },
  {
    name: "React: The Complete Guide, incl. Next.js and Redux",
    issuer: "Udemy",
  },
  { name: "The Complete Web Development Bootcamp", issuer: "Udemy" },
];

export const navLinks = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "leadership", label: "Leadership" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

// Headline numbers shown under the hero. `suffix` is rendered after the
// animated number (e.g. "300" + "+").
export const projectFilters = ["All", "Full-Stack", "AI", "IoT"];

export const metrics = [
  { value: 22, suffix: "", label: "Admin reports shipped" },
  { value: 300, suffix: "+", label: "Hackathon teams hosted" },
  { value: 150, suffix: "+", label: "Workshop participants" },
  { value: projects.length, suffix: "", label: "Projects built" },
];

// Skills shown in the About marquee, in display order.
export const highlightedTech = [
  "Java",
  "Spring Boot",
  "Angular",
  "React",
  "TypeScript",
  "Next.js",
  "MySQL",
  "PostgreSQL",
  "Docker",
  "Kubernetes",
  "Jenkins",
  "Python",
  "FastAPI",
  "PyTorch",
  "Redis",
  "Tailwind CSS",
];
