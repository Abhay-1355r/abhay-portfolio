/**
 * Central portfolio data file.
 *
 * Update editable placeholders below as you confirm additional details:
 * - profile.email: add your verified email address (e.g. "you@example.com")
 * - profile.resumePdfUrl: place your PDF in /public/resume.pdf and set "/resume.pdf"
 * - projects[i].repoUrl / liveUrl: add verified repository and live demo URLs
 * - experiencePlaceholders: replace with verified internships, hackathons, or roles
 */

export const profile = {
  name: "Abhay Pratap Singh",
  shortMark: "AS",
  institution: "IIIT Allahabad",
  degree: "B.Tech in Information Technology",
  graduationYear: "2029",
  duration: "2025–2029",
  location: "Prayagraj, India",
  headline: "Aspiring Software Engineer | Problem Solver | Full-Stack Developer",
  intro:
    "I’m a B.Tech Information Technology student at IIIT Allahabad focused on building strong computer science fundamentals, sharpening problem-solving skills, and turning practical ideas into clean, reliable software.",
  github: "https://github.com/Abhay-1355r",
  linkedin: "https://www.linkedin.com/in/abhay-pratap-singh-265a31244/",
  email: "abhaysingh1355r@gmail.com",
  collegeEmail: "iit2025109@iiita.ac.in",
  phone: "+91 8175995867",
  // TODO: Drop your PDF at public/resume.pdf and set this to "/resume.pdf".
  resumePdfUrl: null,
  // TODO: Optional Formspree or backend endpoint URL to deliver contact form messages directly.
  contactFormEndpoint: null,
  heroTags: [
    { label: "Software engineering", tone: "yellow" },
    { label: "Problem solving", tone: "mint" },
    { label: "Full-stack learning", tone: "lilac" },
  ],
};

export const aboutPrinciples = [
  {
    number: "01",
    title: "Understand the problem first",
    text: "Clarify constraints, edge cases, and data structures before jumping into implementation.",
  },
  {
    number: "02",
    title: "Build with clean fundamentals",
    text: "Write readable, structured code rooted in core CS concepts rather than quick patches.",
  },
  {
    number: "03",
    title: "Learn through honest iteration",
    text: "Test assumptions, review what broke, and improve one deliberate step at a time.",
  },
];

export const educationRecord = {
  program: "B.Tech in Information Technology",
  institution: "Indian Institute of Information Technology, Allahabad",
  period: "2025 – 2029 (Expected)",
  jeePercentile: "99.71",
  jeePercentileBand: "Top 0.29%",
  jeeAir: "4,634",
  cgpa: "8.12",
  cgpaNote: "Through Semester 3",
  metrics: [
    { label: "Current CGPA", value: "8.12", note: "Through Semester 3 · /10" },
    { label: "JEE Main AIR", value: "4,634", note: "All India Rank" },
    { label: "Class 10 Board", value: "89.80%", note: "Secondary school result" },
    { label: "Class 12 Board", value: "81%", note: "Senior secondary result" },
  ],
  completedCoursework: [
    "Data Structures & Algorithms",
    "Web Development",
    "Data Communication",
    "Object-Oriented Methodologies",
    "Operating Systems",
    "Software Engineering",
    "Probability & Statistics",
  ],
  currentCoursework: [
    {
      name: "Computer Networks",
      semester: "Semester 4 · Current",
      summary: "Protocol stacks, routing, transport reliability, and how networked systems communicate.",
      icon: "network",
    },
    {
      name: "Database Management Systems",
      semester: "Semester 4 · Current",
      summary: "Relational modeling, SQL querying, normalization, indexing, and transaction integrity.",
      icon: "database",
    },
    {
      name: "Design & Analysis of Algorithms",
      semester: "Semester 4 · Current",
      summary: "Complexity analysis, divide & conquer, greedy methods, dynamic programming, and graph algorithms.",
      icon: "binary",
    },
  ],
};

/**
 * Honest skill categorization — no inflated expert labels or arbitrary percentages.
 * Allowed levels: "Intermediate", "Coursework", "Foundations", "Learning", "Project use"
 */
