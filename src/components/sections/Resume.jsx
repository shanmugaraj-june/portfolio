import { motion } from 'framer-motion'
import { HiDownload } from 'react-icons/hi'
import { FiBook, FiAward } from 'react-icons/fi'
import SectionReveal from '../ui/SectionReveal'
import { personalInfo } from '../../data/portfolio'

const education = [
  {
    degree: 'Bachelor of Engineering',
    field: 'Computer Science & Engineering',
    institution: 'Anna University',
    period: '2021 – 2025',
    status: 'Completed',
  },
]

const certifications = [
  { name: 'Full-Stack Web Development', issuer: 'Udemy / FreeCodeCamp', year: '2023' },
  { name: 'MongoDB Developer Path', issuer: 'MongoDB University', year: '2024' },
  { name: 'React.js — The Complete Guide', issuer: 'Udemy', year: '2023' },
]

export default function Resume() {
  return (
    <section id="resume" className="py-24 md:py-32 bg-obsidian-950">
      <div className="section-container">
        <div className="max-w-2xl mb-14">
          <SectionReveal>
            <span className="section-label">Resume</span>
          </SectionReveal>
          <SectionReveal delay={0.1}>
            <h2 className="font-display font-700 text-4xl md:text-5xl text-chalk-50 leading-tight mt-4">
              Credentials
            </h2>
          </SectionReveal>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Download card */}
          <SectionReveal delay={0.1}>
            <div className="card-dark p-7 lg:col-span-1 flex flex-col items-start gap-6 border-ember-500/20 hover:border-ember-500/40 transition-colors duration-300 glow-ember">
              <div>
                <div className="w-10 h-10 bg-ember-500/10 border border-ember-500/20 rounded-sm flex items-center justify-center mb-4">
                  <HiDownload className="text-ember-400" size={18} />
                </div>
                <h3 className="font-display font-600 text-xl text-chalk-50 mb-2">
                  Resume
                </h3>
                <p className="text-chalk-400 font-300 text-sm leading-relaxed">
                  Full CV with project details, skills summary, and contact information.
                </p>
              </div>
              <a
                href={personalInfo.resumeUrl}
                download
                className="btn-primary w-full justify-center"
              >
                <HiDownload size={16} />
                Download PDF
              </a>
              <p className="font-mono text-[10px] text-chalk-600 uppercase tracking-widest">
                Last updated · 2025
              </p>
            </div>
          </SectionReveal>

          {/* Education */}
          <SectionReveal delay={0.15}>
            <div className="card-dark p-7 h-full">
              <div className="flex items-center gap-3 mb-6">
                <FiBook size={16} className="text-ember-400" />
                <span className="font-mono text-xs text-chalk-500 uppercase tracking-widest">Education</span>
              </div>
              <div className="space-y-5">
                {education.map((edu, i) => (
                  <div key={i}>
                    <div className="font-display font-600 text-base text-chalk-100 mb-1">
                      {edu.degree}
                    </div>
                    <div className="text-chalk-400 font-300 text-sm mb-1">{edu.field}</div>
                    <div className="flex items-center justify-between">
                      <span className="text-chalk-500 font-mono text-xs">{edu.institution}</span>
                      <span className="text-chalk-500 font-mono text-xs">{edu.period}</span>
                    </div>
                    <div className="mt-2">
                      <span className="font-mono text-[10px] text-emerald-400 bg-emerald-400/10 border border-emerald-400/20 px-2 py-0.5 rounded-sm">
                        {edu.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </SectionReveal>

          {/* Certifications */}
          <SectionReveal delay={0.2}>
            <div className="card-dark p-7 h-full">
              <div className="flex items-center gap-3 mb-6">
                <FiAward size={16} className="text-ember-400" />
                <span className="font-mono text-xs text-chalk-500 uppercase tracking-widest">Certifications</span>
              </div>
              <div className="space-y-4">
                {certifications.map((cert, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 + i * 0.09, duration: 0.5 }}
                    className="flex items-start gap-3 group"
                  >
                    <span className="text-ember-500 mt-1 text-xs flex-shrink-0">▸</span>
                    <div>
                      <div className="font-body font-400 text-sm text-chalk-200 group-hover:text-chalk-50 transition-colors">
                        {cert.name}
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="font-mono text-[10px] text-chalk-500">{cert.issuer}</span>
                        <span className="font-mono text-[10px] text-chalk-600">·</span>
                        <span className="font-mono text-[10px] text-chalk-600">{cert.year}</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  )
}
