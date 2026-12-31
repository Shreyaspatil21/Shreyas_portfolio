import { Calendar, Users, Trophy, MapPin, Award } from "lucide-react";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";

export const Events = () => {
    return (
        <section id="events" className="py-24 relative overflow-hidden">

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <h2 className="text-[10vw] font-bold text-white/5 font-['Space_Grotesk'] leading-none select-none pointer-events-none absolute right-0 top-20 truncate">
                    IMPACT
                </h2>

                <div className="relative z-10 mb-20">
                    <span className="text-orange-400 font-mono text-sm tracking-widest uppercase mb-4 block">Outreach</span>
                    <h2 className="text-5xl md:text-6xl font-bold text-white mb-6 font-['Space_Grotesk']">
                        Events & <br /> <span className="text-white/40">Volunteering.</span>
                    </h2>
                </div>

                {/* Event 1: VAIVIDHYAM 2.0 */}
                <div className="grid lg:grid-cols-2 gap-16 mb-32 items-center">
                    <div className="order-2 lg:order-1">
                        <div className="grid grid-cols-2 gap-4">
                            <Dialog>
                                <DialogTrigger asChild>
                                    <div className="aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer hover:opacity-80 transition-opacity">
                                        <img src="/Vai.jpg" alt="Certificate" className="w-full h-full object-cover" />
                                    </div>
                                </DialogTrigger>
                                <DialogContent className="max-w-5xl bg-black/90 border-white/10 p-0 text-white">
                                    <img src="/Vai.jpg" alt="Certificate" className="w-full h-auto" />
                                </DialogContent>
                            </Dialog>
                            <Dialog>
                                <DialogTrigger asChild>
                                    <div className="aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer hover:opacity-80 transition-opacity mt-8">
                                        <img src="/Vaividyam.jpg" alt="Team" className="w-full h-full object-cover" />
                                    </div>
                                </DialogTrigger>
                                <DialogContent className="max-w-5xl bg-black/90 border-white/10 p-0 text-white">
                                    <img src="/Vaividyam.jpg" alt="Team" className="w-full h-auto" />
                                </DialogContent>
                            </Dialog>
                        </div>
                    </div>
                    <div className="order-1 lg:order-2">
                        <h3 className="text-3xl font-bold text-white mb-6 font-['Space_Grotesk']">VAIVIDHYAM 2.0</h3>
                        <p className="text-white/60 text-lg leading-relaxed mb-8">
                            A multi-track technical fest involving innovation challenges, maker projects, and student engineering showcases.
                            I coordinated logistics, managed participant flow, and ensured seamless execution of the event.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <span className="px-4 py-2 border border-white/10 rounded-full text-white/60 text-sm">Event Coordination</span>
                            <span className="px-4 py-2 border border-white/10 rounded-full text-white/60 text-sm">Leadership</span>
                            <span className="px-4 py-2 border border-white/10 rounded-full text-white/60 text-sm">IEEE Technical Fest</span>
                        </div>
                    </div>
                </div>

                {/* Event 2: IEEE AESS */}
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <div className="order-1">
                        <h3 className="text-3xl font-bold text-white mb-6 font-['Space_Grotesk']">IEEE AESS Conclave</h3>
                        <p className="text-white/60 text-lg leading-relaxed mb-8">
                            Supported event coordination, participant management, and session logistics while collaborating with IEEE officials and faculty.
                            Gained hands-on experience in professional technical event management.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <span className="px-4 py-2 border border-white/10 rounded-full text-white/60 text-sm">Volunteer</span>
                            <span className="px-4 py-2 border border-white/10 rounded-full text-white/60 text-sm">IEEE AESS</span>
                            <span className="px-4 py-2 border border-white/10 rounded-full text-white/60 text-sm">KLE Tech</span>
                        </div>
                    </div>
                    <div className="order-2">
                        <div className="grid grid-cols-2 gap-4">
                            <Dialog>
                                <DialogTrigger asChild>
                                    <div className="aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer hover:opacity-80 transition-opacity">
                                        <img src="/AESS.png" alt="AESS Certificate" className="w-full h-full object-cover" />
                                    </div>
                                </DialogTrigger>
                                <DialogContent className="max-w-5xl bg-black/90 border-white/10 p-0 text-white">
                                    <img src="/AESS.png" alt="AESS Certificate" className="w-full h-auto" />
                                </DialogContent>
                            </Dialog>
                            <Dialog>
                                <DialogTrigger asChild>
                                    <div className="aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer hover:opacity-80 transition-opacity mt-8">
                                        <img src="/Techno.jpg" alt="AESS Team" className="w-full h-full object-cover" />
                                    </div>
                                </DialogTrigger>
                                <DialogContent className="max-w-5xl bg-black/90 border-white/10 p-0 text-white">
                                    <img src="/Techno.jpg" alt="AESS Team" className="w-full h-auto" />
                                </DialogContent>
                            </Dialog>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};
