import { motion } from 'framer-motion'
import { FiGithub, FiLinkedin, FiMail, FiArrowDown } from 'react-icons/fi'
import { HiDownload } from 'react-icons/hi'
import { useTypingEffect } from '../../hooks/useTypingEffect'
import { personalInfo } from '../../data/portfolio'

const typingPhrases = [
  'Full-Stack Developer.',
  'MERN Stack Engineer.',
  'UI/UX Craftsman.',
  'Problem Solver.',
]

const socialLinks = [
  { icon: FiGithub, href: personalInfo.github, label: 'GitHub' },
  { icon: FiLinkedin, href: personalInfo.linkedin, label: 'LinkedIn' },
  { icon: FiMail, href: `mailto:${personalInfo.email}`, label: 'Email' },
]

export default function Hero() {
  const typedText = useTypingEffect(typingPhrases)

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.3 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 28 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
    },
  }

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden noise-texture"
    >
      {/* Background elements */}
      <div className="absolute inset-0 bg-obsidian-950" />
      <div
        className="absolute top-0 right-0 w-[600px] h-[600px] opacity-[0.035] rounded-full blur-3xl"
        style={{ background: 'radial-gradient(circle, #f97316 0%, transparent 70%)' }}
      />
      <div
        className="absolute bottom-0 left-0 w-[400px] h-[400px] opacity-[0.025] rounded-full blur-3xl"
        style={{ background: 'radial-gradient(circle, #3b82f6 0%, transparent 70%)' }}
      />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: `linear-gradient(rgba(148,163,184,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.4) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      <div className="section-container relative z-10 pt-28 pb-16">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-3xl"
        >
          {/* Pre-label */}
          <motion.div variants={itemVariants} className="flex items-center gap-3 mb-7">
            <span className="section-label">Available for opportunities</span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-emerald-400/70 font-mono text-[10px] uppercase tracking-widest">Open to work</span>
            </span>
          </motion.div>

          {/* Name */}
          <motion.h1
            variants={itemVariants}
            className="font-display font-700 text-5xl sm:text-6xl md:text-7xl text-chalk-50 leading-[0.95] tracking-tight mb-5"
          >
            Shanmuga
            <br />
            <span className="text-gradient">Raj</span>
          </motion.h1>

          {/* Typing role */}
          <motion.div variants={itemVariants} className="mb-7 h-9">
            <span className="font-display font-500 text-xl md:text-2xl text-chalk-400">
              {typedText}
              <span className="typing-cursor" />
            </span>
          </motion.div>

          {/* Bio snippet */}
          <motion.p
            variants={itemVariants}
            className="font-body font-300 text-base md:text-lg text-chalk-400 leading-relaxed max-w-xl mb-10"
          >
            I build full-stack web applications with React, Node.js, and modern backend
            infrastructure. Focused on clean architecture, thoughtful UI, and code that actually ships.
          </motion.p>

          {/* CTAs */}
          <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-4 mb-12">
            <button onClick={scrollToProjects} className="btn-primary">
              View Projects
              <FiArrowDown size={14} />
            </button>
            <a
              href={personalInfo.resumeUrl}
              download
              className="btn-ghost"
            >
              <HiDownload size={16} />
              Download Resume
            </a>
          </motion.div>

          {/* Social links */}
          <motion.div variants={itemVariants} className="flex items-center gap-5">
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="group flex items-center gap-2 text-chalk-500 hover:text-chalk-100 transition-all duration-200"
              >
                <Icon size={18} className="group-hover:scale-110 transition-transform duration-200" />
                <span className="font-mono text-xs tracking-wide text-chalk-500 group-hover:text-chalk-300 transition-colors">
                  {label}
                </span>
              </a>
            ))}
          </motion.div>
        </motion.div>

        {/* Floating side label */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="absolute right-8 bottom-24 hidden lg:flex flex-col items-center gap-3"
        >
          <div
            className="h-20 w-px"
            style={{ background: 'linear-gradient(to bottom, transparent, rgba(249,115,22,0.5))' }}
          />
          <span
            className="font-mono text-[10px] text-chalk-500 tracking-[0.25em] uppercase"
            style={{ writingMode: 'vertical-rl' }}
          >
            Chennai, India
          </span>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
          >
            <FiArrowDown size={16} className="text-chalk-600" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
