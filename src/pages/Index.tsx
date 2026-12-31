import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Projects } from "@/components/portfolio/Projects";
import { Research } from "@/components/portfolio/Research";
import { Skills } from "@/components/portfolio/Skills";
import { Leadership } from "@/components/portfolio/Leadership";
import { Certifications } from "@/components/portfolio/Certifications";
import { Education } from "@/components/portfolio/Education";
import { Contact } from "@/components/portfolio/Contact";
import { Navigation } from "@/components/portfolio/Navigation";

import { Experience } from "@/components/portfolio/Experience";

import { Events } from "@/components/portfolio/Events";

import { ScrollProgress } from "@/components/portfolio/ScrollProgress";
import { CustomCursor } from "@/components/portfolio/CustomCursor";
import { ScrollBadge } from "@/components/portfolio/ScrollBadge";

const Index = () => {
  return (
    <div className="min-h-screen bg-transparent relative overflow-hidden">
      <ScrollProgress />
      <CustomCursor />
      <ScrollBadge />

      {/* Noise Overlay */}
      <div className="grain" />

      {/* Animated GIF Background with Overlay */}
      <div
        className="fixed inset-0 -z-20 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/New-file-20.gif')" }}
      />
      {/* Dark Overlay for Contrast */}
      <div className="fixed inset-0 -z-10 bg-black/80 backdrop-blur-[2px]" />

      <Navigation />
      <Hero />
      <About />
      <Experience />
      <Projects />

      <Research />
      <Skills />

      <Leadership />
      <Certifications />
      <Education />
      <Events />
      <Contact />

      {/* Footer */}
      <footer className="py-8 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Shreyas Patil. Built with precision and passion.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
