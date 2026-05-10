import { motion } from "motion/react";
import { SKILLS } from "../constants.js";

export default function About() {
  return (
    <section className="py-20 md:py-32 px-6 bg-surface relative overflow-hidden" id="about">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-24 items-center">
        <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           className="relative aspect-square rounded-[1.5rem] md:rounded-[2rem] overflow-hidden border border-white/5"
        >
          <img 
            src="https://images.unsplash.com/photo-1531384441138-2736e62e0919?q=80&w=2574&auto=format&fit=crop" 
            alt="Osio Portrait"
            className="w-full h-full object-cover contrast-110 brightness-110"
          />
          <div className="absolute inset-0 bg-brand-primary/5 transition-opacity group-hover:opacity-0" />
          <div className="absolute bottom-6 left-6 right-6 glass p-6 rounded-2xl">
            <p className="text-sm font-medium italic text-white/90">
              "I believe that great design is not just how it looks, but how it works under the hood and how it scales for the user."
            </p>
          </div>
        </motion.div>

        <div>
           <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold tracking-tighter mb-8"
          >
            BEYOND THE <br />PIXELS
          </motion.h2>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="space-y-6 text-white/60 text-lg leading-relaxed"
          >
            <p>
              I'm a multidisciplinary developer with over 5 years of experience building products that span
              the gap between design and engineering. My approach is rooted in technical excellence and a deep
              appreciation for aesthetics.
            </p>
            <p>
              Currently, I'm focused on developing high-performance web applications using React, 
              always pushing the boundaries of what's possible in the browser.
            </p>
          </motion.div>

          <div className="mt-12">
            <h3 className="text-xs font-mono text-brand-primary uppercase tracking-[0.2em] mb-6">Expertise</h3>
            <div className="flex flex-wrap gap-3">
              {SKILLS.map((skill, index) => (
                <motion.span
                  key={skill}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="px-3 md:px-4 py-1.5 md:py-2 rounded-full border border-white/5 bg-white/[0.03] text-xs md:text-sm font-medium text-white/80 hover:bg-white/[0.08] hover:border-white/20 transition-all cursor-default"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
