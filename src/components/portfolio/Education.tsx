
import { GraduationCap, Calendar, BookOpen, Award } from "lucide-react";

export const Education = () => {
  return (
    <section id="education" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid md:grid-cols-12 gap-12">
          <div className="md:col-span-4">
            <h2 className="text-5xl font-bold text-white mb-6 font-['Space_Grotesk'] sticky top-24">
              Education.
            </h2>
          </div>

          <div className="md:col-span-8 flex flex-col gap-16">

            {/* BE */}
            <div className="group border-l-2 border-white/10 pl-8 hover:border-purple-500/50 transition-colors">
              <div className="flex justify-between items-start mb-2">
                <span className="text-purple-400 font-mono text-sm tracking-widest uppercase">2022 — 2026</span>
                <span className="text-white/40 font-bold">8.33 CGPA</span>
              </div>
              <h3 className="text-3xl font-bold text-white mb-2 font-['Space_Grotesk']">Bachelor of Engineering</h3>
              <p className="text-xl text-white/60 mb-4">Computer Science & Engineering at KLE Technological University</p>
              <div className="flex flex-wrap gap-2">
                {["AI/ML", "NLP", "Data Structures", "DBMS", "Computer Networks"].map((course, i) => (
                  <span key={i} className="px-3 py-1 bg-white/5 rounded-full text-xs text-white/50 border border-white/5">
                    {course}
                  </span>
                ))}
              </div>
            </div>

            {/* PUC */}
            <div className="group border-l-2 border-white/10 pl-8 hover:border-blue-500/50 transition-colors">
              <div className="flex justify-between items-start mb-2">
                <span className="text-blue-400 font-mono text-sm tracking-widest uppercase">2020 — 2022</span>
                <span className="text-white/40 font-bold">86.67%</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-2 font-['Space_Grotesk']">Pre-University (PUC)</h3>
              <p className="text-lg text-white/60">PCMB Stream at KLE Prerana PU College</p>
            </div>

            {/* SSLC */}
            <div className="group border-l-2 border-white/10 pl-8 hover:border-yellow-500/50 transition-colors">
              <div className="flex justify-between items-start mb-2">
                <span className="text-yellow-400 font-mono text-sm tracking-widest uppercase">2007 — 2020</span>
                <span className="text-white/40 font-bold">79.68%</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-2 font-['Space_Grotesk']">Secondary School (SSLC)</h3>
              <p className="text-lg text-white/60">Mahila Vidyalaya Mandals English Medium School</p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
