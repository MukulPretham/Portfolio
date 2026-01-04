import { personalInfo } from "@/utils/data";

export default function About() {
  return (
    <section id="about" className="py-20 bg-black relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900/50 to-black"></div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 text-white animate-fade-in-up">
            About Me
          </h2>
          <div className="prose prose-lg max-w-none animate-fade-in-up" style={{ animationDelay: '0.2s', animationFillMode: 'both' }}>
            <p className="text-lg text-gray-300 leading-relaxed mb-6">
              {personalInfo.bio}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
              <div className="p-6 bg-zinc-900/50 backdrop-blur-sm rounded-lg border border-zinc-800 hover:border-emerald-500/50 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-emerald-500/20">
                <h3 className="text-xl font-semibold mb-2 text-white">
                  Location
                </h3>
                <p className="text-gray-400">{personalInfo.location}</p>
              </div>
              <div className="p-6 bg-zinc-900/50 backdrop-blur-sm rounded-lg border border-zinc-800 hover:border-emerald-500/50 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-emerald-500/20">
                <h3 className="text-xl font-semibold mb-2 text-white">
                  Email
                </h3>
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="text-emerald-400 hover:text-emerald-300 transition-colors duration-300"
                >
                  {personalInfo.email}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

