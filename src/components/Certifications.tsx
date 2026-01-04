import { certifications } from "@/utils/data";
import Link from "next/link";

export default function Certifications() {
  if (certifications.length === 0) {
    return null;
  }

  return (
    <section id="certifications" className="py-20 bg-black relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900/30 to-black"></div>
      <div className="container mx-auto px-4 relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 text-white animate-fade-in-up">
          Certifications
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {certifications.map((cert, index) => (
            <div
              key={cert.id}
              className="bg-zinc-900/50 backdrop-blur-sm p-6 rounded-lg border border-zinc-800 hover:border-amber-500/50 hover:bg-zinc-900 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-amber-500/20 animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s`, animationFillMode: 'both' }}
            >
              <h3 className="text-xl font-bold mb-2 text-white">
                {cert.name}
              </h3>
              <p className="text-gray-400 mb-2">
                {cert.issuer}
              </p>
              <p className="text-sm text-gray-500 mb-4">
                Issued: {cert.issueDate}
                {cert.expiryDate && ` • Expires: ${cert.expiryDate}`}
              </p>
              {cert.credentialUrl && (
                <Link
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-amber-400 hover:text-amber-300 transition-colors"
                >
                  View Credential →
                </Link>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

