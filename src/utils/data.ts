// TypeScript Interfaces for Portfolio Data

export interface PersonalInfo {
  name: string;
  titles: string[];
  email: string;
  phone?: string;
  location: string;
  bio: string;
  resumeUrl: string;
  socialLinks: {
    github?: string;
    linkedin?: string;
    twitter?: string;
    website?: string;
    email?: string;
  };
}

export interface Skill {
  name: string;
  icon: string; // Path to PNG image
  category: 'programming' | 'frontend' | 'backend' | 'database' | 'devops' | 'genai' | 'other';
}

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  imageUrl?: string;
  featured: boolean;
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  location: string;
  startDate: string;
  endDate: string | 'Present';
  description: string[];
  technologies: string[];
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  location: string;
  startDate: string;
  endDate: string | 'Present';
  gpa?: string;
  achievements?: string[];
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  issueDate: string;
  expiryDate?: string;
  credentialId?: string;
  credentialUrl?: string;
  imageUrl?: string;
}

// Portfolio Data
export const personalInfo: PersonalInfo = {
  name: "Mukul Pretham",
  titles: ["Full Stack Developer","DevOps Engineer", "ML Engineer","AI Engineer" ],
  email: "mukulpretham@gmail.com",
  location: "Hyderabad, India",
  bio: "Passionate backend and frontend developer with expertise in building scalable web applications, DevOps practices, and Generative AI solutions. Love solving complex problems and creating innovative solutions.",
  resumeUrl: "https://docs.google.com/document/d/14R_tJDant8BijGjKHib1lKjGGvSvLeKjZj7jKb7Qh_E/edit?usp=sharing",
  socialLinks: {
    github: "https://github.com/MukulPretham",
    linkedin: "https://www.linkedin.com/in/mukul-pretham-bb6550223",
  },
};

export const skills: Skill[] = [
  // Programming Languages
  { name: "C", icon: "/skills/c.png", category: "programming" },
  { name: "Java", icon: "/skills/java.png", category: "programming" },
  { name: "JavaScript", icon: "/skills/javascript.png", category: "programming" },
  { name: "TypeScript", icon: "/skills/typescript.png", category: "programming" },
  { name: "Python", icon: "/skills/python.png", category: "programming" },
  { name: "Go", icon: "/skills/go.png", category: "programming" },
  
  // Frontend Technologies
  { name: "HTML5", icon: "/skills/html.png", category: "frontend" },
  { name: "CSS3", icon: "/skills/css.png", category: "frontend" },
  { name: "Tailwind CSS", icon: "/skills/tailwind.png", category: "frontend" },
  { name: "React", icon: "/skills/react.png", category: "frontend" },
  { name: "Next.js", icon: "/skills/nextjs.png", category: "frontend" },
  
  // Backend Technologies
  { name: "Node.js", icon: "/skills/nodejs.png", category: "backend" },
  { name: "Express", icon: "/skills/express.png", category: "backend" },
  { name: "Gin", icon: "/skills/gin.png", category: "backend" },
  
  // Databases
  { name: "MongoDB", icon: "/skills/mongodb.png", category: "database" },
  { name: "MySQL", icon: "/skills/mysql.png", category: "database" },
  { name: "PostgreSQL", icon: "/skills/postgresql.png", category: "database" },
  
  // DevOps
  { name: "Linux", icon: "/skills/linux.png", category: "devops" },
  { name: "Git", icon: "/skills/git.png", category: "devops" },
  { name: "Docker", icon: "/skills/docker.png", category: "devops" },
  { name: "GitHub Actions", icon: "/skills/github-actions.png", category: "devops" },
  { name: "AWS", icon: "/skills/aws.png", category: "devops" },
  { name: "Kubernetes", icon: "/skills/kubernetes.png", category: "devops" },
  
  // GenAI
  { name: "LangChain", icon: "/skills/langchain.png", category: "genai" },
  { name: "LangGraph", icon: "/skills/langgraph.png", category: "genai" },
  { name: "Chroma DB", icon: "/skills/chroma.png", category: "genai" },
  { name: "n8n", icon: "/skills/n8n.png", category: "genai" },
  
  // Others
  { name: "Redis", icon: "/skills/redis.png", category: "other" },
  { name: "Postman", icon: "/skills/postman.png", category: "other" },
  { name: "Pandas", icon: "/skills/pandas.png", category: "other" },
  { name: "Jupyter", icon: "/skills/jupyter.png", category: "other" },
  { name: "TensorFlow", icon: "/skills/tensorflow.png", category: "other" },
];

