import {
  Credential,
  CoreProject,
  Job,
  NavLink,
  OtherProject,
  Service,
  SkillGroup,
  Stat,
} from "@/comon.types";
import {
  HiHome,
  HiUser,
  HiBriefcase,
  HiAdjustments,
  HiChatAlt2,
  HiClock,
} from "react-icons/hi";
import {
  SiPhp,
  SiLaravel,
  SiSymfony,
  SiNodedotjs,
  SiNestjs,
  SiExpress,
  SiGraphql,
  SiSocketdotio,
  SiReact,
  SiNextdotjs,
  SiVuedotjs,
  SiTailwindcss,
  SiBootstrap,
  SiJquery,
  SiJavascript,
  SiHtml5,
  SiCss3,
  SiMysql,
  SiPostgresql,
  SiRedis,
  SiMongodb,
  SiSqlite,
  SiAmazonaws,
  SiDocker,
  SiNginx,
  SiApache,
  SiLinux,
  SiGit,
  SiGithub,
  SiBitbucket,
  SiFirebase,
  SiJest,
} from "react-icons/si";
import {
  FaFacebookSquare,
  FaGithub,
  FaLinkedin,
  FaWhatsapp,
  FaServer,
  FaDatabase,
  FaCloud,
  FaSitemap,
  FaVial,
  FaUsers,
  FaCode,
  FaDesktop,
} from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import {
  RxRocket,
  RxCode,
  RxStack,
  RxMobile,
  RxBarChart,
  RxPerson,
} from "react-icons/rx";

/* ---------- Profile ---------- */

export const profile = {
  name: "Mohammed Altigani",
  role: "Senior Software Engineer & Tech Lead",
  location: "Dubai, UAE",
  email: "altigani.dev@gmail.com",
  cvPath: "/Mohammed_Altigani_CV.pdf",
};

export const intorDec = `I design, build and scale high-traffic platforms for government, telecom and fintech clients, from architecture to production. 6+ years with Laravel, Node.js, NestJS, React and Next.js.`;

export const SkillIntorDesc = `I lead teams that ship systems handling thousands of requests per hour: a government call center platform, a USSD platform for Zain Sudan, a telecom DSP platform, a digital wallet with full accounting and a multi-tenant SaaS ERP. Strong database engineering, background job processing, automated testing, AWS, Docker and CI/CD.`;

export const stats: Stat[] = [
  { value: 6, suffix: "+", label: "Years of experience" },
  { value: 12, suffix: "+", label: "Projects delivered" },
  { value: 5, suffix: "+", label: "Industries served" },
];

/* Short list shown on the home page */
export const heroStack = [
  { name: "Laravel", icon: SiLaravel },
  { name: "PHP", icon: SiPhp },
  { name: "Node.js", icon: SiNodedotjs },
  { name: "NestJS", icon: SiNestjs },
  { name: "React", icon: SiReact },
  { name: "Next.js", icon: SiNextdotjs },
  { name: "MySQL", icon: SiMysql },
  { name: "Redis", icon: SiRedis },
  { name: "Docker", icon: SiDocker },
  { name: "AWS", icon: SiAmazonaws },
];

/* ---------- Navigation and socials ---------- */

export const links: NavLink[] = [
  { name: "home", path: "/", icon: HiHome },
  { name: "skills", path: "/about", icon: HiUser },
  { name: "services", path: "/services", icon: HiBriefcase },
  { name: "projects", path: "/work", icon: HiAdjustments },
  { name: "experience", path: "/experience", icon: HiClock },
  { name: "contact", path: "/contact", icon: HiChatAlt2 },
];

export const SocilaLinks: NavLink[] = [
  {
    path: "https://github.com/jksaWork",
    name: "GitHub",
    icon: FaGithub,
  },
  {
    path: "https://www.linkedin.com/in/mohammed-altigani-091766221",
    name: "LinkedIn",
    icon: FaLinkedin,
  },
  {
    path: "mailto:altigani.dev@gmail.com",
    name: "Email",
    icon: MdEmail,
  },
  {
    path: "https://wa.me/971524201802",
    name: "WhatsApp",
    icon: FaWhatsapp,
  },
  {
    path: "https://www.facebook.com/profile.php?id=100015610453999",
    name: "Facebook",
    icon: FaFacebookSquare,
  },
];

