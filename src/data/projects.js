// src/data/projects.js
// Images live in public/assets/projects so they're served as-is.
const img = (name) => `/assets/projects/${name}`;
const hrms1 = img("HRMS1.jpg");
const hrms2 = img("HRMS2.jpg");
const hrms3 = img("HRMS3.jpg");
const hrms4 = img("HRMS4.jpg");
const hrms5 = img("HRMS5.jpg");
const hrms6 = img("HRMS6.jpg");
const hrms7 = img("HRMS7.jpg");
const portfolioImg = img("portfolioimg.png");
const group1 = img("group1.png");
const group2 = img("group2.png");
const todo1 = img("Todo1.png");
const todo2 = img("Todo2.png");


// Illustrated covers are used only where a real screenshot is not available.
const projectCover = (title, category, accent, modules, motif) => {
  const esc = (value) => String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
  const art = {
    chart: '<path d="M0 116 L35 95 62 105 101 48 137 70 180 12" fill="none" stroke="currentColor" stroke-width="5"/><path d="M0 116 L35 95 62 105 101 48 137 70 180 12 V140 H0Z" fill="currentColor" opacity=".12"/>',
    research: '<circle cx="90" cy="70" r="30" fill="none" stroke="currentColor" stroke-width="3"/><path d="M90 40V0M90 100V140M60 70H10M120 70H170M68 48L30 10M112 92L150 130M112 48L150 10M68 92L30 130" stroke="currentColor" stroke-width="2"/><g fill="currentColor"><circle cx="90" cy="70" r="9"/><circle cx="90" cy="0" r="5"/><circle cx="170" cy="70" r="5"/><circle cx="10" cy="70" r="5"/><circle cx="90" cy="140" r="5"/></g>',
    grid: '<g stroke="currentColor" stroke-width="2" fill="currentColor" fill-opacity=".1"><rect x="0" y="10" width="82" height="56" rx="7"/><rect x="98" y="10" width="82" height="56" rx="7"/><rect x="0" y="82" width="82" height="56" rx="7"/><rect x="98" y="82" width="82" height="56" rx="7"/></g><g stroke="currentColor" stroke-width="3"><path d="M18 38h46M116 38h46M18 110h46M116 110h46"/></g>',
    dragon: '<path d="M90 4L166 42 148 105 90 142 32 105 14 42Z" fill="currentColor" fill-opacity=".1" stroke="currentColor" stroke-width="3"/><path d="M35 45L90 70 145 45 112 107 90 120 68 107Z" fill="none" stroke="currentColor" stroke-width="4"/><circle cx="90" cy="70" r="8" fill="currentColor"/>'
  };
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="540" viewBox="0 0 960 540"><defs><linearGradient id="bg" x2="1" y2="1"><stop stop-color="#07111b"/><stop offset="1" stop-color="#030609"/></linearGradient><pattern id="grid" width="36" height="36" patternUnits="userSpaceOnUse"><path d="M36 0H0V36" fill="none" stroke="#ffffff" opacity=".045"/></pattern></defs><rect width="960" height="540" fill="url(#bg)"/><rect width="960" height="540" fill="url(#grid)"/><rect x="25" y="25" width="910" height="490" rx="22" fill="none" stroke="${accent}" stroke-opacity=".4"/><path d="M55 52h55M55 52v55M905 488h-55M905 488v-55" stroke="${accent}" stroke-width="3"/><text x="62" y="90" font-family="monospace" font-size="17" fill="${accent}" letter-spacing="2">PROJECT OVERVIEW / ILLUSTRATED</text><text x="62" y="161" fill="#f1f5f9" font-family="Arial,sans-serif" font-weight="700" font-size="${title.length>24?34:46}">${esc(title)}</text><text x="62" y="205" fill="#9ca9b5" font-family="monospace" font-size="20">${esc(category)}</text><g transform="translate(650 236) scale(1.2)" color="${accent}">${art[motif]}</g>${modules.map((label,i)=>`<g transform="translate(62 ${254+i*66})"><rect width="490" height="49" rx="8" fill="#0e1a25" stroke="${accent}" stroke-opacity=".28"/><text x="16" y="31" fill="${accent}" font-family="monospace" font-size="16">0${i+1}</text><text x="61" y="31" fill="#e6edf6" font-family="Arial,sans-serif" font-size="20">${esc(label)}</text></g>`).join("")}<text x="62" y="480" fill="#83909e" font-family="monospace" font-size="14">HARSHA VARDHAN / PROJECT PORTFOLIO</text></svg>`;
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
};

export const projects = [
  {
    slug: "ujwala",
    title: "Ujwala — Product Storefront",
    shortDesc: "A business website developed for a handcrafted jute bag shop.",
    desc: "A retail website developed for Ujwala, a product-selling shop offering handcrafted jute bags made by women artisans in Visakhapatnam. This is business website work rather than a personal software project.",
    features: ["Product catalog and occasion browsing", "Interactive bag color customization", "Bag studio and bulk order entry points"],
    tech: [],
    images: [img("ujwala.jpg")],
    link: "https://ujwala-eco-site.vercel.app/",
    github: null,
    year: 2026,
    type: "Business Website",
    status: "In Progress",
    featured: false,
    emoji: "◆",
    accentColor: "#e879a5",
  },
{
  "slug": "researchmind",
  "title": "RESEARCHMIND",
  "shortDesc": "Academic paper discovery and PDF analysis",
  "desc": "Academic paper discovery and PDF analysis. Hybrid retrieval and structured study comparison. Evidence-linked research gap hypotheses and report generation.",
  "features": [
    "Academic paper discovery and PDF analysis",
    "Hybrid retrieval and structured study comparison",
    "Evidence-linked research gap hypotheses and report generation"
  ],
  "tech": [
    "React",
    "FastAPI",
    "Python",
    "SQLite",
    "RAG"
  ],
  "images": [img("researchmind.jpg")],
  "link": "https://researchmind-demo.onrender.com/",
  "github": "https://github.com/Harshavardhan3011/RESEARCHMIND",
  "year": 2026,
  "type": "AI / ML",
  "status": "Completed",
  "featured": true,
  "emoji": "◆",
  "accentColor": "#00ff88",
  "next": "Integrated academic release; future direction: broader evaluation and source coverage."
},
{
  "slug": "janaseva",
  "title": "JANASEVA AI",
  "shortDesc": "Government scheme and certificate discovery",
  "desc": "Government scheme and certificate discovery. Official-source explanations and application links. Citizen workspace and source-validation administration.",
  "features": [
    "Government scheme and certificate discovery",
    "Official-source explanations and application links",
    "Citizen workspace and source-validation administration"
  ],
  "tech": [
    "AI",
    "Web APIs"
  ],
  "images": [img("janaseva.jpg")],
  "link": "https://frontend-alpha-five-81.vercel.app/",
  "github": "https://github.com/Harshavardhan3011/JANASEVA-AI",
  "year": 2026,
  "type": "AI / ML",
  "status": "In Progress",
  "featured": true,
  "emoji": "◆",
  "accentColor": "#00ff88",
  "next": "Expanding verified regional coverage and production ingestion."
},
{
  "slug": "risklens",
  "title": "RiskLens AI",
  "shortDesc": "Synthetic transaction generation and validation",
  "desc": "Synthetic transaction generation and validation. Explainable rule-based alerts and authenticated analyst API. Case workflows and immutable audit history.",
  "features": [
    "Synthetic transaction generation and validation",
    "Explainable rule-based alerts and authenticated analyst API",
    "Case workflows and immutable audit history"
  ],
  "tech": [
    "React",
    "Node.js",
    "PostgreSQL",
    "Prisma",
    "Python"
  ],
  "images": [projectCover("RiskLens AI", "Transaction risk", "#f59e0b", ["Risk assessment","Alert queue","Case audit"], "chart")],
  "link": null,
  "github": "https://github.com/Harshavardhan3011/Risklen-ai",
  "year": 2026,
  "type": "AI / ML",
  "status": "In Progress",
  "featured": false,
  "emoji": "◆",
  "accentColor": "#00ff88",
  "next": "Prototype implementation; further operational testing and deployment validation."
},
{
  "slug": "dragon-up",
  "title": "Dragon Up",
  "shortDesc": "Gaming community interface, news and guild management",
  "desc": "Gaming community interface, news and guild management. YouTube integration and administrative modules. Migration preview with isolated staging schema.",
  "features": [
    "Gaming community interface, news and guild management",
    "YouTube integration and administrative modules",
    "Migration preview with isolated staging schema"
  ],
  "tech": [
    "Next.js",
    "React",
    "PostgreSQL",
    "Prisma"
  ],
  "images": [projectCover("Dragon Up", "Gaming community", "#22c55e", ["Guild roster","Media hub","News & events"], "dragon")],
  "link": null,
  "github": "https://github.com/Harshavardhan3011/Dragon_community",
  "year": 2026,
  "type": "Web App",
  "status": "In Progress",
  "featured": false,
  "emoji": "◆",
  "accentColor": "#00ff88",
  "next": "Data migration, integration configuration and production verification remain."
},
{
  "slug": "skill-gap",
  "title": "SkillGap Analyzer",
  "shortDesc": "Resume and job description skill extraction",
  "desc": "Resume and job description skill extraction. Weighted match scoring and missing-skill prioritization. Learning roadmap and analysis history.",
  "features": [
    "Resume and job description skill extraction",
    "Weighted match scoring and missing-skill prioritization",
    "Learning roadmap and analysis history"
  ],
  "tech": [
    "Python",
    "Flask",
    "SQLite"
  ],
  "images": [projectCover("SkillGap Analyzer", "Career intelligence", "#2dd4bf", ["Resume skills","Role requirements","Learning roadmap"], "chart")],
  "link": null,
  "github": "https://github.com/Harshavardhan3011/skill_Gap_Analyzer",
  "year": 2026,
  "type": "AI / ML",
  "status": "Completed",
  "featured": false,
  "emoji": "◆",
  "accentColor": "#00ff88",
  "next": "Working rule-based application; potential future semantic matching."
},
{
  "slug": "placement",
  "title": "Student Placement Prediction",
  "shortDesc": "Student registration and interview evaluation",
  "desc": "Student registration and interview evaluation. Placement probability and recommendations. Analytics and model metrics.",
  "features": [
    "Student registration and interview evaluation",
    "Placement probability and recommendations",
    "Analytics and model metrics"
  ],
  "tech": [
    "React",
    "Node.js",
    "Express",
    "Python"
  ],
  "images": [projectCover("Student Placement Prediction", "Placement analytics", "#60a5fa", ["Registration","Interview","Prediction"], "chart")],
  "link": null,
  "github": "https://github.com/Harshavardhan3011/placement-prediction",
  "year": 2026,
  "type": "AI / ML",
  "status": "Completed",
  "featured": false,
  "emoji": "◆",
  "accentColor": "#00ff88",
  "next": "Implemented full-stack application; future model validation."
},
{
  "slug": "mystery",
  "title": "AI Mystery Room",
  "shortDesc": "AI-generated mystery cases",
  "desc": "AI-generated mystery cases. Clue discovery, hints and scoring. Backend validation and unit tests.",
  "features": [
    "AI-generated mystery cases",
    "Clue discovery, hints and scoring",
    "Backend validation and unit tests"
  ],
  "tech": [
    "React",
    "Express",
    "MongoDB",
    "Gemini"
  ],
  "images": [img("mystery.jpg")],
  "link": "https://client-eight-lyart-78.vercel.app/",
  "github": "https://github.com/Harshavardhan3011/ai-mystery-room",
  "year": 2026,
  "type": "AI / ML",
  "status": "In Progress",
  "featured": false,
  "emoji": "◆",
  "accentColor": "#00ff88",
  "next": "Live integration and production configuration require verification."
},
{
  "slug": "macrosnap",
  "title": "MacroSnap",
  "shortDesc": "Meal photo or text interpretation",
  "desc": "Meal photo or text interpretation. Conversation context. WhatsApp summary integration.",
  "features": [
    "Meal photo or text interpretation",
    "Conversation context",
    "WhatsApp summary integration"
  ],
  "tech": [
    "Python",
    "Streamlit",
    "Gemini",
    "Twilio"
  ],
  "images": [img("macrosnap.jpg")],
  "link": "https://ai-chatbot-7rbyqw79upwzteuamktwwq.streamlit.app/",
  "github": "https://github.com/Harshavardhan3011/ai-chatbot",
  "year": 2026,
  "type": "AI / ML",
  "status": "Completed",
  "featured": false,
  "emoji": "◆",
  "accentColor": "#00ff88",
  "next": "Documented application; external integrations require configured credentials."
},
{
  "slug": "novaedge",
  "title": "NovaEdge Academy",
  "shortDesc": "Responsive academy website",
  "desc": "Responsive academy website. Program tracks and course catalog. Inquiry forms and reusable components.",
  "features": [
    "Responsive academy website",
    "Program tracks and course catalog",
    "Inquiry forms and reusable components"
  ],
  "tech": [
    "Next.js",
    "TypeScript",
    "Tailwind CSS"
  ],
  "images": [projectCover("NovaEdge Academy", "Academy platform", "#fb923c", ["Program tracks","Course catalog","Inquiry forms"], "grid")],
  "link": null,
  "github": "https://github.com/Harshavardhan3011/NovaEdge",
  "year": 2026,
  "type": "Web App",
  "status": "Completed",
  "featured": false,
  "emoji": "◆",
  "accentColor": "#00ff88",
  "next": "Frontend implementation; backend integration is a possible extension."
},
{
  "slug": "studybot",
  "title": "StudyBot Notifications",
  "shortDesc": "Recurring task scheduling",
  "desc": "Recurring task scheduling. Desktop and Telegram notifications. Priority and history management.",
  "features": [
    "Recurring task scheduling",
    "Desktop and Telegram notifications",
    "Priority and history management"
  ],
  "tech": [
    "Python",
    "SQLite",
    "APScheduler"
  ],
  "images": [projectCover("StudyBot Notifications", "Automation scheduler", "#22d3ee", ["Task planning","Scheduling","Notifications"], "grid")],
  "link": null,
  "github": "https://github.com/Harshavardhan3011/StudyBot_notifications",
  "year": 2026,
  "type": "Tool",
  "status": "Completed",
  "featured": false,
  "emoji": "◆",
  "accentColor": "#00ff88",
  "next": "Documented scheduler implementation; future enhancements optional."
},
{
  "slug": "ryu",
  "title": "Ryu Instagram Notify",
  "shortDesc": "Profile monitoring and Discord notifications",
  "desc": "Profile monitoring and Discord notifications. Media relay and duplicate handling.",
  "features": [
    "Profile monitoring and Discord notifications",
    "Media relay and duplicate handling"
  ],
  "tech": [
    "Python",
    "Discord"
  ],
  "images": [projectCover("Ryu Instagram Notify", "Social notifications", "#f472b6", ["Profile monitor","Media relay","Discord alerts"], "research")],
  "link": null,
  "github": "https://github.com/Harshavardhan3011/Ryu_insta_notify",
  "year": 2026,
  "type": "Tool",
  "status": "Completed",
  "featured": false,
  "emoji": "◆",
  "accentColor": "#00ff88",
  "next": "Documented bot implementation; ongoing integration reliability depends on external services."
},
{
  "slug": "rudra",
  "title": "RUDRA Discord Bot",
  "shortDesc": "Modular command and event architecture",
  "desc": "Modular command and event architecture. Server management and security modules. Database abstraction.",
  "features": [
    "Modular command and event architecture",
    "Server management and security modules",
    "Database abstraction"
  ],
  "tech": [
    "TypeScript",
    "Discord.js",
    "SQLite"
  ],
  "images": [projectCover("RUDRA Discord Bot", "Discord automation", "#818cf8", ["Command modules","Event handlers","Server tools"], "dragon")],
  "link": null,
  "github": "https://github.com/Harshavardhan3011/Rudrabot-god-mode",
  "year": 2026,
  "type": "Tool",
  "status": "In Progress",
  "featured": false,
  "emoji": "◆",
  "accentColor": "#00ff88",
  "next": "Boilerplate and modules; end-to-end command coverage needs verification."
},
  {
    slug: "3d-portfolio",
    title: "3D Gamer × Developer Portfolio",
    shortDesc: "A scroll-driven WebGL journey: one 3D world that reshapes itself as you move through every section.",
    desc: "This site. A single continuous scroll experience where a live Three.js world — a crystal core orbited by three blade-like light rings — morphs, recolours and warps in sync with each section, layered under GSAP-choreographed content.",
    features: [
      "Sliced-screen cinematic intro",
      "Scroll-synced 3D world with bloom post-processing",
      "Skill globe rendered inside the scene",
      "Pinned horizontal project gallery with 3D card rotation",
      "Scroll-rotated 3D game carousel with a clip player",
      "Lenis smooth scrolling + GSAP ScrollTrigger",
      "Lighter rendering path for mobile devices",
      "Deep links for every section",
    ],
    tech: ["React", "Vite", "Tailwind CSS", "Three.js", "React Three Fiber", "Drei", "GSAP", "Lenis"],
    images: [img("portfolio-3d.jpg"), portfolioImg],
    link: "https://harshavardhan.codxa-agency.online/",
    github: "https://github.com/Harshavardhan3011/3D_portfolio",
    year: 2025,
    type: "3D Portfolio",
    status: "Completed",
    featured: true,
    emoji: "🌐",
    accentColor: "#00ff88",
  },
  {
    slug: "hrms",
    title: "HRMS — Human Resource Management System",
    shortDesc: "Full-featured HRMS dashboard with admin, HR, employee roles, attendance, leave, and payroll.",
    desc: "A complete Human Resource Management System with role-based navigation for Admin, HR, and Employee. Includes attendance management, leave requests, payroll simulation, and department tracking.",
    features: [
      "Admin, HR & Employee role-based dashboards",
      "Attendance tracking system",
      "Leave management & approvals",
      "Payroll simulation module",
      "Responsive design for all screen sizes",
      "Clean UI with Tailwind CSS",
    ],
    tech: ["React", "Tailwind CSS", "Vite"],
    images: [hrms1, hrms2, hrms3, hrms4, hrms5, hrms6, hrms7],
    link: "https://human-resource-management-system-gold.vercel.app/login",
    github: "https://github.com/Harshavardhan3011/HRMS",
    year: 2025,
    type: "Web App",
    status: "Completed",
    featured: true,
    emoji: "📊",
    accentColor: "#06b6d4",
  },
  {
    slug: "portfolio",
    title: "Personal Portfolio Website",
    shortDesc: "Responsive portfolio showcasing projects, skills, and resume with clean modern UI.",
    desc: "A personal portfolio website built with React and Tailwind CSS to showcase projects, skills, education, and contact information. Features smooth animations, responsive design, and modern card layouts.",
    features: [
      "Animated hero section",
      "Project showcase with filters",
      "Skills progress display",
      "Education timeline",
      "Contact form with EmailJS",
      "Fully responsive layout",
    ],
    tech: ["React", "Tailwind CSS", "Vite"],
    images: [projectCover("Personal Portfolio Website", "Developer portfolio", "#a78bfa", ["Profile","Projects","Contact"], "grid")],
    link: null,
    github: "https://github.com/Harshavardhan3011/portfolio",
    year: 2025,
    type: "Portfolio",
    status: "Completed",
    featured: false,
    emoji: "🚀",
    accentColor: "#a78bfa",
  },
  {
    slug: "feedback-form",
    title: "Feedback Form Website",
    shortDesc: "Modern feedback form with validation, clean UI, and real-time error handling.",
    desc: "A feature-rich feedback form application with form validation using Formik and Yup, responsive design, and clean user experience.",
    features: [
      "Real-time form validation",
      "Formik + Yup schema validation",
      "Responsive feedback UI",
      "Success/error state handling",
      "Clean Bootstrap styling",
    ],
    tech: ["React", "Formik", "Yup", "Bootstrap"],
    images: [group1, group2],
    link: "https://feedback-form-iota-fawn.vercel.app/",
    github: "https://github.com/Harshavardhan3011/Feedback_form",
    year: 2025,
    type: "Form / UI",
    status: "Completed",
    featured: false,
    emoji: "📝",
    accentColor: "#34d399",
  },
  {
    slug: "todo",
    title: "To Do List App",
    shortDesc: "Clean productivity task manager with add, delete, and complete functionality.",
    desc: "A productivity-focused To Do List application with task management features including add, delete, and mark complete. Built with React and clean UI.",
    features: [
      "Add, edit, and delete tasks",
      "Mark tasks as complete",
      "Local state management",
      "Clean minimalist UI",
      "Mobile responsive",
    ],
    tech: ["React", "Tailwind CSS"],
    images: [todo1, todo2],
    link: "https://to-do-list-nine-rosy-67.vercel.app/",
    github: "https://github.com/Harshavardhan3011/to_do_list",
    year: 2024,
    type: "Tool",
    status: "Completed",
    featured: false,
    emoji: "✅",
    accentColor: "#fbbf24",
  },
];
