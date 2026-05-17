import { useState } from 'react'
import { motion } from 'framer-motion'
import SectionReveal from '../ui/SectionReveal'
import { useInView } from '../../hooks/useInView'
import { skills } from '../../data/portfolio'

function SkillBar({ name, level, index }) {
  const [ref, inView] = useInView()

  return (
    <div ref={ref} className="group">
      <div className="flex items-center justify-between mb-2">
        <span className="font-body font-400 text-sm text-chalk-300 group-hover:text-chalk-100 transition-colors">
          {name}
        </span>
        <span className="font-mono text-xs text-chalk-500 group-hover:text-ember-400 transition-colors">
          {level}%
        </span>
      </div>
      <div className="h-[3px] bg-obsidian-700 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1.1, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="h-full rounded-full"
          style={{ background: 'linear-gradient(90deg, #f97316, #ea580c)' }}
        />
      </div>
    </div>
  )
}

function CategoryCard({ category, items, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="card-dark p-6 hover:border-obsidian-600 transition-colors duration-300"
    >
      <div className="flex items-center gap-3 mb-6">
        <span className="w-2 h-2 rounded-full bg-ember-500" />
        <h3 className="font-display font-600 text-sm text-chalk-300 uppercase tracking-widest">
          {category}
        </h3>
      </div>
      <div className="space-y-4">
        {items.map((skill, i) => (
          <SkillBar key={skill.name} name={skill.name} level={skill.level} index={i} />
        ))}
      </div>
    </motion.div>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="py-24 md:py-32 bg-obsidian-900">
      <div className="section-container">
        <div className="max-w-2xl mb-16">
          <SectionReveal>
            <span className="section-label">Skills</span>
          </SectionReveal>
          <SectionReveal delay={0.1}>
            <h2 className="font-display font-700 text-4xl md:text-5xl text-chalk-50 leading-tight mt-4">
              Tools I work with
            </h2>
          </SectionReveal>
          <SectionReveal delay={0.15}>
            <p className="text-chalk-400 font-300 text-base mt-4 leading-relaxed">
              A working knowledge across the stack — from component architecture to database design.
              Levels reflect honest self-assessment, not marketing.
            </p>
          </SectionReveal>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skills.map((category, i) => (
            <CategoryCard
              key={category.category}
              category={category.category}
              items={category.items}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
