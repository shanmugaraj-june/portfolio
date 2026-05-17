import { motion } from 'framer-motion'
import { FiMapPin } from 'react-icons/fi'
import SectionReveal from '../ui/SectionReveal'
import { personalInfo } from '../../data/portfolio'

const techStack = [
  'React.js', 'Node.js', 'Express.js', 'MongoDB',
  'PostgreSQL', 'Prisma', 'JavaScript', 'Tailwind CSS',
  'JWT Auth', 'REST APIs', 'Git', 'Flutter',
]

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-obsidian-950">
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Left — Text */}
          <div>
            <SectionReveal>
              <span className="section-label">About</span>
            </SectionReveal>

            <SectionReveal delay={0.1}>
              <h2 className="font-display font-700 text-4xl md:text-5xl text-chalk-50 leading-tight mt-4 mb-8">
                Building for the web,
                <br />
                <span className="text-gradient">engineering for scale.</span>
              </h2>
            </SectionReveal>

            <SectionReveal delay={0.15}>
              <div className="space-y-5 text-chalk-400 font-300 leading-relaxed text-[15px]">
                <p>
                  I'm a full-stack developer based in Chennai with a genuine interest in how the
                  pieces of a web system connect. I care about clean API design, sensible database
                  schemas, and UI that communicates clearly — not just code that compiles.
                </p>
                <p>
                  Over the past 18 months I've shipped production applications for real clients
                  in industrial and construction sectors, built a team collaboration platform from
                  scratch, and developed an intuition for what makes software reliable vs brittle.
                </p>
                <p>
                  I work primarily in the MERN stack but I'm not stack-loyal — I use what the
                  problem demands. Lately I've been spending more time on system design, database
                  modeling, and algorithms — the foundational work that makes the difference
                  between a developer who can ship and one who can architect.
                </p>
              </div>
            </SectionReveal>

            <SectionReveal delay={0.2}>
              <div className="flex items-center gap-2 mt-6 text-chalk-500 text-sm font-mono">
                <FiMapPin size={13} className="text-ember-400" />
                <span>{personalInfo.location}</span>
              </div>
            </SectionReveal>
          </div>

          {/* Right — Stats & Tech */}
          <div className="space-y-8">
            {/* Stats */}
            <SectionReveal delay={0.1} direction="left">
              <div className="grid grid-cols-2 gap-4">
                {personalInfo.stats.map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 + i * 0.08, duration: 0.5 }}
                    className="card-dark p-5 group hover:border-obsidian-600 transition-colors duration-300"
                  >
                    <div className="font-display font-700 text-3xl text-chalk-50 mb-1 group-hover:text-ember-400 transition-colors duration-300">
                      {stat.value}
                    </div>
                    <div className="font-mono text-[11px] text-chalk-500 uppercase tracking-widest">
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </SectionReveal>

            {/* Tech stack */}
            <SectionReveal delay={0.2} direction="left">
              <div>
                <p className="section-label mb-5">Tech Stack</p>
                <div className="flex flex-wrap gap-2">
                  {techStack.map((tech, i) => (
                    <motion.span
                      key={tech}
                      initial={{ opacity: 0, scale: 0.85 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.05 * i, duration: 0.35 }}
                      className="inline-flex items-center px-3 py-1.5 bg-obsidian-800 border border-obsidian-700 text-chalk-300 font-mono text-xs rounded-sm hover:border-ember-500/40 hover:text-chalk-100 transition-all duration-200 cursor-default"
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
              </div>
            </SectionReveal>

            {/* What I'm focused on */}
            <SectionReveal delay={0.3} direction="left">
              <div className="card-dark p-5 border-l-2 border-ember-500">
                <p className="section-label mb-3">Currently focused on</p>
                <ul className="space-y-2 text-chalk-400 text-sm font-300">
                  <li className="flex items-start gap-2">
                    <span className="text-ember-400 mt-1 text-xs">▸</span>
                    DSA & problem solving for engineering roles
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-ember-400 mt-1 text-xs">▸</span>
                    System design & scalable backend architecture
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-ember-400 mt-1 text-xs">▸</span>
                    Building deeper expertise in PostgreSQL & data modeling
                  </li>
                </ul>
              </div>
            </SectionReveal>
          </div>
        </div>
      </div>
    </section>
  )
}
