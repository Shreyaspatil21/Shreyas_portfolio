import { Award, ArrowUpRight } from "lucide-react";

const certifications = [
  {
    title: "JNCIA – Juniper Networks Certified Associate",
    provider: "Juniper Networks",
    year: "2024"
  },
  {
    title: "Software Testing – Elite + Silver",
    provider: "NPTEL (Top 5%)",
    year: "2024"
  },
  {
    title: "AWS Cloud Practitioner Simulation",
    provider: "AWS / Forage",
    year: "2024"
  },
  {
    title: "Cybersecurity Job Simulation",
    provider: "Deloitte / Forage",
    year: "2024"
  },
  {
    title: "Generative AI Fundamentals",
    provider: "Tata Group",
    year: "2024"
  }
];

export const Certifications = () => {
  return (
    <section id="certifications" className="py-24 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <h2 className="text-4xl font-bold text-white font-['Space_Grotesk']">
            Certifications
          </h2>
          <span className="text-white/40 text-sm font-mono uppercase tracking-widest hidden md:block">
            Verified Credentials
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {certifications.map((cert, index) => (
            <div key={index} className="group border-b border-white/10 pb-4 hover:border-white/40 transition-colors cursor-default">
              <div className="flex justify-between items-start mb-2">
                <span className="text-xs font-bold text-teal-400 uppercase tracking-wider">{cert.provider}</span>
                <ArrowUpRight size={16} className="text-white/20 group-hover:text-white transition-colors opacity-0 group-hover:opacity-100" />
              </div>
              <h3 className="text-xl font-medium text-white group-hover:text-teal-50 transition-colors leading-snug">
                {cert.title}
              </h3>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