/* ---------- Skills ---------- */

export const skillGroups: SkillGroup[] = [
  {
    title: "Back End",
    icon: FaServer,
    items: [
      { name: "Laravel", icon: SiLaravel },
      { name: "PHP", icon: SiPhp },
      { name: "Symfony", icon: SiSymfony },
      { name: "Node.js", icon: SiNodedotjs },
      { name: "NestJS", icon: SiNestjs },
      { name: "Express", icon: SiExpress },
      { name: "GraphQL", icon: SiGraphql },
      { name: "WebSockets", icon: SiSocketdotio },
      { name: "RESTful APIs" },
      { name: "Queues & Background Jobs" },
      { name: "Webhooks" },
      { name: "Livewire" },
    ],
  },
  {
    title: "Front End",
    icon: FaDesktop,
    items: [
      { name: "React", icon: SiReact },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "Vue.js", icon: SiVuedotjs },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "Bootstrap", icon: SiBootstrap },
      { name: "jQuery", icon: SiJquery },
    ],
  },
  {
    title: "Databases & Caching",
    icon: FaDatabase,
    items: [
      { name: "MySQL", icon: SiMysql },
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "Redis", icon: SiRedis },
      { name: "MongoDB", icon: SiMongodb },
      { name: "SQLite", icon: SiSqlite },
      { name: "Memcached" },
      { name: "Schema design" },
      { name: "Query optimization" },
      { name: "Stored procedures" },
      { name: "Master–Replica replication" },
      { name: "MHA high availability & failover" },
      { name: "Backup & disaster recovery" },
    ],
  },
  {
    title: "Cloud & DevOps",
    icon: FaCloud,
    items: [
      { name: "AWS (EC2, S3, RDS, IAM, VPC, Route 53)", icon: SiAmazonaws },
      { name: "Docker", icon: SiDocker },
      { name: "Nginx", icon: SiNginx },
      { name: "Apache", icon: SiApache },
      { name: "Linux", icon: SiLinux },
      { name: "CI/CD pipelines" },
      { name: "Git", icon: SiGit },
      { name: "GitHub", icon: SiGithub },
      { name: "Bitbucket", icon: SiBitbucket },
      { name: "Firebase", icon: SiFirebase },
    ],
  },
  {
    title: "Architecture & Practices",
    icon: FaSitemap,
    items: [
      { name: "OOP" },
      { name: "SOLID" },
      { name: "Domain-Driven Design" },
      { name: "Design Patterns" },
      { name: "MVC / MVVM / HMVC" },
      { name: "Multi-Tenant SaaS" },
      { name: "DRY / KISS" },
      { name: "Agile / Scrum" },
    ],
  },
  {
    title: "Testing & Quality",
    icon: FaVial,
    items: [
      { name: "Unit testing" },
      { name: "Integration testing" },
      { name: "API testing" },
      { name: "End-to-End (E2E) testing" },
      { name: "PHPUnit" },
      { name: "Jest", icon: SiJest },
      { name: "CI/CD test pipelines" },
    ],
  },
  {
    title: "Leadership",
    icon: FaUsers,
    items: [
      { name: "Technical leadership" },
      { name: "System design" },
      { name: "Code reviews" },
      { name: "Mentoring" },
      { name: "Sprint planning" },
      { name: "Cross-functional collaboration" },
    ],
  },
  {
    title: "Languages",
    icon: FaCode,
    items: [
      { name: "PHP", icon: SiPhp },
      { name: "JavaScript", icon: SiJavascript },
      { name: "SQL" },
      { name: "HTML", icon: SiHtml5 },
      { name: "CSS", icon: SiCss3 },
    ],
  },
];

export const credentials: Credential[] = [
  {
    title: "BSc in Computing and Information Systems",
    issuer: "Omdurman Islamic University",
    period: "2016 – 2023",
  },
  {
    title: "AWS Cloud Practitioner Learning Path, Certificate of Completion",
    issuer: "Amazon Web Services (AWS)",
  },
  {
    title: "Claude Code 101, Certificate of Completion",
    issuer: "Anthropic",
  },
  {
    title: "Business English Communication Skills Specialization",
    issuer: "University of Washington (Coursera)",
  },
];

