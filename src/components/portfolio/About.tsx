import { Code2, Brain, Cloud, FlaskConical, Terminal, Globe, Cpu, Layers } from "lucide-react";

const expertiseAreas = [
  {
    title: "Full Stack Engineering",
    icon: Code2,
    tags: ["React", "Next.js", "Node.js", "TypeScript"],
    description: "Building scalable, interactive web applications with modern frontend frameworks and robust backend architectures. Focused on performance and user experience.",
    gradient: "from-blue-500/20 to-cyan-500/20",
    textGradient: "from-blue-400 to-cyan-400"
  },
  {
    title: "AI & Machine Learning",
    icon: Brain,
    tags: ["PyTorch", "TensorFlow", "Computer Vision", "NLP"],
    description: "Developing intelligent systems that perceive, learn, and adapt. Specializing in Deep Learning models, YOLO architectures, and Generative AI pipelines.",
    gradient: "from-purple-500/20 to-pink-500/20",
    textGradient: "from-purple-400 to-pink-400"
  },
  {
    title: "Cloud & DevOps",
    icon: Cloud,
    tags: ["AWS", "Docker", "Kubernetes", "CI/CD"],
    description: "Architecting reliable, cloud-native infrastructure. ensuring seamless deployment, automated testing, and high availability for production systems.",
    gradient: "from-emerald-500/20 to-teal-500/20",
    textGradient: "from-emerald-400 to-teal-400"
  },
  {
    title: "Research & R&D",
    icon: FlaskConical,
    tags: ["Publications", "Prototyping", "Technical Writing"],
    description: "Pushing the boundaries of what's possible. Translating theoretical concepts into tangible innovations and peer-reviewed academic contributions.",
    gradient: "from-orange-500/20 to-amber-500/20",
    textGradient: "from-orange-400 to-amber-400"
  }
];

export const About = () => {
  return (
    <section id="about" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-20 relative">
          <h2 className="text-[12vw] leading-[0.8] font-bold text-white/5 select-none pointer-events-none font-['Space_Grotesk'] tracking-tighter absolute left-1/2 -translate-x-1/2 top-[-50%] -z-10 truncate w-full text-center">
            ABOUT
          </h2>
          <span className="text-purple-400 font-mono text-sm tracking-widest uppercase mb-4 block">What I Do</span>
          <h2 className="text-5xl md:text-6xl font-bold text-white font-['Space_Grotesk']">
            Engineering <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">Intelligence.</span>
          </h2>
          <p className="text-xl text-white/50 mt-6 max-w-2xl mx-auto font-light leading-relaxed">
            I combine systems engineering with advanced AI to build software that solves complex real-world problems.
          </p>
        </div>

        {/* Expertise Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          {expertiseAreas.map((area, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-[2.5rem] bg-white/[0.03] border border-white/5 p-8 md:p-12 hover:bg-white/[0.05] transition-all duration-500"
            >
              <div className={`absolute top-0 right-0 w-[300px] h-[300px] bg-gradient-to-br ${area.gradient} blur-[120px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none`} />

              <div className="relative z-10 flex flex-col h-full justify-between gap-12">
                <div>
                  <div className="flex flex-wrap gap-3 mb-8">
                    {area.tags.map((tag, i) => (
                      <span key={i} className="px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-xs font-bold uppercase tracking-wider text-white/70">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <h3 className={`text-4xl font-bold text-white mb-6 font-['Space_Grotesk'] group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r ${area.textGradient} transition-all`}>
                    {area.title}
                  </h3>

                  <p className="text-lg text-white/60 leading-relaxed font-light">
                    {area.description}
                  </p>
                </div>

                <div className="self-end transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 opacity-50 group-hover:opacity-100">
                  <area.icon size={80} className={`text-white/20`} strokeWidth={1} />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Impact Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { label: "End-to-End Projects", value: "6+" },
            { label: "Awards Won", value: "4" },
            { label: "Leadership Roles", value: "3" }
          ].map((stat, i) => (
            <div key={i} className="bg-white/[0.02] border border-white/5 rounded-3xl p-8 text-center hover:bg-white/[0.04] transition-colors">
              <h4 className="text-6xl font-bold text-white mb-2 font-['Space_Grotesk'] bg-gradient-to-b from-white to-white/40 bg-clip-text text-transparent">
                {stat.value}
              </h4>
              <span className="text-purple-400 font-mono text-sm uppercase tracking-widest">{stat.label}</span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
