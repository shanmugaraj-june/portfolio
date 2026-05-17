import { motion } from 'framer-motion'
import SectionReveal from '../ui/SectionReveal'
import { timeline } from '../../data/portfolio'

function TimelineItem({ item, index, total }) {
  const isLast = index === total - 1
  const isLeft = index % 2 === 0

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`relative flex gap-0 md:gap-8 ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'}`}
    >
      {/* Content */}
      <div className={`w-full md:w-[calc(50%-2rem)] ${isLeft ? 'md:text-right' : 'md:text-left'}`}>
        <div className={`card-dark p-5 hover:border-obsidian-600 transition-colors duration-300 mb-0 md:mb-0 ${isLeft ? 'md:ml-auto' : ''}`}>
          <div className="flex items-center gap-2 mb-3 flex-wrap">
            <span className="font-mono text-[10px] text-ember-400 bg-ember-500/10 border border-ember-500/20 px-2 py-0.5 rounded-sm">
              {item.year} · {item.quarter}
            </span>
          </div>
          <h3 className="font-display font-600 text-base text-chalk-100 mb-2">
            {item.title}
          </h3>
          <p className="font-body font-300 text-sm text-chalk-400 leading-relaxed mb-4">
            {item.description}
          </p>
          <div className={`flex flex-wrap gap-1.5 ${isLeft ? 'md:justify-end' : 'justify-start'}`}>
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="font-mono text-[10px] text-chalk-500 bg-obsidian-900 border border-obsidian-700 px-2 py-0.5 rounded-sm"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Center dot — hidden on mobile, shown on md+ */}
      <div className="hidden md:flex flex-col items-center flex-shrink-0 w-16">
        <div className="w-3 h-3 rounded-full bg-ember-500 border-2 border-obsidian-950 shadow-lg mt-5 relative z-10" />
        {!isLast && (
          <div className="flex-1 w-px bg-obsidian-700 mt-1" />
        )}
      </div>

      {/* Placeholder for opposite side */}
      <div className="hidden md:block w-[calc(50%-2rem)]" />
    </motion.div>
  )
}

export default function Journey() {
  return (
    <section id="journey" className="py-24 md:py-32 bg-obsidian-900">
      <div className="section-container">
        <div className="max-w-2xl mb-16">
          <SectionReveal>
            <span className="section-label">Journey</span>
          </SectionReveal>
          <SectionReveal delay={0.1}>
            <h2 className="font-display font-700 text-4xl md:text-5xl text-chalk-50 leading-tight mt-4">
              How I got here
            </h2>
          </SectionReveal>
          <SectionReveal delay={0.15}>
            <p className="text-chalk-400 font-300 text-base mt-4 leading-relaxed">
              A honest timeline of learning, building, and getting better. No bootcamp shortcut — just consistent work over time.
            </p>
          </SectionReveal>
        </div>

        {/* Mobile: vertical list */}
        <div className="md:hidden space-y-4">
          {timeline.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="relative pl-6 border-l border-obsidian-700"
            >
              <div className="absolute left-0 top-1 w-2.5 h-2.5 rounded-full bg-ember-500 -translate-x-1/2 border-2 border-obsidian-900" />
              <div className="card-dark p-4">
                <span className="font-mono text-[10px] text-ember-400">
                  {item.year} · {item.quarter}
                </span>
                <h3 className="font-display font-600 text-base text-chalk-100 mt-1 mb-2">
                  {item.title}
                </h3>
                <p className="font-body font-300 text-sm text-chalk-400 leading-relaxed mb-3">
                  {item.description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span key={tag} className="font-mono text-[10px] text-chalk-500 bg-obsidian-900 border border-obsidian-700 px-2 py-0.5 rounded-sm">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Desktop: alternating timeline */}
        <div className="hidden md:flex flex-col gap-8">
          {timeline.map((item, i) => (
            <TimelineItem key={i} item={item} index={i} total={timeline.length} />
          ))}
        </div>
      </div>
    </section>
  )
}
