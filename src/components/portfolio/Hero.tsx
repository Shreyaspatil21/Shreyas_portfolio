import { useEffect, useState } from "react";
import { ArrowDown, Github, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";

const roles = [
  "Full Stack Engineer",
  "AI/ML Engineer",
  "Software Engineer",
  "Python Developer",
];

export const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];

    const delay =
      !isDeleting && displayText === currentRole
        ? 1500
        : isDeleting
        ? 45
        : 90;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        if (displayText.length < currentRole.length) {
          setDisplayText(currentRole.slice(0, displayText.length + 1));
        } else {
          setIsDeleting(true);
        }
      } else {
        if (displayText.length > 0) {
          setDisplayText(currentRole.slice(0, displayText.length - 1));
        } else {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex]);

  const scrollToSection = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="min-h-screen pt-24 pb-12 flex flex-col justify-center relative overflow-hidden"
    >
      {/* Background Gradients */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-600/10 blur-[150px] pointer-events-none rounded-full" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-600/10 blur-[150px] pointer-events-none rounded-full" />

      {/* Background Typography */}
      <h1 className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[15vw] leading-none font-bold text-white/[0.03] select-none pointer-events-none font-['Space_Grotesk'] tracking-tighter whitespace-nowrap z-0">
        SHREYAS PATIL
      </h1>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6">

          {/* 1. Main Intro Card */}
          <div className="col-span-1 md:col-span-8 lg:col-span-8 glass-card p-8 md:p-12 rounded-[2rem] flex flex-col justify-center relative group overflow-hidden border-white/5">

            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            <div className="relative z-10">

              {/* Availability */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/60 text-xs uppercase tracking-widest font-medium mb-6">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                Open to Opportunities
              </div>

              {/* Main Name */}
              <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-[0.95] mb-6 font-['Space_Grotesk']">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400">
                  SHREYAS
                  <br />
                  PATIL.
                </span>
              </h1>

              {/* Typing Animation */}
              <div className="flex flex-wrap items-center gap-1 min-h-[42px] mb-6">
                <span className="text-xl md:text-2xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">
                  {displayText}
                </span>
                <span className="inline-block w-[2px] h-7 bg-blue-400 animate-pulse" />
              </div>

              {/* Professional Summary */}
              <p className="text-base md:text-lg text-white/50 max-w-2xl font-light leading-relaxed mb-8">
                I'm Shreyas Patil, a Computer Science graduate with a strong
                foundation in programming, software development, and core
                computer science concepts. Experienced in building full-stack
                applications, developing machine learning solutions, 
                and automating software deployment.
                I enjoy solving practical problems and building efficient,
                reliable solutions using technologies.
              </p>

              {/* Buttons */}
              <div className="flex flex-wrap gap-4">
                <Button
                  onClick={() => scrollToSection("#projects")}
                  className="rounded-full bg-white text-black hover:bg-white/90 px-8 py-6 text-base font-bold shadow-lg shadow-white/5 transition-all hover:scale-105 active:scale-95"
                >
                  View Works
                </Button>

                <Button
                  onClick={() => scrollToSection("#contact")}
                  variant="outline"
                  className="rounded-full border-white/10 bg-transparent text-white hover:bg-white/5 px-8 py-6 text-base font-medium backdrop-blur-md transition-all hover:scale-105 active:scale-95"
                >
                  Contact Me
                </Button>
              </div>
            </div>
          </div>

          {/* 2. Photo Card */}
          <div className="col-span-1 md:col-span-4 lg:col-span-4 glass-card rounded-[2rem] p-4 relative group overflow-hidden border-white/5 flex items-end min-h-[350px]">

            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10" />

            <img
              src="/Shreyas.png"
              alt="Shreyas Patil"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
            />

            <div className="relative z-20 p-4">
              <h3 className="text-white text-xl font-bold">
                Shreyas Patil
              </h3>
              <p className="text-white/60 text-sm">
                Karnataka, India
              </p>
            </div>
          </div>

          {/* 3. Expertise */}
          <div className="col-span-1 md:col-span-12 lg:col-span-6 glass-card p-8 rounded-[2rem] flex flex-col justify-center border-white/5 relative overflow-hidden">

            <div className="absolute top-0 right-0 p-32 bg-purple-500/10 blur-[80px] rounded-full pointer-events-none" />

            <h3 className="text-lg text-white/40 font-medium mb-4 uppercase tracking-widest">
              Expertise
            </h3>

            <div className="flex flex-wrap gap-2 text-white/80 font-['Space_Grotesk'] text-xl md:text-2xl font-semibold leading-relaxed">
              <span className="opacity-90">Full Stack Development</span>
              <span className="opacity-40">•</span>
              <span className="opacity-90">Machine Learning</span>
              <span className="opacity-40">•</span>
              <span className="opacity-90">Embedded Systems</span>
              <span className="opacity-40">•</span>
              <span className="opacity-90">C/C++</span>
              <span className="opacity-40">•</span>
              <span className="opacity-90">Python</span>
              <span className="opacity-40">•</span>
              <span className="opacity-90">Cloud & DevOps</span>
            </div>
          </div>

          {/* 4. GitHub */}
          <div
            className="col-span-1 md:col-span-6 lg:col-span-3 glass-card p-6 rounded-[2rem] flex flex-col justify-between border-white/5 hover:bg-white/5 transition-colors group cursor-pointer"
            onClick={() => window.open("https://github.com/Shreyaspatil21", "_blank")}
          >
            <div className="flex justify-between items-start">
              <div className="p-3 bg-white/5 rounded-full text-white group-hover:rotate-12 transition-transform duration-300">
                <Github size={24} />
              </div>
              <ArrowDown className="text-white/20 -rotate-90 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </div>

            <div>
              <h3 className="text-white text-lg font-bold mt-8">
                GitHub
              </h3>
              <p className="text-white/40 text-sm">
                Explore Code
              </p>
            </div>
          </div>

          {/* 5. LinkedIn */}
          <div
            className="col-span-1 md:col-span-6 lg:col-span-3 glass-card p-6 rounded-[2rem] flex flex-col justify-between border-white/5 hover:bg-blue-500/10 transition-colors group cursor-pointer"
            onClick={() => window.open("https://linkedin.com/in/shreyas-patil-526a89319", "_blank")}
          >
            <div className="flex justify-between items-start">
              <div className="p-3 bg-white/5 rounded-full text-white group-hover:text-blue-400 transition-colors">
                <Linkedin size={24} />
              </div>
              <ArrowDown className="text-white/20 -rotate-90 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </div>

            <div>
              <h3 className="text-white text-lg font-bold mt-8">
                LinkedIn
              </h3>
              <p className="text-white/40 text-sm">
                Professional Profile
              </p>
            </div>
          </div>

        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50 animate-bounce">
          <span className="text-[10px] uppercase tracking-widest text-white/50">
            Scroll
          </span>
          <ArrowDown size={16} className="text-white" />
        </div>

      </div>
    </section>
  );
};
