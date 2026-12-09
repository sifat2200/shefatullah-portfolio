// All site content lives here so the components stay presentational.
// Sources: the CV in /public and the public repositories on github.com/sifat2200.

export const SITE_URL = "https://shefatullah-portfolio.vercel.app";

export const profile = {
  name: "Md. Shefatullah Bin Sadik",
  firstLine: "Md. Shefatullah",
  secondLine: "Bin Sadik",
  email: "shefatullah16@gmail.com",
  phone: "+8801610460095",
  phoneDisplay: "01610460095",
  location: "Bashundhara Residential Area, Dhaka",
  github: "https://github.com/sifat2200",
  githubHandle: "sifat2200",
  linkedin: "https://www.linkedin.com/in/md-shefatullah-bin-sadik-6711ba274",
  cv: "/Md-Shefatullah-Bin-Sadik-CV.pdf",
  roles: [
    "AI / ML Enthusiast",
    "Full-Stack Developer",
    "Student Leader",
    "Event Organizer",
  ],
};

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "leadership", label: "Leadership" },
  { id: "community", label: "Community" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export type ProjectCategory = "ai" | "web" | "systems";

export type Project = {
  title: string;
  tagline: string;
  description: string;
  categories: ProjectCategory[];
  tags: string[];
  repo: string;
  live?: string;
  badge: string;
};

export const projectFilters: { id: "all" | ProjectCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "ai", label: "AI / ML" },
  { id: "web", label: "Web" },
  { id: "systems", label: "Algorithms" },
];

export const projects: Project[] = [
  {
    title: "Khala Lagbe",
    tagline: "Home-helper booking platform for Bangladesh",
    description:
      "Book verified helping hands for cooking and cleaning, either for a single day or as a monthly subscription. Phone-OTP login, NID-verified helpers, customer, helper and admin dashboards, online payments and live job tracking, with a companion Expo mobile app on the same backend.",
    categories: ["web"],
    tags: ["JavaScript", "Supabase", "PostgreSQL", "Vercel", "Expo"],
    repo: "https://github.com/sifat2200/khala-lagbe",
    live: "https://khala-lagbe.vercel.app",
    badge: "Live",
  },
  {
    title: "MedHelp Chatbot",
    tagline: "Retrieval-augmented medical Q&A assistant",
    description:
      "An educational medical question-answering chatbot. Llama 2 generates answers grounded in documents retrieved from a Pinecone vector index, orchestrated with LangChain and served through a Flask chat interface.",
    categories: ["ai"],
    tags: ["Python", "Llama 2", "LangChain", "Pinecone", "Flask", "RAG"],
    repo: "https://github.com/sifat2200/Med_Help_Chatbot",
    badge: "LLM · RAG",
  },
  {
    title: "PCOS Detection & Suggestion System",
    tagline: "Interpretable augmentation with NiWo",
    description:
      "Research notebook on PCOS classification over an imbalanced tabular dataset. Implements NiWo-based synthetic data augmentation using three NLP encoders and three LLMs, interpretability auditing, transformer classifiers, risk stratification and LLM-generated advice.",
    categories: ["ai"],
    tags: ["Python", "Machine Learning", "NLP", "LLMs", "Jupyter"],
    repo: "https://github.com/sifat2200/PCOS-Detection-and-Suggestion-System",
    badge: "CSE 445",
  },
  {
    title: "PCOSense",
    tagline: "Full-stack PCOS screening dashboard",
    description:
      "Turns the PCOS research into a usable web app: a FastAPI ML service with multi-step screening, batch CSV analysis, model transparency, printable reports and browser-only result saving. Docker-ready.",
    categories: ["ai", "web"],
    tags: ["Python", "FastAPI", "scikit-learn", "JavaScript", "Docker"],
    repo: "https://github.com/sifat2200/PCOSense",
    badge: "Full-stack ML",
  },
  {
    title: "Adaptive City Routing",
    tagline: "Constraint-aware route planner",
    description:
      "A C++17 command-line planner built on Dijkstra's algorithm. Finds the shortest, fastest, cheapest or custom-weighted route, can avoid chosen locations or transport types, compares every strategy side by side and ships with 21 unit tests.",
    categories: ["systems"],
    tags: ["C++17", "Dijkstra", "Graphs", "Makefile"],
    repo: "https://github.com/sifat2200/adaptive-city-routing",
    badge: "CSE 373",
  },
  {
    title: "Sirius Student Management",
    tagline: "Database-driven school portal",
    description:
      "A PHP and MySQL student management system with separate admin, teacher and student portals covering student and teacher records, class assignments, profiles and payment tracking.",
    categories: ["web"],
    tags: ["PHP", "MySQL", "PDO", "Bootstrap"],
    repo: "https://github.com/sifat2200/Sirius-Student-Management-System",
    badge: "CSE 311",
  },
];

