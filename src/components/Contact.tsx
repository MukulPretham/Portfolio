import { personalInfo } from "@/utils/data";
import Image from "next/image";

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-black relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900/50 to-black"></div>
      <div className="container mx-auto px-4 relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 text-white animate-fade-in-up">
          Get In Touch
        </h2>
        <div className="max-w-2xl mx-auto text-center animate-fade-in-up" style={{ animationDelay: '0.2s', animationFillMode: 'both' }}>
          <p className="text-lg text-gray-300 mb-8">
            I'm always open to discussing new opportunities, interesting projects, or just having a chat about technology.
          </p>
          <div className="space-y-6">
            <div className="p-6 bg-white/5 backdrop-blur-sm rounded-lg border border-white/10 hover:border-white/30 transition-all duration-300 hover:scale-105">
              <a
                href={`mailto:${personalInfo.email}`}
                className="text-2xl text-emerald-400 hover:text-emerald-300 transition-colors duration-300"
              >
                {personalInfo.email}
              </a>
            </div>
            {personalInfo.phone && (
              <div className="p-6 bg-white/5 backdrop-blur-sm rounded-lg border border-white/10 hover:border-white/30 transition-all duration-300 hover:scale-105">
                <a
                  href={`tel:${personalInfo.phone}`}
                  className="text-xl text-gray-300 hover:text-white transition-colors duration-300"
                >
                  {personalInfo.phone}
                </a>
              </div>
            )}
            <div className="flex justify-center gap-4 mt-8">
              {personalInfo.socialLinks.github && (
                <a
                  href={personalInfo.socialLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative px-8 py-4 bg-zinc-900 text-white rounded-lg border border-zinc-800 overflow-hidden transition-all duration-300 hover:scale-110 hover:border-white hover:bg-white hover:shadow-xl hover:shadow-white/50 font-semibold"
                >
                  <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <span className="relative z-10 flex items-center gap-3">
                    <div className="w-6 h-6 relative group-hover:rotate-12 transition-transform duration-300">
                      <Image
                        src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg"
                        alt="GitHub"
                        width={24}
                        height={24}
                        className="filter brightness-0 invert group-hover:brightness-0 group-hover:invert-0 transition-all duration-300"
                      />
                    </div>
                    <span className="group-hover:translate-x-1 transition-transform duration-300 text-white group-hover:text-black">GitHub</span>
                  </span>
                </a>
              )}
              {personalInfo.socialLinks.linkedin && (
                <a
                  href={personalInfo.socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative px-8 py-4 bg-zinc-900 text-white rounded-lg border border-zinc-800 overflow-hidden transition-all duration-300 hover:scale-110 hover:border-blue-500 hover:bg-blue-600 hover:shadow-xl hover:shadow-blue-500/50 font-semibold"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <span className="relative z-10 flex items-center gap-3">
                    <svg className="w-5 h-5 group-hover:scale-125 group-hover:rotate-6 transition-transform duration-300" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                    <span className="group-hover:translate-x-1 transition-transform duration-300">LinkedIn</span>
                  </span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