export const spokenLanguages = [
  { name: "Arabic", level: "Native" },
  { name: "English", level: "Professional working proficiency" },
];

/* ---------- Services ---------- */

export const ServiceIntor = `What I bring to a team: platforms that stay fast under load, clean APIs, data you can trust and a team that ships on time.`;

export const serviceData: Service[] = [
  {
    icon: <RxRocket />,
    title: "High-Traffic Platforms",
    description:
      "Systems that handle thousands of requests per hour, with queues and background jobs that keep responses fast at peak load.",
  },
  {
    icon: <RxCode />,
    title: "Back End & APIs",
    description:
      "RESTful and GraphQL APIs, webhooks and real-time features with Laravel, Symfony, Node.js and NestJS.",
  },
  {
    icon: <RxStack />,
    title: "Database Engineering",
    description:
      "Schema design, query tuning, MySQL replication with MHA failover, scheduled backups and tested recovery.",
  },
  {
    icon: <RxMobile />,
    title: "Telecom & VAS",
    description:
      "USSD menus and sessions, subscription lifecycles, operator billing and charging APIs, callbacks and notifications.",
  },
  {
    icon: <RxBarChart />,
    title: "Fintech & ERP",
    description:
      "Digital wallets with double-entry accounting, reconciliation, POS and multi-tenant SaaS ERP modules.",
  },
  {
    icon: <RxPerson />,
    title: "Technical Leadership",
    description:
      "Architecture, sprint planning, code reviews, testing standards and mentoring developers from design to production.",
  },
];

/* ---------- Projects ---------- */

export const WorkIntro = `Core platforms I built and scaled. They handle up to thousands of requests per hour for government, telecom, fintech and retail clients.`;

export const coreProjects: CoreProject[] = [
  {
    title: "Government Call Center Platform",
    sector: "Government",
    description:
      "Full call center management platform for a government entity, serving citizen inquiries at scale.",
    points: [
      "Agent and supervisor dashboards with real-time queue and call monitoring",
      "Case and ticket management from first contact to resolution",
      "Role-based access and audit trails for government security requirements",
    ],
    tech: ["Laravel", "MySQL", "Redis", "WebSockets"],
  },
  {
    title: "USSD Platform",
    sector: "Zain Sudan · Telecom",
    description:
      "USSD services platform for Zain Sudan, one of the region's largest telecom operators.",
    points: [
      "Dynamic USSD menus and session handling in real time",
      "Background jobs and queue workers keep responses fast at peak load",
      "Log rotation, archiving and cleanup jobs keep servers stable 24/7",
    ],
    tech: ["Laravel", "MySQL", "Redis", "Queues", "Linux"],
  },
  {
    title: "DSP Platform",
    sector: "Telecom Operators",
    description:
      "Digital Service Provider platform that delivers value-added services to telecom subscribers.",
    points: [
      "Subscription lifecycle: subscribe, renew, unsubscribe and grace periods",
      "Operator billing and charging APIs with callback handling",
      "Bulk renewals and notifications processed at high volume",
    ],
    tech: ["Laravel", "MySQL", "Redis", "REST APIs", "Queues"],
  },
  {
    title: "Digital Wallet",
    sector: "Fintech",
    description:
      "Digital wallet platform with a complete built-in accounting engine.",
    points: [
      "Double-entry ledger with chart of accounts and real-time balances",
      "Top-ups, withdrawals, transfers, fees engine and transaction limits",
      "Reconciliation reports and tests that keep balances accurate",
    ],
    tech: ["Laravel", "MySQL", "Redis", "REST APIs"],
  },
  {
    title: "Multi-Tenant SaaS ERP",
    sector: "SaaS",
    description:
      "Cloud ERP where each business gets its own isolated workspace.",
    points: [
      "Per-company data isolation, onboarding and subscription plans",
      "Accounting, sales, purchasing, inventory and HR modules",
      "Granular roles and real-time dashboards across all modules",
    ],
    tech: ["Laravel", "MySQL", "Redis", "Queues"],
  },
  {
    title: "POS System",
    sector: "Retail",
    description: "Point-of-sale system for retail operations.",
    points: [
      "Sales, invoicing and receipts with multiple payment methods",
      "Inventory with low-stock alerts and cashier shift management",
      "Daily closing and sales reports for owners",
    ],
    tech: ["Laravel", "MySQL", "JavaScript"],
  },
];