export const projects: Project[] = [
  {
    id: "betterup",
    title: "BetterUp",
    description: "A comprehensive platform for personal development and coaching with full-stack implementation.",
    longDescription: "Built a complete full-stack application with user authentication, coaching sessions, progress tracking, and production services. Includes both frontend and backend components with high availability and scalability.",
    technologies: ["Next.js", "Go Lang", "redis", "PostgreSQL", "AWS", "Docker", "Kubernetes", "GitHub Actions"],
    githubUrl: "https://github.com/MukulPretham/BetterUp",
    liveUrl: "", // Add live URL when available
    featured: true,
  },
  {
    id: "docforge",
    title: "DocForge",
    description: "AI-powered document generation and processing platform.",
    longDescription: "Built an intelligent document generation system using Generative AI technologies for automated document creation and processing.",
    technologies: ["NextJS", "FastAPI", "LangGraph", "Python", "Chroma DB"],
    githubUrl: "https://github.com/MukulPretham/DocForge", // Add GitHub URL when available
    liveUrl: "", // Add live URL when available
    featured: true,
  },
  {
    id: "codedrop",
    title: "CodeDrop",
    description: "A platform for sharing and discovering code snippets.",
    longDescription: "Created a code sharing platform with syntax highlighting, search functionality, and user profiles.",
    technologies: ["React", "Node.js", "MongoDB"],
    githubUrl: "https://github.com/MukulPretham/CodeDrop",
    liveUrl: "", // Add live URL when available
    featured: true,
  },
  {
    id: "algo-arena",
    title: "Algo Arena",
    description: "Competitive programming platform for algorithm challenges.",
    longDescription: "Built a platform for competitive programming with real-time leaderboards and problem solving.",
    technologies: ["NextJS", "PostgreSQL", "AWS"],
    githubUrl: "https://github.com/MukulPretham/algo-arena",
    liveUrl: "", // Add live URL when available
    featured: true,
  },
];

export const experiences: Experience[] = [
  // Add your work experience here
  // Example:
  // {
  //   id: "exp1",
  //   company: "Company Name",
  //   position: "Software Engineer",
  //   location: "City, Country",
  //   startDate: "2023-01",
  //   endDate: "Present",
  //   description: [
  //     "Developed and maintained web applications",
  //     "Collaborated with cross-functional teams",
  //   ],
  //   technologies: ["React", "Node.js", "TypeScript"],
  // },
];

export const education: Education[] = [
  // Add your education here
  // Example:
  // {
  //   id: "edu1",
  //   institution: "University Name",
  //   degree: "Bachelor of Science",
  //   field: "Computer Science",
  //   location: "City, Country",
  //   startDate: "2019",
  //   endDate: "2023",
  //   gpa: "3.8/4.0",
  // },
];

export const certifications: Certification[] = [
  {
    id: "fcc-backend",
    name: "Back End Development and APIs",
    issuer: "freeCodeCamp",
    issueDate: "2024",
    credentialUrl: "https://www.freecodecamp.org/certification/MukulPretham/back-end-development-and-apis",
  },
  {
    id: "coursera-cert",
    name: "Coursera Certification",
    issuer: "Coursera",
    issueDate: "2024",
    credentialUrl: "https://www.coursera.org/account/accomplishments/verify/ZSH8RGG9GRBT",
  },
];

// Helper functions to get data by category
export const getSkillsByCategory = (category: Skill['category']) => {
  return skills.filter(skill => skill.category === category);
};

export const getFeaturedProjects = () => {
  return projects.filter(project => project.featured);
};

export const getAllProjects = () => {
  return projects;
};

