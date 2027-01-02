export interface Project {
  id: string;
  title: string;
  shortDesc: string;
  contribution: string;
  category: string;
  preview: { src: string; alt: string };
  longDesc: string[];
  tags: string[];
  status: "live" | "wip" | "archived";
  liveUrl?: string;
  githubUrl?: string;
  platform?: string;
}

export const projects: Project[] = [
  {
  id: "cloudvault",
  title: "CloudVault",
  category: "Cloud storage",
  contribution: "I built the React file manager and the FastAPI endpoints for uploads, permissions, and sharing.",
  preview: { src: "/projects/cloudvault-home.webp", alt: "CloudVault homepage with a mint background and colorful folder shelf" },
  shortDesc:
    "A personal drive for organizing files, previewing documents, and sharing them by link.",
  longDesc: [
    "Built an end-to-end full-stack application using React, Vite, Tailwind CSS, FastAPI, SQLAlchemy, PostgreSQL (Supabase), and Supabase Object Storage with a scalable client-server architecture.",
    "Implemented JWT-based authentication, protected routes, profile management, secure REST APIs, and user-isolated file and folder access.",
    "Developed comprehensive file management features including drag-and-drop uploads, multi-file uploads, nested folders, file previews, search, sorting, restore, trash, and public file sharing.",
    "Designed an interactive dashboard with storage analytics, activity feed, recent files, responsive layouts, dark/light themes, and smooth Framer Motion animations.",
    "Integrated Supabase PostgreSQL and Object Storage for secure cloud storage, with production deployment using Render for the FastAPI backend and Vercel for the React frontend.",
    "Configured production-ready deployment with environment-based configuration, CORS handling, JWT security, and responsive cross-device support.",
  ],
  tags: [
    "React","Vite","Tailwind CSS","FastAPI","Python","SQLAlchemy","PostgreSQL","Supabase","JWT","Framer Motion"
  ],
  status: "live",
  liveUrl: "https://cloudvault18.vercel.app",
  githubUrl: "https://github.com/Yash4307/CloudVault",
  platform: "Vercel",
 },
  {
  id: "movierater",
  title: "MovieRater",
  category: "Film discovery",
  preview: { src: "/projects/movierater.webp", alt: "MovieRater live film discovery interface" },
  contribution: "I connected two movie APIs to a Flask and MySQL app and built its search, reviews, and watchlists.",
  shortDesc:
    "Find a film, save it for later, and share a review with other moviegoers.",
  longDesc: [
    "Built end-to-end full-stack application with Python,Flask, SQLAlchemy, MySQL, JavaScript, HTML/CSS — structured for scalability with migration-ready DB workflows and connection pooling.",
    "Implemented role-based access control with separate admin dashboard and user management actions.",
    "Built social features including community feed, user profiles, review likes/hearts, and watchlist management.",
    "Added real-time UX with AJAX live search suggestions and dynamic client-side updates.",
    "Integrated IMDb/OMDb and TMDB APIs for movie metadata, posters, ratings, and trending content.",
    "Deployed on Render with environment-based secrets and production-ready database configuration.",
  ],
  tags: ["Python", "Flask", "SQLAlchemy", "MySQL", "JavaScript", "AJAX", "OMDb API", "TMDB"],
  status: "live",
  liveUrl: "https://movie-rater-3y6w.onrender.com",   // ← replace with your Render URL
  githubUrl: "https://github.com/Yash4307/Movie-Rater", // ← replace with your actual repo name
  platform: "Render",
},
  {
    id: "safeprompt",
    title: "SafePrompt Scanner",
    category: "AI security",
    preview: { src: "/projects/safeprompt-current.webp", alt: "SafePrompt Scanner showing text, webpage URL, and file upload inputs beside statistics and scan history" },
    contribution: "I built the Flask scanner and connected its risk checks to the summarization workflow.",
    shortDesc:
      "Detects prompt injection attacks in user input and webpages before they reach LLMs — with multi-layered defense and safe summarization.",
    longDesc: [
      "Built a web-based tool to detect prompt injection attacks in user input and webpages before they reach Large Language Models.",
      "Implemented multi-layered detection including regex patterns, strong/mild injection identification, and invisible character scanning (zero-width spaces, Unicode tricks).",
      "Integrated safe summarization using Groq API — only processes content when risk is Low, preventing prompt injection exploits.",
      "Features include scan history, real-time statistics, export functionality, and a cyberpunk-themed UI with Matrix rain animation.",
      "Demonstrates practical understanding of AI security risks and defensive prompt engineering.",
    ],
    tags: ["Python", "Flask", "Groq API", "AI Security", "Prompt Engineering"],
    status: "live",
    liveUrl: "https://safeprompt-scanner.onrender.com", // <-- update this
    githubUrl: "https://github.com/Yash4307/safeprompt-scanner", // <-- update this
    platform: "Render",
  },
];
