import { personalInfo } from "@/utils/data";
import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-black relative overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
      </div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-6xl md:text-8xl font-bold mb-6 text-white animate-fade-in-up">
            {personalInfo.name}
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 animate-fade-in-up" style={{ animationDelay: '0.2s', animationFillMode: 'both' }}>
            {personalInfo.titles.map((title, index) => (
              <span key={index} className="text-blue-400">
                {title}
                {index !== personalInfo.titles.length - 1 && (
                  <span className="mx-2 text-gray-400">•</span>
                )}
              </span>
            ))}

          </p>
          <p className="text-lg md:text-xl text-gray-500 mb-12 max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.4s', animationFillMode: 'both' }}>
            {personalInfo.bio}
          </p>
          <div className="flex flex-wrap justify-center gap-4 mb-8 animate-fade-in-up" style={{ animationDelay: '0.6s', animationFillMode: 'both' }}>
            {personalInfo.socialLinks.github && (
              <Link
                href={personalInfo.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative px-8 py-4 bg-zinc-900 text-white rounded-lg border border-zinc-800 overflow-hidden transition-all duration-300 hover:scale-110 hover:border-white hover:bg-white hover:shadow-xl hover:shadow-white/50"
              >
                <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <span className="relative z-10 font-semibold flex items-center gap-3">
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
              </Link>
            )}
            {personalInfo.socialLinks.linkedin && (
              <Link
                href={personalInfo.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative px-8 py-4 bg-zinc-900 text-white rounded-lg border border-zinc-800 overflow-hidden transition-all duration-300 hover:scale-110 hover:border-blue-500 hover:bg-blue-600 hover:shadow-xl hover:shadow-blue-500/50"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <span className="relative z-10 font-semibold flex items-center gap-3">
                  <svg className="w-5 h-5 group-hover:scale-125 group-hover:rotate-6 transition-transform duration-300" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                  <span className="group-hover:translate-x-1 transition-transform duration-300">LinkedIn</span>
                </span>
              </Link>
            )}
            <Link
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative px-8 py-4 border-2 border-white/50 text-white rounded-lg overflow-hidden transition-all duration-300 hover:scale-110 hover:border-white hover:bg-white/10 hover:shadow-lg hover:shadow-white/30"
            >
              <span className="relative z-10 font-semibold flex items-center gap-3">
                <svg className="w-5 h-5 group-hover:translate-y-[-2px] transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <span className="group-hover:translate-x-1 transition-transform duration-300">My Resume</span>
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

