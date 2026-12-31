import { BookOpen, Award, ExternalLink, ArrowRight, Sparkles } from "lucide-react";

export const Research = () => {
  return (
    <section id="research" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <span className="text-pink-400 font-mono text-sm tracking-widest uppercase mb-4 block">Publications</span>
            <h2 className="text-5xl md:text-6xl font-bold text-white font-['Space_Grotesk']">
              Research <br /> Contributions.
            </h2>
          </div>
          <p className="text-white/60 max-w-sm text-lg md:text-right">
            Advancing the field of AI through rigorous academic research and peer-reviewed publications.
          </p>
        </div>

        <div className="flex flex-col gap-20">
          {/* Paper 1 */}
          <div className="group border-t border-white/10 pt-12">
            <div className="grid lg:grid-cols-12 gap-8">
              <div className="lg:col-span-8">
                <div className="flex items-center gap-4 mb-6">
                  <span className="px-3 py-1 border border-white/20 rounded-full text-xs font-bold text-white/60 uppercase tracking-wider">Published Paper</span>
                  <span className="text-white/40 font-mono text-sm">INCOFT 2024</span>
                </div>
                <h3 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight group-hover:text-pink-300 transition-colors font-['Space_Grotesk']">
                  Smart Detection System for Traffic Sign Recognition Using Deep Learning
                </h3>
                <p className="text-white/60 text-lg leading-relaxed max-w-3xl mb-8">
                  Enhanced traffic sign detection using YOLOv5 integrated with Self-Attention mechanisms,
                  improving robustness in varied lighting and real-world traffic environments.
                  Achieved 15% accuracy improvement across 40+ traffic sign classes.
                </p>
                <a href="https://www.scitepress.org/PublicationsDetail.aspx?ID=92MCSOXp0O8=&t=1" target="_blank" className="inline-flex items-center gap-2 text-white font-bold border-b border-white/30 pb-1 hover:border-white transition-all group-hover:ml-2">
                  Read Publication <ArrowRight size={16} />
                </a>
              </div>
              <div className="lg:col-span-4 flex flex-col justify-between items-start lg:items-end">
                <div className="bg-white/5 p-6 rounded-2xl border border-white/10 w-full lg:w-auto">
                  <Award className="text-yellow-400 mb-4" size={32} />
                  <span className="block text-white font-bold text-lg mb-1">Best ML Project 2025</span>
                  <span className="text-white/40 text-sm">Awarded at INCOFT 2025</span>
                </div>
              </div>
            </div>
          </div>

          {/* Paper 2 */}
          <div className="group border-t border-white/10 pt-12">
            <div className="grid lg:grid-cols-12 gap-8">
              <div className="lg:col-span-8">
                <div className="flex items-center gap-4 mb-6">
                  <span className="px-3 py-1 border border-white/20 rounded-full text-xs font-bold text-white/60 uppercase tracking-wider">Conference Presentation</span>
                  <span className="text-white/40 font-mono text-sm">ICSFT 2026</span>
                </div>
                <h3 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight group-hover:text-blue-300 transition-colors font-['Space_Grotesk']">
                  Logofy – Generative AI System for Intelligent Logo Creation
                </h3>
                <p className="text-white/60 text-lg leading-relaxed max-w-3xl mb-8">
                  Explored the application of Generative AI and NLP for automated brand logo generation.
                  The system converts structured user prompts into visual logo outputs using AI generation pipelines,
                  demonstrating practical use of prompt engineering.
                </p>
                <div className="inline-flex items-center gap-2 text-white/40 font-bold border-b border-transparent pb-1 cursor-not-allowed">
                  Coming Soon
                </div>
              </div>
              <div className="lg:col-span-4 flex flex-col justify-between items-start lg:items-end">
                <div className="bg-white/5 p-6 rounded-2xl border border-white/10 w-full lg:w-auto">
                  <Sparkles className="text-blue-400 mb-4" size={32} />
                  <span className="block text-white font-bold text-lg mb-1">Best NLP & Gen AI Project 2025</span>
                  <span className="text-white/40 text-sm">Nominated Recognition</span>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
