import { motion, AnimatePresence } from "motion/react";
import { Github, Twitter, Linkedin, Instagram, Phone, Menu, X, Sun, Moon, ArrowUp, Mail } from "lucide-react";
import { useState, useEffect } from "react";
import { SOCIAL_LINKS } from "../constants.js";

const iconMap = {
  Twitter: Twitter,
  Github: Github,
  Linkedin: Linkedin,
  Instagram: Instagram,
  Phone: Phone,
  Mail: Mail
};

const ScrambleText = ({ text }) => {
  const [displayText, setDisplayText] = useState(text);
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ. ";

  useEffect(() => {
    let iteration = 0;
    const interval = setInterval(() => {
      setDisplayText(
        text
          .split("")
          .map((letter, index) => {
            if (index < iteration) {
              return text[index];
            }
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join("")
      );

      if (iteration >= text.length) {
        clearInterval(interval);
      }

      iteration += 1 / 3;
    }, 50);

    return () => clearInterval(interval);
  }, [text]);

  return <span className="font-mono">{displayText}</span>;
}

export default function Navbar({ theme, toggleTheme }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Determine if text should be shown (only at top)
      setIsScrolled(currentScrollY > 20);

      // Show back to top button after 500px
      setShowBackToTop(currentScrollY > 500);

      // Determine visibility based on direction
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false); // Scrolling down
      } else {
        setIsVisible(true); // Scrolling up
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { name: "Work", href: "#work" },
    { name: "About", href: "#about" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? "py-3" : "py-8"
      }`}
      id="navbar"
    >
      {/* Expanding Background on Scroll */}
      <motion.div 
        initial={false}
        animate={{
          width: isScrolled ? "100%" : "auto",
          borderRadius: isScrolled ? "0px" : "100px",
          height: isScrolled ? "100%" : "auto",
          opacity: isScrolled ? 1 : 0
        }}
        className="absolute inset-0 bg-bg-color/80 backdrop-blur-xl border-b border-white/5 z-[-1] mx-auto"
        style={{
          maxWidth: isScrolled ? "100%" : "min(90vw, 600px)"
        }}
      />

      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between md:grid md:grid-cols-3">
        {/* Left: Logo */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ 
            opacity: isVisible ? 1 : 0, 
            x: isVisible ? 0 : -20,
          }}
          className="text-xl font-bold tracking-tighter z-10"
        >
          <a href="#" className="flex items-center gap-2">
            <motion.div 
              layoutId="logo-container"
              className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-primary to-brand-secondary flex items-center justify-center text-white font-mono text-sm shrink-0"
            >
              M
            </motion.div>
            <AnimatePresence mode="wait">
              {!isScrolled && (
                <motion.span
                  initial={{ opacity: 0, width: 0, x: -10 }}
                  animate={{ opacity: 1, width: "auto", x: 0 }}
                  exit={{ opacity: 0, width: 0, x: -10 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="overflow-hidden whitespace-nowrap hidden sm:block"
                >
                  <ScrambleText text="MAKIN.OS" />
                </motion.span>
              )}
            </AnimatePresence>
          </a>
        </motion.div>

        {/* Center: Nav (Desktop only) */}
        <div className="hidden md:flex flex-col items-center">
          {/* Nav Links */}
          <div className={`flex items-center gap-1 transition-all duration-300 ${!isScrolled ? "glass p-1 rounded-full border-white/5 shadow-xl" : ""}`}>
            {navLinks.map((link) => (
              <motion.a
                key={link.name}
                href={link.href}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-5 py-1.5 rounded-full text-[13px] font-medium text-white/70 hover:text-white hover:bg-white/5 transition-colors"
              >
                {link.name}
              </motion.a>
            ))}
          </div>
        </div>

        {/* Right: Socials & Actions */}
        <div className="flex items-center justify-end gap-3 z-10">
          <div className="hidden lg:flex items-center gap-3">
            {SOCIAL_LINKS.filter(s => ['Twitter', 'Instagram', 'Github'].includes(s.name)).map((social, i) => {
              const Icon = iconMap[social.icon];
              return (
                <motion.a 
                  key={i}
                  href={social.url} 
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -2 }}
                  className="text-white/50 hover:text-white transition-colors"
                >
                  <Icon size={18} />
                </motion.a>
              );
            })}
          </div>

          <div className="h-4 w-px bg-white/10 hidden md:block" />

          {/* Theme Toggle Button */}
          <motion.button
            onClick={toggleTheme}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="w-10 h-10 rounded-full glass border border-white/5 flex items-center justify-center text-white/50 hover:text-white transition-all"
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </motion.button>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden text-white p-2 hover:bg-white/5 rounded-full transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            id="mobile-menu-toggle"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 right-0 glass backdrop-blur-2xl border-b border-white/10 p-8 space-y-6 md:hidden flex flex-col items-center text-center"
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-lg font-medium text-white/80 hover:text-white"
            >
              {link.name}
            </a>
          ))}
          <div className="flex gap-6 pt-6 border-t border-white/10 w-full justify-center">
            {SOCIAL_LINKS.filter(s => s.icon !== 'Mail').map((social, i) => {
              const Icon = iconMap[social.icon];
              return (
                <a key={i} href={social.url} target="_blank" rel="noopener noreferrer" className="text-white/50 hover:text-white">
                  <Icon size={24} />
                </a>
              );
            })}
          </div>
        </motion.div>
      )}

      {/* Back to Top Button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 20 }}
            onClick={scrollToTop}
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.9 }}
            className="fixed bottom-8 right-8 w-12 h-12 rounded-full glass flex items-center justify-center text-white/50 hover:text-white hover:border-brand-primary/50 transition-all z-[60] shadow-2xl"
            aria-label="Back to Top"
          >
            <ArrowUp size={24} />
          </motion.button>
        )}
      </AnimatePresence>
    </nav>
  );
}
