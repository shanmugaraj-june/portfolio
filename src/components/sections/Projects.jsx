import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiGithub, FiExternalLink, FiArrowRight } from 'react-icons/fi'
import SectionReveal from '../ui/SectionReveal'
import { projects } from '../../data/portfolio'

function TechBadge({ tech }) {
  return (
    <span className="inline-flex items-center px-2.5 py-1 bg-obsidian-900/60 border border-obsidian-700 text-chalk-400 font-mono text-[11px] rounded-sm">
      {tech}
    </span>
  )
}

function ProjectCard({ project, index }) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.15, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative bg-obsidian-800 border border-obsidian-700 rounded-sm overflow-hidden hover:border-obsidian-600 transition-all duration-400"
    >
      {/* Visual header */}
      {/* Visual header */}
<div className="relative h-52 overflow-hidden">

  {/* Project Image */}
  <img
    src={project.image}
    alt={project.title}
     className="w-full h-full object-cover"
  />

  {/* Overlay */}
  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

  {/* Category */}
  <div className="absolute top-4 right-4 z-10">
    <span className="font-mono text-[10px] text-white/70 uppercase tracking-widest bg-black/30 px-2 py-1 rounded-sm backdrop-blur-sm">
      {project.category}
    </span>
  </div>

  {/* Project Number */}
  <div className="absolute bottom-4 left-4 z-10">
    <div className="font-display font-700 text-5xl text-white/20">
      {String(index + 1).padStart(2, '0')}
    </div>
  </div>

  {/* Hover Arrow */}
  <motion.div
    animate={
      hovered
        ? { opacity: 1, x: 0 }
        : { opacity: 0, x: -10 }
    }
    transition={{ duration: 0.3 }}
    className="absolute bottom-4 right-4 z-10"
  >
    <FiArrowRight size={16} className="text-white/80" />
  </motion.div>
</div>

      {/* Content */}
      <div className="p-6">
        <div className="mb-4">
          <h3 className="font-display font-700 text-xl text-chalk-50 mb-1 group-hover:text-chalk-50 transition-colors">
            {project.title}
          </h3>
          <p className="font-mono text-[11px] text-ember-400 tracking-wide uppercase">
            {project.subtitle}
          </p>
        </div>

        <p className="text-chalk-400 font-300 text-sm leading-relaxed mb-5 line-clamp-3">
          {project.description}
        </p>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tech.map((tech) => (
            <TechBadge key={tech} tech={tech} />
          ))}
        </div>

        {/* Action links */}
        <div className="flex items-center gap-3 pt-4 border-t border-obsidian-700/60">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-chalk-400 hover:text-chalk-100 text-sm font-400 transition-colors duration-200"
          >
            <FiGithub size={15} />
            Source
          </a>
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-chalk-400 hover:text-chalk-100 text-sm font-400 transition-colors duration-200"
          >
            <FiExternalLink size={15} />
            Live Demo
          </a>
        </div>
      </div>
    </motion.article>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="py-24 md:py-32 bg-obsidian-950">
      <div className="section-container">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div>
            <SectionReveal>
              <span className="section-label">Selected Work</span>
            </SectionReveal>
            <SectionReveal delay={0.1}>
              <h2 className="font-display font-700 text-4xl md:text-5xl text-chalk-50 leading-tight mt-4">
                Projects that
                <br />
                <span className="text-gradient">actually shipped.</span>
              </h2>
            </SectionReveal>
          </div>
          <SectionReveal delay={0.15} direction="left">
            <p className="text-chalk-400 font-300 text-sm max-w-xs leading-relaxed">
              Real clients, real deadlines, real edge cases. Each one taught me something that tutorials don't cover.
            </p>
          </SectionReveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
