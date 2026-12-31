import { Code2, Brain, Cloud, Layers, Wrench, Database } from "lucide-react";

const skillCategories = [
  {
    title: "Programming",
    icon: Code2,
    skills: [
      { name: "Python", level: 90 },
      { name: "C/C++", level: 85 },
      { name: "JavaScript", level: 80 },
      { name: "TypeScript", level: 75 },
      { name: "SQL", level: 80 }
    ],
    gradient: "from-blue-500 to-cyan-500"
  },
  {
    title: "AI & Machine Learning",
    icon: Brain,
    skills: [
      { name: "Deep Learning / CNNs", level: 88 },
      { name: "Computer Vision", level: 90 },
      { name: "YOLO / Object Detection", level: 85 },
      { name: "NLP & LLM APIs", level: 80 },
      { name: "Attention Mechanisms", level: 82 }
    ],
    gradient: "from-purple-500 to-pink-500"
  },
  {
    title: "Cloud & DevOps",
    icon: Cloud,
    skills: [
      { name: "AWS EC2", level: 75 },
      { name: "CI/CD (GitHub Actions)", level: 85 },
      { name: "Docker", level: 70 },
      { name: "Linux/Shell", level: 80 },
      { name: "Monitoring (BetterStack)", level: 75 }
    ],
    gradient: "from-orange-500 to-red-500"
  },
  {
    title: "Full-Stack Development",
    icon: Layers,
    skills: [
      { name: "React.js", level: 85 },
      { name: "Node.js", level: 80 },
      { name: "Tailwind CSS", level: 90 },
      { name: "REST APIs", level: 85 },
      { name: "PostgreSQL / Firebase", level: 75 }
    ],
    gradient: "from-emerald-500 to-teal-500"
  },
  {
    title: "Tools & Platforms",
    icon: Wrench,
    skills: [
      { name: "Git / GitHub", level: 90 },
      { name: "VS Code", level: 95 },
      { name: "Google Colab", level: 88 },
      { name: "Jupyter Notebooks", level: 85 },
      { name: "Postman", level: 80 }
    ],
    gradient: "from-indigo-500 to-purple-500"
  },
  {
    title: "Data & Analytics",
    icon: Database,
    skills: [
      { name: "Pandas / NumPy", level: 85 },
      { name: "Data Visualization", level: 80 },
      { name: "OpenCV", level: 88 },
      { name: "Kaggle Datasets", level: 82 },
      { name: "Model Evaluation", level: 85 }
    ],
    gradient: "from-cyan-500 to-blue-500"
  }
];

export const Skills = () => {
  return (
    <section id="skills" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-emerald-300 text-xs font-semibold tracking-wider uppercase mb-4 inline-block">
            Technical Expertise
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 font-['Space_Grotesk']">
            Skills & <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400">Technologies</span>
          </h2>
          <p className="text-xl text-white/50 max-w-2xl mx-auto font-light">
            A comprehensive toolkit for building intelligent, scalable systems
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="glass-card rounded-3xl p-8 border border-white/5 hover:border-white/20 transition-all duration-300 group hover:-translate-y-1"
            >
              <div className="flex items-center gap-5 mb-8">
                <div className={`p-3.5 rounded-2xl bg-gradient-to-br ${category.gradient} shadow-lg ring-1 ring-white/10`}>
                  <category.icon size={24} className="text-white" />
                </div>
                <h3 className="text-xl font-bold text-white font-['Space_Grotesk']">{category.title}</h3>
              </div>

              <div className="space-y-6">
                {category.skills.map((skill, idx) => (
                  <div key={idx} className="group/skill">
                    <div className="flex justify-between mb-2">
                      <span className="text-white/70 text-sm font-medium group-hover/skill:text-white transition-colors">{skill.name}</span>
                      <span className="text-white/40 text-xs font-mono">{skill.level}%</span>
                    </div>
                    <div className="h-1.5 bg-white/5 rounded-full overflow-hidden border border-white/5">
                      <div
                        className={`h-full bg-gradient-to-r ${category.gradient} rounded-full transition-all duration-1000 ease-out shadow-[0_0_10px_currentColor] opacity-90 group-hover/skill:opacity-100`}
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Core Competencies */}
        <div className="mt-20 text-center">
          <h3 className="text-xl font-semibold text-white/80 mb-8 font-['Space_Grotesk'] tracking-wide">CORE COMPETENCIES</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              "Object Detection",
              "Image Classification",
              "Transfer Learning",
              "Model Optimization",
              "API Development",
              "System Architecture",
              "Agile/Scrum",
              "Technical Documentation",
              "Research & Analysis"
            ].map((competency, idx) => (
              <span
                key={idx}
                className="px-5 py-2.5 bg-white/5 border border-white/10 rounded-full text-white/60 text-sm font-medium hover:bg-white/10 hover:border-white/20 hover:text-white transition-all duration-300 cursor-default"
              >
                {competency}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
