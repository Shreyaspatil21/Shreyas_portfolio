
export const Experience = () => {
    return (
        <section id="experience" className="py-24 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                <div className="grid md:grid-cols-12 gap-12">

                    <div className="md:col-span-4">
                        <h2 className="text-5xl font-bold text-white mb-6 font-['Space_Grotesk'] sticky top-24">
                            Work <br /> Experience.
                        </h2>
                    </div>

                    <div className="md:col-span-8 flex flex-col gap-16">

                        {/* Aveenya Solutions */}
                        <div className="group border-l-2 border-white/10 pl-8 hover:border-blue-500/50 transition-colors">

                            <div className="flex justify-between items-start mb-2">
                                <span className="text-blue-400 font-mono text-sm tracking-widest uppercase">
                                    Jan 2026 — May 2026
                                </span>
                            </div>

                            <h3 className="text-3xl font-bold text-white mb-2 font-['Space_Grotesk'] flex items-center gap-3 group-hover:text-blue-300 transition-colors">
                                AIML & Full Stack Intern

                                <a
                                    href="https://aveenyasolutions.com/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-white/20 hover:text-white transition-colors"
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width={24}
                                        height={24}
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth={2}
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    >
                                        <path d="M7 17 17 7" />
                                        <path d="M7 7h10v10" />
                                    </svg>
                                </a>
                            </h3>

                            <p className="text-xl font-medium text-white/80 mb-6">
                                Aveenya Solutions
                            </p>

                            <ul className="space-y-4">
                                <li className="flex items-start gap-4 text-white/60 text-lg">
                                    <div className="w-1.5 h-1.5 bg-white/20 rounded-full mt-2.5 flex-shrink-0" />
                                    Contributing to full-stack development of enterprise web applications, ensuring scalable and robust architecture.
                                </li>

                                <li className="flex items-start gap-4 text-white/60 text-lg">
                                    <div className="w-1.5 h-1.5 bg-white/20 rounded-full mt-2.5 flex-shrink-0" />
                                    Implementing AI/ML models to drive intelligent automation and enhance data processing capabilities.
                                </li>
                            </ul>

                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
