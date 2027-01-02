export const personal = {
  name: "Yash Gawade",
  role: "Software Developer",
  location: "Pune, India",
  email: "gawadeyash016@gmail.com",
  github: "https://github.com/Yash4307",
  x: "https://x.com/Yash_4306",
  awsBuilder: "https://builder.aws.com/community/@yash4306",
  linkedin: "https://linkedin.com/in/yash-gawade-98a94a26b/",
  resume: "https://drive.google.com/file/d/1IOwBdMqIjRWzbOnOlq8k69vTtT_F8cj3/view?usp=drive_link",

  tagline: "I build full-stack web applications with React, Python, and SQL.",
  bio: "Based in Pune, I build web applications and have a particular interest in backend systems and applied AI.",

  skills: [
    "Python", "Machine Learning", "Data Science", "Data Analysis",
    "LLMs", "RAG", "Prompt Engineering", "AI Security",
    "Flask", "Pandas", "Scikit-learn", "Groq API", "HuggingFace",
    "NLP", "Jupyter", "SQL",
  ],

  focusAreas: ["ML", "DS", "DA", "AI Engineering"],
  openToWork: true,
};

export const certifications = [
  {
    title: "Oracle Certified Data Science Professional",
    issuer: "Oracle",
    date: "2025",
    verifyUrl: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=7A41CCE5B280E5236084E8A1BB5103281505659DD3ED64E986B24EB60C153533",
    tags: ["AI", "Oracle Cloud", "ML", "OCI Data Science"],
  },
  {
    title: "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate",
    issuer: "Oracle",
    date: "2025",
    verifyUrl: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=D701E77E14A5C1C86A4AFC1A7F13A8E3E6527AF73D7D134AC9F3C88897284D73",
    tags: ["AI", "Oracle Cloud", "ML"],
  },
  {
    title: "NPTEL Big Data Computing",
    issuer: "Swayam NPTEL",
    date: "2025",
    verifyUrl: "https://archive.nptel.ac.in/noc/Ecertificate/?q=NPTEL25CS131S116690253210494214",
    tags: ["Big Data", "Big Data Analytics", "Apache Spark", "Hadoop"],
  },
  {
    title: "NPTEL Edge Computing",
    issuer: "Swayam NPTEL",
    date: "2025",
    verifyUrl: "https://archive.nptel.ac.in/noc/Ecertificate/?q=NPTEL25CS28S34060018401276037",
    tags: ["Edge Computing", "Cloud Computing"],
  },
];

export const techStack = [
  { group: "Languages & markup", tools: [
    ["Python", "python"], ["JavaScript", "javascript"], ["TypeScript", "typescript"],
    ["PHP", "php"], ["HTML5", "html-5"], ["CSS3", "css-3"],
  ] },
  { group: "Databases", tools: [["MySQL", "mysql-icon"], ["PostgreSQL", "postgresql"]] },
  { group: "Frameworks & tools", tools: [
    ["React", "react"], ["Next.js", "nextjs-icon"], ["Flask", "flask"], ["FastAPI", "fastapi"],
    ["Git", "git-icon"], ["GitHub", "github-icon"],
  ] },
  { group: "AI tools & APIs", tools: [
    ["Gemini", "google-gemini-icon"], ["Claude", "claude-icon"], ["Google AI Studio", "aistudio"],
    ["ChatGPT", "openai-icon"], ["Groq API", "groq"],
  ] },
  { group: "Currently learning", tools: [["Ubuntu 22.04 LTS", "ubuntu"], ["AWS", "aws"]] },
] as const;

export const internship = {
  role: "Software Developer Intern",
  company: "Trident Web Infoservice Pvt. Ltd.",
  dates: "Jan 2026 – May 2026",
  location: "Pune, India",
  highlights: [
    "Built the Teacher Dashboard end-to-end, implementing classroom management, assignment handling, and role-specific workflows with attention to user experience and requirements.",
    "Developed an MCQ examination module supporting 500+ questions, including automated evaluation for objective tests and workflows for manual assessment.",
    "Implemented anti-cheating controls such as tab-switch detection, copy-paste restrictions, and developer-tools blocking to support exam integrity.",
    "Built a teacher–student notification system and tested features incrementally, debugging issues as they surfaced during development.",
  ],
  stack: ["PHP", "MySQL", "JavaScript", "HTML", "CSS"],
  demo: "https://campuslms.whf.bz/",
  github: "https://github.com/Yash4307/Learning-Management-System",
};

export const education = [
  { degree: "M.Sc. in Computer Applications", institution: "Modern College, Pune", dates: "2024–2026", gpa: "9.43" },
  { degree: "B.Sc. in Computer Science", institution: "Nowrosjee Wadia College, Pune", dates: "2021–2024", gpa: "6.94" },
];

export const hackathons = [
  {
    name: "Skill India Hackathon",
    date: "September 2025",
    project: "MindSutra",
    theme: "MedTech / BioTech / HealthTech",
    problemStatement:
      "Development of a digital mental health and psychological support system for students in higher education.",
    description:
      "Built MindSutra — a digital mental health support platform for higher education students. Qualified Round 1 at college level as part of a 4-member team.",
    result: "Qualified Round 1",
    type: "Team · 4 Members",
    skills: ["Team Building", "Collaboration", "Leadership", "Communication", "Time Management"],
  },
  {
    name: "Replit 10th Anniversary Buildathon",
    date: "2025",
    project: "FitMate AI",
    theme: "Open / Fitness Tech",
    problemStatement:
      "Making fitness guidance more accessible and beginner-friendly through AI-powered personalization.",
    description:
      "Built FitMate AI — an adaptive gym assistant that generates personalized workout routines and Indian diet plans based on user goals, BMI, experience level, and calorie requirements. Features voice commands, exercise coaching, and progress tracking.",
    result: "Completed",
    type: "Solo",
    skills: ["Problem Solving", "Time Management", "Prompt Engineering"],
    liveUrl: "https://fitmate-ai.onrender.com",
    githubUrl: "",
  },
];
