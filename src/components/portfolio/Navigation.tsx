import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const navItems = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Research", href: "#research" },
  { name: "Skills", href: "#skills" },
  { name: "Leadership", href: "#leadership" },
  { name: "Certifications", href: "#certifications" },
  { name: "Education", href: "#education" },
  { name: "Events", href: "#events" },
  { name: "Contact", href: "#contact" },
];

export const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 20;
      setScrolled(isScrolled);

      // Detect active section
      const sections = navItems.map(item => item.href.slice(1));
      for (const section of sections.reverse()) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 150) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsOpen(false);
  };

  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 md:pt-6 transition-all duration-300">
      <nav
        className={`relative transition-all duration-300 rounded-full border border-white/10 ${scrolled || isOpen
          ? "bg-black/80 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.5)] py-2 px-6"
          : "bg-transparent border-transparent py-4 px-4"
          } ${isOpen ? "rounded-2xl flex-col w-[90%] max-w-sm" : "flex items-center justify-between gap-8 md:gap-12"}`}
      >
        {/* Logo */}
        <div className={`flex items-center justify-between ${isOpen ? "w-full pb-4 border-b border-white/10" : ""}`}>
          <button
            onClick={() => scrollToSection("#home")}
            className="text-lg font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent hover:text-white transition-all font-['Space_Grotesk'] tracking-tight"
          >
            Shreyas Patil
          </button>

          {/* Mobile Toggle */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white/70 hover:text-white transition-colors"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <button
              key={item.name}
              onClick={() => scrollToSection(item.href)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-300 ${activeSection === item.href.slice(1)
                ? "text-white bg-white/10 shadow-[0_0_10px_rgba(255,255,255,0.1)]"
                : "text-white/60 hover:text-white hover:bg-white/5"
                }`}
            >
              {item.name}
            </button>
          ))}
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden flex flex-col w-full pt-4 gap-1 animate-fade-in">
            {navItems.map((item) => (
              <button
                key={item.name}
                onClick={() => scrollToSection(item.href)}
                className={`text-left px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${activeSection === item.href.slice(1)
                  ? "bg-white/10 text-white"
                  : "text-white/60 hover:text-white hover:bg-white/5"
                  }`}
              >
                {item.name}
              </button>
            ))}
          </div>
        )}
      </nav>
    </div>
  );
};
