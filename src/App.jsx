import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import WorkGrid from "./components/WorkGrid.jsx";
import About from "./components/About.jsx";
import Footer from "./components/Footer.jsx";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  const [theme, setTheme] = useState('dark');
  const [isLoading, setIsLoading] = useState(true);

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    document.documentElement.classList.toggle('light', newTheme === 'light');
  };

  useEffect(() => {
    // Simulate initial loading time
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    const observerOptions = {
      threshold: 0.1,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    }, observerOptions);

    const sections = document.querySelectorAll("section");
    sections.forEach((section) => {
      section.classList.add("fade-in-up");
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative min-h-screen selection:bg-brand-primary/30">
      <AnimatePresence mode="wait">
        {isLoading && (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[var(--bg-color)]/20 backdrop-blur-3xl"
          >
            <motion.div
              layoutId="logo-container"
              initial={{ scale: 0, rotate: 0 }}
              animate={{ scale: 2.5, rotate: 360 }}
              transition={{ 
                scale: { duration: 0.8, type: "spring" },
                rotate: { duration: 2, repeat: Infinity, ease: "linear" }
              }}
              className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-primary to-brand-secondary flex items-center justify-center text-white font-mono text-xl shadow-[0_0_50px_rgba(168,85,247,0.5)]"
            >
              M
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className={`transition-all duration-1000 ${isLoading ? "blur-xl scale-110 opacity-50" : "blur-0 scale-100 opacity-100"}`}>
        <Navbar theme={theme} toggleTheme={toggleTheme} />
        <main>
          <Hero />
          <WorkGrid />
          <About />
        </main>
        <Footer />
      </div>
    </div>
  );
}