export const skillCategories = [
  {
    id: "languages",
    index: "01",
    category: "Programming Languages",
    icon: "code",
    summary: "Languages used across coursework, problem solving, and projects.",
    skills: [
      { name: "Java", level: "Coursework & DSA" },
      { name: "JavaScript", level: "Intermediate" },
      { name: "Python", level: "Foundations" },
    ],
  },
  {
    id: "frontend",
    index: "02",
    category: "Frontend Development",
    icon: "layers",
    summary: "Building responsive, accessible interfaces with modern React and CSS.",
    skills: [
      { name: "HTML5", level: "Intermediate" },
      { name: "CSS3", level: "Intermediate" },
      { name: "JavaScript (ES6+)", level: "Intermediate" },
      { name: "React", level: "Intermediate" },
    ],
  },
  {
    id: "backend",
    index: "03",
    category: "Backend Development",
    icon: "server",
    summary: "Server-side fundamentals currently being strengthened through project work.",
    skills: [
      { name: "Node.js", level: "Learning" },
      { name: "Express.js", level: "Learning" },
    ],
  },
  {
    id: "database",
    index: "04",
    category: "Databases & Data",
    icon: "database",
    summary: "Relational concepts from DBMS coursework and document storage in prototypes.",
    skills: [
      { name: "MongoDB", level: "Learning" },
      { name: "SQL", level: "Coursework" },
      { name: "DBMS", level: "Coursework" },
    ],
  },
  {
    id: "core-cs",
    index: "05",
    category: "Core Computer Science",
    icon: "book",
    summary: "Academic foundations completed or in progress at IIIT Allahabad.",
    skills: [
      { name: "Data Structures & Algorithms", level: "Coursework" },
      { name: "Object-Oriented Programming", level: "Coursework" },
      { name: "Operating Systems", level: "Coursework" },
      { name: "Computer Networks", level: "In progress" },
      { name: "Database Management Systems", level: "In progress" },
    ],
  },
  {
    id: "tools",
    index: "06",
    category: "Developer Tools",
    icon: "wrench",
    summary: "Everyday tooling for version control, local builds, and editing.",
    skills: [
      { name: "Git", level: "Project use" },
      { name: "GitHub", level: "Project use" },
      { name: "VS Code", level: "Project use" },
      { name: "Vite", level: "Project use" },
      { name: "npm", level: "Project use" },
    ],
  },
];

export const projects = [
  {
    id: "developer-portfolio",
    index: "01",
    category: "PERSONAL WEBSITE · FRONTEND",
    status: "Live · Active",
    statusTone: "mint",
    title: "Developer Portfolio",
    tagline:
      "A recruiter-ready, responsive portfolio balancing engineering clarity with a personal scrapbook aesthetic.",
    visualType: "portfolio",
    technologies: ["React", "JavaScript", "HTML", "CSS", "Vite", "Framer Motion", "Lucide React"],
    problem:
      "Students early in their engineering journey need a single credible place to present their education, technical foundations, projects, and resume without relying on cluttered templates or exaggerated claims.",
    solution:
      "Designed and built a fast, dark-themed personal website with a warm grid aesthetic, dual dark/light themes, interactive project case studies, a printable ATS-friendly resume view, and honest skill categorization.",
    features: [
      "Sticky navigation with active-section tracking, dropdown menu, mobile drawer, and keyboard Escape support",
      "Dual dark/light theme toggle persisted with localStorage and synchronized meta theme-color",
      "Detailed project showcase with interactive modal case studies and accessible gallery lightbox",
      "Validated contact form with inline errors and copy-to-clipboard message fallback",
      "Built-in ATS-friendly one-page resume view with dedicated @media print styles",
    ],
    contribution:
      "Sole developer — implemented layout structure, responsive CSS system, theme tokens, Framer Motion interactions, accessibility attributes, content architecture, and Vite production build setup.",
    repoUrl: "https://github.com/Abhay-1355r/abhay-portfolio",
    repoLabel: "View Repository",
    fallbackGithub: "https://github.com/Abhay-1355r",
    liveUrl: "#home",
    liveLabel: "Current site",
    isSelf: true,
  },
];

export const verifiedAchievements = [
  {
    badge: "ENTRANCE EXAM",
    value: "99.71%ile",
    title: "JEE Main · AIR 4,634",
    description:
      "Placed in the top 0.29% among candidates nationwide, earning admission to the B.Tech Information Technology program at IIIT Allahabad.",
  },
  {
    badge: "ACADEMICS",
    value: "8.12 CGPA",
    title: "IIIT Allahabad · Through Semester 3",
    description:
      "Maintained a consistent academic record while progressing through DSA, OOP, Operating Systems, Software Engineering, and Probability.",
  },
  {
    badge: "PROJECT WORK",
    value: "01",
    title: "Developer Portfolio",
    description:
      "Designed and built this responsive React + Vite portfolio featuring interactive case studies, dual dark/light themes, and an ATS-friendly printable resume.",
  },
];

