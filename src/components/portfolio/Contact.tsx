import { Mail, ArrowUpRight, Github, Linkedin, Twitter, Send } from "lucide-react";
import { useState } from "react";
import { toast } from "@/hooks/use-toast";

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = `Portfolio Contact from ${formData.name}`;
    const body = `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`;
    const mailtoLink = `mailto:shreyaspatil8049@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoLink;
    toast({
      title: "Opening email client",
      description: "Please hit send in your email application.",
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="py-32 relative overflow-hidden bg-white/[0.02]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        <div className="flex flex-col items-center text-center mb-24 relative">
          <h2 className="text-[15vw] leading-[0.8] font-bold text-white/5 select-none pointer-events-none font-['Space_Grotesk'] tracking-tighter absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 -z-10 truncate w-full text-center">
            CONTACT
          </h2>
          <span className="text-white/40 uppercase tracking-[0.2em] mb-8 text-sm font-medium">Have a project in mind?</span>
          <h2 className="text-[8vw] md:text-[6vw] font-bold text-white font-['Space_Grotesk'] leading-[0.9]">
            Let's Talk.
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 md:gap-24 items-start">

          {/* Form Section */}
          <div className="bg-white/5 p-8 md:p-12 rounded-3xl border border-white/10 backdrop-blur-sm">
            <h3 className="text-2xl font-bold text-white mb-8 font-['Space_Grotesk']">Send a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-white/50 mb-2">Name</label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-purple-500/50 transition-colors placeholder:text-white/20"
                  placeholder="Your Name"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-white/50 mb-2">Email</label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-purple-500/50 transition-colors placeholder:text-white/20"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-white/50 mb-2">Message</label>
                <textarea
                  name="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-purple-500/50 transition-colors placeholder:text-white/20 resize-none"
                  placeholder="Tell me about your project..."
                />
              </div>
              <button type="submit" className="w-full bg-white text-black font-bold py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-gray-200 transition-colors">
                Send Message <Send size={18} />
              </button>
            </form>
          </div>

          {/* Details Section */}
          <div className="flex flex-col justify-between h-full py-4">
            <div className="space-y-12">
              <div>
                <h4 className="text-white font-bold mb-6 text-xl">Contact Details</h4>
                <div className="space-y-4">
                  <a href="mailto:shreyaspatil8049@gmail.com" className="block text-white/50 hover:text-white transition-colors text-xl">
                    shreyaspatil8049@gmail.com
                  </a>
                  <a href="tel:+917411858049" className="block text-white/50 hover:text-white transition-colors text-xl">
                    +91 74118 58049
                  </a>
                  <p className="text-white/50 text-xl">Karnataka, India</p>
                </div>
              </div>

              <div>
                <h4 className="text-white font-bold mb-6 text-xl">Socials</h4>
                <div className="flex flex-wrap gap-4">
                  {[
                    { name: "LinkedIn", url: "https://linkedin.com/in/shreyas-patil-526a89319" },
                    { name: "GitHub", url: "https://github.com/Shreyaspatil21" }
                  ].map((social) => (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-3 rounded-full border border-white/20 text-white/60 hover:text-black hover:bg-white hover:border-white transition-all text-sm font-medium uppercase tracking-wider"
                    >
                      {social.name}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-24 lg:mt-0 flex justify-between items-end border-t border-white/5 pt-8">
              <span className="text-white/20 text-sm">© 2024 Shreyas Patil</span>
              <span className="text-white/20 text-sm">Designed & Engineered</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
