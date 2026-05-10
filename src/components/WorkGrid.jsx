import { motion } from "motion/react";
import { PROJECTS } from "../constants.js";
import { ExternalLink, ArrowUpRight } from "lucide-react";

export default function WorkGrid() {
  return (
    <section className="py-20 md:py-24 px-6 max-w-7xl mx-auto" id="work">
      <div className="flex flex-col md:flex-row items-end justify-between mb-12 md:mb-16 gap-6 md:gap-8">
        <div className="max-w-xl">
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tighter mb-4"
          >
            SELECTED WORKS
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-white/50 text-base md:text-lg"
          >
            A collection of projects where technology meets design to solve
            complex problems and deliver meaningful user experiences.
          </motion.p>
        </div>
        <motion.div 
           initial={{ opacity: 0, x: 20 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           className="hidden md:block"
        >
          <div className="text-right">
            <div className="text-2xl font-mono text-brand-primary">2021—2026</div>
            <div className="text-xs text-white/30 uppercase tracking-[0.2em]">Latest Archive</div>
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
        {PROJECTS.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -12 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ 
              initial: { delay: index * 0.1 },
              y: { type: "spring", stiffness: 300, damping: 20 }
            }}
            className="group relative"
          >
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/10 bg-surface transition-all duration-500 group-hover:border-brand-primary/40 group-hover:shadow-[0_0_40px_-10px_rgba(168,85,247,0.3)]">
              {/* Card Image */}
              <img 
                src={project.image} 
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
              />
              
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-8">
                <div className="w-full flex justify-between items-center transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                   <div className="flex gap-2">
                     {project.tech.map(t => (
                       <span key={t} className="px-2 py-1 rounded bg-white/10 text-[10px] font-mono text-white/70 backdrop-blur-md">
                         {t}
                       </span>
                     ))}
                   </div>
                   <div className="w-10 h-10 rounded-full bg-foreground text-background flex items-center justify-center">
                     <ArrowUpRight size={20} />
                   </div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex justify-between items-start px-2 md:px-0">
              <div>
                <h3 className="text-xl md:text-2xl font-bold tracking-tight mb-1">{project.title}</h3>
                <p className="text-white/40 text-xs md:text-sm">{project.category}</p>
              </div>
              <motion.a 
                href={project.link}
                whileHover={{ rotate: 45 }}
                className="text-white/20 hover:text-brand-primary"
              >
                <ExternalLink size={20} />
              </motion.a>
            </div>
            <p className="mt-4 text-white/50 text-sm line-clamp-2 max-w-md">
              {project.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
