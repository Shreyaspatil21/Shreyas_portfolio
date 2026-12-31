import { Users, Award, Megaphone, Camera, Trophy, Star, Sparkles, ArrowRight } from "lucide-react";

const leadershipRoles = [
  {
    title: "IEEE WIE Vice Chair",
    organization: "IEEE Women in Engineering, KLE Tech",
    period: "2024 - 2026",
    responsibilities: [
      "Strategic planning and execution of technical events",
      "Coordinating cross-functional teams for workshop delivery",
      "Mentoring junior members on technical and professional development"
    ]
  },
  {
    title: "Media & Publicity Head",
    organization: "IEEE Student Branch, KLE Tech",
    period: "2024 - 2026",
    responsibilities: [
      "Leading content strategy and digital communications",
      "Managing multi-platform outreach for technical events",
      "Driving engagement through creative media campaigns"
    ]
  },
  {
    title: "Core Member",
    organization: "KLE Media Club",
    period: "2023 - 2026",
    responsibilities: [
      "Event documentation and multimedia production",
      "Collaborative content creation for university events",
      "Technical photography and video editing"
    ]
  }
];
const achievements = [
  {
    title: "Top 200 Projects — TCS Zeta Innovate",
    description: "IntelliBill Extractor was selected among the top 200 projects in TCS Zeta Innovate.",
    year: ""
  },
  {
    title: "1st Place - AI Hackathon",
    description: "Developed an AI-powered accessibility tool for the visually impaired.",
    year: "2024"
  },
  {
    title: "2nd Place – IEEE INNOVA 2024",
    description: "Intelligent Systems Track competition at BLDC College of Engineering",
    year: "2024"
  },
  {
    title: "Best Gen AI & NLP Project",
    description: "Recognized for Logofy Project at ICSFT 2026 (Nominated)",
    year: "2026"
  },
  {
    title: "2nd Best ML Project",
    description: "Smart Traffic Sign Detection System at INCOFT 2024",
    year: "2024"
  },
  {
    title: "Top 50 Global Ranking",
    description: "LeetCode Weekly Challenge 2023",
    year: "2023"
  },
  {
    title: "Innovation Award",
    description: "Recognized for 'Smart Campus' IoT Project (2022)",
    year: "2022"
  }
];

export const Leadership = () => {
  return (
    <section id="leadership" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid lg:grid-cols-12 gap-16">
          {/* Section Title */}
          <div className="lg:col-span-4">
            <h2 className="text-5xl font-bold text-white mb-6 font-['Space_Grotesk'] sticky top-24">
              Beyond <br /> <span className="text-white/40">Code.</span>
            </h2>
          </div>

          {/* Content */}
          <div className="lg:col-span-8 flex flex-col gap-20">

            {/* Leadership List */}
            <div>
              <h3 className="text-xl font-mono text-purple-400 uppercase tracking-widest mb-8">Leadership</h3>
              <div className="space-y-12">
                {leadershipRoles.map((role, index) => (
                  <div key={index} className="group border-b border-white/10 pb-12 last:border-0 hover:bg-white/[0.02] -mx-4 px-4 rounded-3xl transition-colors">
                    <div className="flex flex-col md:flex-row md:items-baseline justify-between mb-4">
                      <h4 className="text-3xl font-bold text-white group-hover:text-purple-300 transition-colors font-['Space_Grotesk']">{role.organization}</h4>
                      <span className="text-white/40 font-mono text-sm">{role.period}</span>
                    </div>
                    <h5 className="text-xl text-white/80 mb-6">{role.title}</h5>
                    <ul className="space-y-2">
                      {role.responsibilities.map((resp, i) => (
                        <li key={i} className="flex items-start gap-3 text-white/50 text-sm md:text-base">
                          <div className="w-1.5 h-1.5 bg-white/20 rounded-full mt-2.5 shrink-0" />
                          {resp}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Awards List */}
            <div>
              <h3 className="text-xl font-mono text-blue-400 uppercase tracking-widest mb-8">Honors</h3>
              <div className="grid md:grid-cols-2 gap-x-12 gap-y-8">
                {achievements.map((item, index) => (
                  <div key={index} className="flex flex-col gap-2 group">
                    {item.year && <span className="text-white/30 text-xs font-bold border border-white/10 px-2 py-0.5 rounded w-fit mb-2">{item.year}</span>}
                    <h4 className="text-lg font-bold text-white group-hover:text-blue-300 transition-colors">{item.title}</h4>
                    <p className="text-white/50 text-sm leading-relaxed">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