export const otherProjects: OtherProject[] = [
  {
    title: "Happy Baby Ticketing (UAE)",
    description: "Event ticket booking with QR codes and Foloosi payments.",
    tech: ["Laravel", "MySQL"],
    url: "https://happybabyevent.ae",
  },
  {
    title: "FASTER Order Shipping (KSA)",
    description: "Dashboard and APIs for order processing and domain management.",
    tech: ["Laravel", "Livewire", "MySQL"],
    url: "https://proofast.com",
  },
  {
    title: "Real Estate Management System",
    description: "Property listings, contracts and site offerings with admin dashboard and APIs.",
    tech: ["Laravel", "MySQL"],
    url: "https://github.com/jksaWork/KSA_Soultion_Properties_System",
  },
  {
    title: "Employee Salaries & Incentives",
    description: "HR system for employee records, salaries and incentives.",
    tech: ["Laravel", "MySQL"],
    url: "https://github.com/jksaWork/OUI_Employee_Salaries_And_Incentive",
  },
  {
    title: "Botagaty (Salla App)",
    description: "Webhook-driven workflows for hands-free digital product sales on Salla.",
    tech: ["PHP", "JavaScript"],
  },
  {
    title: "Treasury Management System",
    description: "Central system for tracking and reconciling financial transactions.",
    tech: ["Laravel", "MySQL"],
  },
];

/* ---------- Experience ---------- */

export const experience: Job[] = [
  {
    role: "Tech Lead",
    company: "CoreNet Technology",
    period: "05/2026 – Present",
    location: "Dubai, UAE",
    current: true,
    points: [
      "Own system architecture, technology choices and delivery timelines across government, telecom and fintech projects.",
      "Run sprint planning, task breakdown and code reviews to keep releases on schedule and quality high.",
      "Set automated testing standards (unit, integration, API, E2E) running in CI/CD pipelines.",
      "Mentor developers on clean architecture, SOLID and scalable back-end design.",
    ],
  },
  {
    role: "Senior Software Engineer",
    company: "CoreNet Technology",
    period: "2025 – 05/2026",
    location: "Dubai, UAE",
    points: [
      "Built and scaled a government call center system, a USSD platform for Zain Sudan, a telecom DSP platform, a digital wallet and a SaaS ERP.",
      "Designed background job and queue architectures for heavy workloads under peak load.",
      "Set up MySQL master–replica replication with MHA failover, scheduled backups and tested recovery.",
      "Integrated telecom operator, billing and payment systems through REST APIs, callbacks and webhooks.",
    ],
  },
  {
    role: "Full Stack Developer",
    company: "Mawj Platform",
    period: "2024 – 2025",
    location: "UAE",
    points: [
      "Built the admin dashboard, APIs and Next.js website for documenting engineering projects and buildings.",
      "Delivered tender publishing, bid management and job posting modules.",
      "Deployed and managed infrastructure on AWS (EC2, Route 53) with role-based access.",
    ],
  },
  {
    role: "Back End Developer",
    company: "C4D Delivery Company",
    period: "2024",
    location: "Madinah, Saudi Arabia",
    points: [
      "Led back-end development in PHP and Symfony, designing the REST APIs behind core delivery operations.",
      "Optimized SQL queries and database structure for growing load.",
      "Built reusable libraries and unit, integration and E2E test suites.",
    ],
  },
  {
    role: "Full Stack Developer",
    company: "MSC Company",
    period: "2022 – 2024",
    location: "Khartoum, Sudan",
    points: [
      "Built web applications with PHP, Laravel, JavaScript, HTML and CSS.",
      "Shipped tested releases on sprint deadlines with designers and QA engineers.",
      "Hardened authentication and ran performance audits.",
    ],
  },
];
