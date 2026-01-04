"use client";

import { skills, getSkillsByCategory, type Skill } from "@/utils/data";
import Image from "next/image";
import { useState } from "react";

// Map skill names to DevIcons CDN URLs (colored icons)
const getIconUrl = (skillName: string): string => {
  const iconMap: Record<string, string> = {
    // Programming Languages
    'C': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg',
    'Java': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg',
    'JavaScript': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
    'TypeScript': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg',
    'Python': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
    'Go': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/go/go-original.svg',
    
    // Frontend
    'HTML5': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg',
    'CSS3': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg',
    'Tailwind CSS': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg',
    'React': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
    'Next.js': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg',
    
    // Backend
    'Node.js': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
    'Express': 'https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/express.svg',
    'Gin': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/go/go-original.svg',
    
    // Databases
    'MongoDB': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg',
    'MySQL': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg',
    'PostgreSQL': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg',
    
    // DevOps
    'Linux': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg',
    'Git': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg',
    'Docker': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg',
    'GitHub Actions': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg',
    'AWS': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original.svg',
    'Kubernetes': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg',
    
    // GenAI
    'LangChain': 'https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/langchain.svg',
    'LangGraph': 'https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/langchain.svg',
    'Chroma DB': 'https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/chromadb.svg',
    'n8n': 'https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/n8n.svg',
    
    // Others
    'Redis': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg',
    'Postman': 'https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/postman.svg',
    'Pandas': 'https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/pandas.svg',
    'Jupyter': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jupyter/jupyter-original.svg',
    'TensorFlow': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg',
  };
  
  return iconMap[skillName] || '';
};

// Fallback component for missing images
const SkillIcon = ({ skill }: { skill: Skill }) => {
  const [loadState, setLoadState] = useState<'cdn' | 'local' | 'fallback'>('cdn');
  const cdnUrl = getIconUrl(skill.name);

  // Show initials as final fallback
  if (loadState === 'fallback') {
    const initials = skill.name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
    
    return (
      <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white font-bold text-lg animate-pulse-slow">
        {initials}
      </div>
    );
  }

  // Try CDN first if available
  if (loadState === 'cdn' && cdnUrl) {
    // Special handling for Express - needs white filter
    const isExpress = skill.name === 'Express';
    return (
      <div className="w-16 h-16 relative flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
        <Image
          src={cdnUrl}
          alt={skill.name}
          width={64}
          height={64}
          className={`object-contain filter drop-shadow-lg group-hover:drop-shadow-2xl transition-all duration-300 ${isExpress ? 'brightness-0 invert' : ''}`}
          onError={() => {
            // If CDN fails, try local if available
            if (skill.icon && skill.icon.startsWith('/')) {
              setLoadState('local');
            } else {
              setLoadState('fallback');
            }
          }}
        />
      </div>
    );
  }

  // Try local if CDN not available or failed
  if (loadState === 'local' && skill.icon && skill.icon.startsWith('/')) {
    return (
      <div className="w-16 h-16 relative flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
        <Image
          src={skill.icon}
          alt={skill.name}
          width={64}
          height={64}
          className="object-contain filter drop-shadow-lg group-hover:drop-shadow-2xl transition-all duration-300"
          onError={() => setLoadState('fallback')}
        />
      </div>
    );
  }

  // Default: try CDN if available, otherwise fallback
  if (cdnUrl) {
    // Special handling for Express - needs white filter
    const isExpress = skill.name === 'Express';
    return (
      <div className="w-16 h-16 relative flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
        <Image
          src={cdnUrl}
          alt={skill.name}
          width={64}
          height={64}
          className={`object-contain filter drop-shadow-lg group-hover:drop-shadow-2xl transition-all duration-300 ${isExpress ? 'brightness-0 invert' : ''}`}
          onError={() => setLoadState('fallback')}
        />
      </div>
    );
  }

  // Final fallback
  const initials = skill.name
    .split(' ')
    .map(word => word[0])
    .join('')
    .toUpperCase()
    .substring(0, 2);
  
  return (
    <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white font-bold text-lg animate-pulse-slow">
      {initials}
    </div>
  );
};

const categoryLabels: Record<Skill['category'], string> = {
  programming: "Programming",
  frontend: "Frontend",
  backend: "Backend",
  database: "Database",
  devops: "DevOps",
  genai: "GenAI",
  other: "Other",
};

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<Skill['category'] | 'all'>('all');
  
  const categories: (Skill['category'] | 'all')[] = ['all', 'programming', 'frontend', 'backend', 'database', 'devops', 'genai', 'other'];
  
  const displaySkills = selectedCategory === 'all' 
    ? skills 
    : getSkillsByCategory(selectedCategory);

  return (
    <section id="skills" className="py-20 bg-black relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900/30 to-black"></div>
      <div className="container mx-auto px-4 relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 text-white animate-fade-in-up">
          Skills
        </h2>
        
        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12 animate-fade-in-up" style={{ animationDelay: '0.2s', animationFillMode: 'both' }}>
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-lg font-semibold transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-emerald-600 text-white scale-105 shadow-lg shadow-emerald-500/50'
                  : 'bg-zinc-900/50 text-gray-400 hover:bg-emerald-600/20 hover:text-emerald-400 hover:scale-105 border border-zinc-800 hover:border-emerald-600/50'
              }`}
            >
              {category === 'all' ? 'All' : categoryLabels[category]}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 max-w-6xl mx-auto">
          {displaySkills.map((skill, index) => (
            <div
              key={skill.name}
              className="group flex flex-col items-center p-6 bg-zinc-900/50 backdrop-blur-sm rounded-lg border border-zinc-800 hover:border-emerald-500/50 hover:bg-zinc-900 transition-all duration-300 hover:scale-110 hover:shadow-xl hover:shadow-emerald-500/20 animate-scale-in"
              style={{ animationDelay: `${index * 0.05}s`, animationFillMode: 'both' }}
            >
              <div className="transform group-hover:scale-110 transition-transform duration-300">
                <SkillIcon skill={skill} />
              </div>
              <span className="text-sm font-medium text-gray-300 group-hover:text-white text-center mt-3 transition-colors">
                {skill.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