/**
 * Editable slots for unverified / future experience, hackathons, and campus roles.
 * Replace entries here only with verified information.
 */
export const experiencePlaceholders = [
  {
    type: "INTERNSHIP / EXPERIENCE",
    title: "Software Engineering Internship",
    status: "Open slot · Editable",
    note: "No internships listed yet. Add verified industry, research, or open-source roles in src/data/portfolioData.js when completed.",
  },
  {
    type: "HACKATHONS & COMPETITIONS",
    title: "Hackathons & Coding Contests",
    status: "Open slot · Editable",
    note: "Add verified hackathon participations, competitive programming handles, rankings, or team builds here.",
  },
  {
    type: "TEAMWORK & CAMPUS ACTIVITIES",
    title: "Clubs, Events & Collaboration",
    status: "Open slot · Editable",
    note: "Add verified student societies, volunteer work, or collaborative academic team highlights here.",
  },
];

export const journeyTimeline = [
  {
    date: "2025 · SEM 1",
    dateRange: "Jul–Dec 2025",
    title: "Started B.Tech at IIIT Allahabad",
    text: "Began my Bachelor of Technology in Information Technology at IIIT Allahabad, adapting to college academics and building problem-solving habits.",
    tone: 0,
  },
  {
    date: "2026 · SEM 2",
    dateRange: "Jan–Jun 2026",
    title: "Programming & web foundations",
    text: "Built core foundations in programming, data structures & algorithms, web development, and data communication.",
    tone: 1,
  },
  {
    date: "2026 · SEM 3",
    dateRange: "Jul–Dec 2026",
    title: "Strengthening core CS",
    text: "Strengthened understanding in Object-Oriented Methodologies (OOP), Operating Systems (OS), Software Engineering, and Probability. Completed through Semester 3 with an 8.12 CGPA.",
    tone: 2,
  },
  {
    date: "CURRENT · SEM 4",
    dateRange: "In progress",
    title: "Networks, DBMS & algorithms",
    text: "Currently studying Computer Networks, Database Management Systems (DBMS), and Design & Analysis of Algorithms (DAA) while building practical projects.",
    tone: 3,
  },
];

/**
 * Optional competitive programming / DSA profile slots.
 * Add verified URLs and handles once you want them displayed publicly.
 */
export const codingProfiles = [
  {
    platform: "LeetCode",
    handle: "@abhaypratapsinghpaliwal",
    url: "https://leetcode.com/u/abhaypratapsinghpaliwal",
  },
  {
    platform: "Codeforces",
    handle: "abhaysingh1824",
    url: "https://codeforces.com/profile/abhaysingh1824",
  },
  {
    platform: "CodeChef",
    handle: "abhay_1824",
    url: "https://www.codechef.com/users/abhay_1824",
  },
];

export const nowItems = [
  {
    label: "01 / PROBLEM SOLVING",
    title: "Daily DSA consistency",
    text: "Practicing algorithmic thinking, edge-case analysis, and clean code structure in Java and JavaScript.",
  },
  {
    label: "02 / FULL-STACK",
    title: "Shipping practical builds",
    text: "Turning prototype ideas into well-documented repositories with real screenshots, backend APIs, and deployments.",
  },
  {
    label: "03 / BALANCE",
    title: "Campus life & perspective",
    text: "Keeping space for friends, family, and genuine curiosity outside the screen.",
  },
];

const BASE = import.meta.env.BASE_URL;

export const galleryMoments = [
  {
    src: `${BASE}images/portfolio/beyond-code.jpg`,
    width: 733,
    height: 900,
    alt: "Abhay spending an evening with a friend at a cafe",
    label: "Beyond the code",
    note: "an evening out with a friend",
    shape: "friends",
    objectPosition: "center 40%",
  },
  {
    src: `${BASE}images/portfolio/college-friends.jpg`,
    width: 900,
    height: 675,
    alt: "Abhay with college classmates after a day on campus",
    label: "Good company",
    note: "campus days & classmates",
    shape: "study",
    objectPosition: "center 42%",
  },
  {
    src: `${BASE}images/portfolio/journey-memory.jpg`,
    width: 762,
    height: 900,
    alt: "Abhay sharing a car ride with his mother",
    label: "The ride home",
    note: "a small family memory",
    shape: "family",
    objectPosition: "center 38%",
  },
  {
    src: `${BASE}images/portfolio/family-smile.jpg`,
    width: 900,
    height: 675,
    alt: "Abhay smiling with his parents during a car ride",
    label: "A familiar smile",
    note: "time with family",
    shape: "family-two",
    objectPosition: "center 40%",
  },
];
