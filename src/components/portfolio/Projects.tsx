import { Brain, Code, Cloud, Zap, HeartPulse, ExternalLink, ArrowRight, Sparkles } from "lucide-react";

const projects = [
  {
    title: "AI HealthSphere",
    subtitle: "Personal Healthcare Platform",
    period: "2025",
    image: "/proj-health.png",
    description: "An AI-powered healthcare platform that analyzes user health data, provides intelligent insights, and delivers personalized health recommendations using machine learning models.",
    techStack: ["Python", "ML", "React", "Node.js"],
    impact: "Enables proactive health management through AI-driven insights",
    github: "https://github.com/Shreyaspatil21"
  },
  {
    title: "Smart Traffic Sign Recognition",
    subtitle: "YOLO + Self-Attention Research",
    period: "2024-25",
    image: "/proj-vision.png",
    description: "Developed a custom YOLOv5 architecture enhanced with Self-Attention modules to improve feature extraction and detection accuracy across diverse conditions.",
    techStack: ["PyTorch", "YOLOv5", "OpenCV"],
    impact: "15% accuracy improvement • 40+ sign categories",
    github: null
  },
  {
    title: "Learnova",
    subtitle: "LLM Study Assistant",
    period: "2025",
    image: "/proj-learnova.png",
    description: "Built an AI-powered study platform that automatically extracts content from PDFs and generates summarized notes, quizzes, and flashcards using LLM APIs.",
    techStack: ["React", "OpenAI API", "Inngest"],
    impact: "Reduced manual study preparation time by 70%",
    github: null
  },
  {
    title: "DevOps Leave Management",
    subtitle: "CI/CD & Monitoring System",
    period: "2025",
    image: "/proj-devops.png",
    description: "Implemented a complete CI/CD pipeline with automated testing, deployment to AWS EC2, and comprehensive monitoring using industry-standard tools.",
    techStack: ["AWS", "GitHub Actions", "Spring Boot"],
    impact: "Zero-downtime deployments • 99.99% uptime",
    github: null
  },
  {
    title: "Logofy",
    subtitle: "Generative AI Logo System",
    period: "2025",
    image: "/proj-genai.png",
    description: "Built a generative AI system that transforms text prompts into custom logo designs using NLP processing and deep learning generation models.",
    techStack: ["Python", "NLP", "Deep Learning"],
    impact: "Generates professional logos in seconds",
    github: null
  }
];

export const Projects = () => {
  return (
    <section id="projects" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Editorial Header */}
        <div className="mb-24">
          <h2 className="text-[12vw] leading-[0.8] font-bold text-white/10 select-none pointer-events-none font-['Space_Grotesk'] tracking-tighter absolute left-0 top-10 -z-10 truncate w-full">
            WORKS
          </h2>
          <div className="flex flex-col md:flex-row items-end justify-between gap-8 relative z-10">
            <div>
              <span className="text-purple-400 font-mono text-sm tracking-widest uppercase mb-2 block">Selected Works</span>
              <h2 className="text-5xl md:text-7xl font-bold text-white font-['Space_Grotesk']">
                Featured <br /> Projects.
              </h2>
            </div>
            <p className="text-white/60 max-w-sm text-lg md:text-right">
              A collection of technical solutions, research experiments, and production-grade applications.
            </p>
          </div>
        </div>

        {/* Project List - Magazine Style */}
        <div className="flex flex-col gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border-t border-white/10 py-16 transition-all duration-500 hover:bg-white/[0.02] px-4 -mx-4 rounded-3xl"
            >
              {/* 1. Large Title & "Profile" Thumbnail */}
              {/* 1. Large Title & "Profile" Thumbnail */}
              <div className="lg:col-span-5 flex flex-col gap-8">
                {/* Project "Profile" / Logo Type Image - Full Width Stack */}
                <div className="w-full aspect-video rounded-3xl overflow-hidden border border-white/10 shadow-2xl relative group-hover:scale-[1.02] transition-transform duration-500">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
                </div>

                <div className="flex flex-col gap-4">
                  <div className="flex items-center gap-4">
                    <span className="text-white/40 font-mono text-sm uppercase tracking-widest px-3 py-1 rounded-full border border-white/10 bg-white/5">{project.period}</span>
                    <div className="h-px bg-white/10 flex-grow" />
                  </div>

                  <h3 className="text-4xl md:text-5xl font-bold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-purple-200 transition-all font-['Space_Grotesk'] leading-tight">
                    {project.title}
                  </h3>
                  <p className="text-xl text-purple-300/80 font-medium">{project.subtitle}</p>
                </div>
              </div>

              {/* 2. Description & Tech */}
              <div className="lg:col-span-5 flex flex-col justify-between h-full gap-6">
                <p className="text-white/60 text-lg leading-relaxed">
                  {project.description}
                </p>
                <div className="space-y-4">
                  <p className="text-white/90 font-medium border-l-2 border-purple-500/50 pl-4 py-1 italic">
                    "{project.impact}"
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech, i) => (
                      <span key={i} className="px-3 py-1 rounded-full border border-white/10 text-white/50 text-xs uppercase tracking-wider bg-white/5">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* 3. Action Arrow */}
              <div className="lg:col-span-2 flex justify-end">
                <a
                  href={project.github || "#"}
                  target={project.github ? "_blank" : "_self"}
                  className={`w-20 h-20 rounded-full border border-white/10 flex items-center justify-center transition-all duration-300 ${project.github ? 'group-hover:bg-white group-hover:text-black hover:scale-110 cursor-pointer' : 'cursor-default opacity-50'}`}
                >
                  <ArrowRight size={28} className={`${project.github ? 'group-hover:-rotate-45' : ''} transition-transform duration-300`} />
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