export const skillGroups = [
  {
    title: "Languages",
    icon: "code",
    items: ["C", "C++", "Java", "Python", "PHP", "JavaScript", "SQL"],
  },
  {
    title: "AI / ML",
    icon: "brain",
    items: [
      "Machine Learning",
      "NLP",
      "LLMs",
      "RAG",
      "LangChain",
      "Pinecone",
      "Jupyter / Colab",
    ],
  },
  {
    title: "Web & Backend",
    icon: "globe",
    items: [
      "HTML & CSS",
      "React / Next.js",
      "FastAPI",
      "Flask",
      "Supabase",
      "PostgreSQL",
      "MySQL",
    ],
  },
  {
    title: "Tools",
    icon: "cpu",
    items: ["Git & GitHub", "Docker", "Vercel", "Expo", "XAMPP"],
  },
] as const;

export const certificates = [
  {
    title: "CCNA: Introduction to Networks",
    issuer: "Cisco Networking Academy",
  },
  {
    title: "CCNA: Switching, Routing and Wireless Essentials",
    issuer: "Cisco Networking Academy",
  },
];

export const competencies = [
  "Critical Thinking",
  "Teamwork",
  "Communication",
  "Project Management",
  "Event Planning",
  "Decision Making",
];

export const marquee = [
  "Python",
  "Machine Learning",
  "LLMs",
  "LangChain",
  "C++",
  "Next.js",
  "FastAPI",
  "Supabase",
  "PostgreSQL",
  "PHP",
  "Java",
  "Docker",
  "Robotics",
  "Event Management",
];

export const experiences = [
  {
    year: "2023 – 2024",
    title: "Logistics & Event Manager / Junior Academic Content Creator",
    company: "Phoenix Admission Care",
    points: [
      "Managed logistics and event-related activities.",
      "Contributed as a Junior Academic Content Creator for the Phoenix Admission Book.",
      "Worked as a social media moderator for NSU and BRAC University admission tests.",
    ],
  },
  {
    year: "Contractual",
    title: "Event Manager",
    company: "Innovate International Limited",
    points: [
      "Coordinated event activities.",
      "Supported operational execution and event logistics.",
    ],
  },
  {
    year: "Contractual",
    title: "Event Coordinator",
    company: "Glovance Group",
    points: [
      "Supported event coordination.",
      "Assisted with on-ground event execution.",
    ],
  },
];

export const leadership = [
  {
    period: "2025 – 2026",
    role: "Vice President",
    organization: "NSU Computer & Engineering Club",
    items: [
      "NSU GAMEWAVE 2.0 – National Event",
      "Cyber Sec Launchpad 2026",
      "Intra-NSUCEC Chess Tournament 2025",
      "AI Chatbot Workshop 2025",
      "Cybernauts 2026 – National Event",
    ],
  },
  {
    period: "2025 – 2026",
    role: "Director, Robotics Wing",
    organization: "NSU Computer & Engineering Club",
    items: [
      "NSUCEC Robotics Workshop 2026",
      "NSUCEC Drone Workshop 2026",
      "NSUCEC Robotics Workshop 2025",
      "NSUCEC Mars Rover Workshop 2025",
    ],
  },
  {
    period: "2024 – 2025",
    role: "Sub Executive Body, Admin & HR",
    organization: "NSU Computer & Engineering Club",
    items: [
      "NSU TECH FEST 2025 – National Event",
      "NSU CEC GAMEWAVE 1.0 – Intra Event",
      "App Development Workshop 2025",
    ],
  },
  {
    period: "2023 – 2024",
    role: "In-Charge, Admin & HR",
    organization: "NSU Computer & Engineering Club",
    items: ["NSUCEC Robotics Workshop 2024"],
  },
  {
    period: "2021 – 2022",
    role: "Committee Member",
    organization: "Volunteer For Bangladesh",
    items: [] as string[],
  },
  {
    period: "2019 – Present",
    role: "President",
    organization: "Hrid Organisation",
    items: [] as string[],
  },
];

export const eventsOrganized = leadership.reduce(
  (total, role) => total + role.items.length,
  0
);

export const community = [
  "Australian Education Expo — 2023",
  "North South University Convocation — 2023, 2024 & 2025",
  "North South University Admission Test — 2023, 2024 & 2025",
  "North South University Fresher Orientation — 2023, 2024 & 2025",
  "NSU Bit Arena — 2022",
  "NSU HERC — 2024",
  "BD Clean Bangladesh",
  "Volunteer for Bangladesh",
  "Bangladesh Scouts",
  "Participated in national Soccer Bot competitions",
];

export const education = [
  {
    year: "CURRENT",
    degree: "B.Sc. in Computer Science & Engineering",
    school: "North South University, Dhaka",
    note: "Major: Computer Science & Engineering",
    result: "10th Semester",
    featured: true,
  },
  {
    year: "2020",
    degree: "Higher Secondary Certificate",
    school: "Khulna Public College, Khulna",
    result: "GPA 5.00",
  },
  {
    year: "2018",
    degree: "Secondary School Certificate",
    school: "Govt. Laboratory High School, Khulna",
    result: "GPA 5.00",
  },
];
