import { motion } from "motion/react";
import { Twitter, Github, Linkedin, Mail, ArrowUp, Instagram, Phone } from "lucide-react";
import { SOCIAL_LINKS } from "../constants.js";

const iconMap = {
  Twitter: Twitter,
  Github: Github,
  Linkedin: Linkedin,
  Instagram: Instagram,
  Phone: Phone,
  Mail: Mail
};

const colorMap = {
  Twitter: "#1DA1F2",
  Github: "#ffffff",
  Linkedin: "#0077B5",
  Instagram: "#E4405F",
  Phone: "#25D366",
  Mail: "#a855f7"
};

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 md:py-16 px-6 border-t border-white/5 relative" id="contact">
      <div className="max-w-7xl mx-auto flex flex-col gap-12 md:gap-16">
        {/* Main Footer Content */}
        <div className="flex flex-col lg:flex-row justify-between items-start gap-12 lg:gap-16">
          {/* Logo & Description */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-md w-full"
          >
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-primary to-brand-secondary flex items-center justify-center text-white font-mono text-lg shadow-lg shadow-brand-primary/20">
                M
              </div>
              <span className="text-2xl font-bold tracking-tighter">MAKIN.OS</span>
            </div>
            <p className="text-white/40 text-base md:text-lg leading-relaxed mb-8">
              Crafting distinct digital experiences through minimal design and technical precision. Let's create something exceptional together.
            </p>
            <motion.a
              href="mailto:hello@example.com"
              whileHover={{ 
                scale: 1.02,
                boxShadow: "0 0 30px rgba(168, 85, 247, 0.4)"
              }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center sm:justify-start gap-3 px-8 py-4 rounded-full bg-brand-primary text-white font-bold hover:brightness-110 transition-all duration-300 w-full sm:w-auto"
            >
              <Mail size={18} />
              Let's Talk
            </motion.a>
          </motion.div>

          {/* Links & Socials */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-12 md:gap-24 w-full lg:w-auto">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-white/20 mb-6 md:mb-8">Navigation</h4>
              <ul className="flex flex-col gap-4">
                {['Work', 'About', 'Contact'].map((item) => (
                  <li key={item}>
                    <a href={`#${item.toLowerCase()}`} className="text-white/50 hover:text-white transition-colors">{item}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-white/20 mb-6 md:mb-8">Socials</h4>
              <div className="flex flex-wrap gap-4">
                {SOCIAL_LINKS.filter(link => link.icon !== 'Mail').map((social, i) => {
                  const Icon = iconMap[social.icon];
                  const hoverColor = colorMap[social.icon];
                  return (
                    <motion.a
                      key={i}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ 
                        y: -5, 
                        scale: 1.1,
                        color: hoverColor,
                        borderColor: `${hoverColor}40`,
                        backgroundColor: `${hoverColor}10`
                      }}
                      whileTap={{ scale: 0.9 }}
                      className="w-11 h-11 rounded-full border border-white/5 flex items-center justify-center text-white/30 transition-all duration-300"
                      aria-label={social.name}
                    >
                      <Icon size={20} />
                    </motion.a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-10 border-t border-white/5 flex flex-col items-center gap-6 md:gap-8">
          <div className="text-white/20 text-[10px] md:text-[11px] font-mono tracking-widest uppercase text-center px-4">
            © 2026 MAKIN.OS — BUILT BY HAND WITH PASSION & PRECISION
          </div>
          
          <motion.button
            onClick={scrollToTop}
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.9 }}
            className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:border-white/30 hover:bg-white/5 transition-all shadow-2xl"
          >
            <ArrowUp size={24} />
          </motion.button>
        </div>
      </div>

      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[80%] h-32 bg-brand-primary/10 blur-[100px] pointer-events-none" />
    </footer>
  );
}
