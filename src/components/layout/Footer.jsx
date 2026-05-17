import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import { personalInfo, navLinks } from '../../data/portfolio'

export default function Footer() {
  const year = new Date().getFullYear()

  const handleNav = (href) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="border-t border-obsidian-700/50 bg-obsidian-950">
      <div className="section-container py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="font-display font-700 text-xl text-chalk-50 mb-3">
             Dev<span className="text-ember-400">X</span>
            </div>
            <p className="text-chalk-400 text-sm font-300 leading-relaxed max-w-xs">
              Full-stack developer building thoughtful, production-grade web applications from Chennai.
            </p>
          </div>

          {/* Links */}
          <div>
            <p className="text-chalk-500 text-xs font-mono tracking-[0.15em] uppercase mb-4">Quick Links</p>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => handleNav(link.href)}
                    className="text-chalk-400 hover:text-chalk-100 text-sm font-400 transition-colors duration-200"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-chalk-500 text-xs font-mono tracking-[0.15em] uppercase mb-4">Find me</p>
            <div className="flex flex-col gap-3">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-chalk-400 hover:text-chalk-100 text-sm transition-colors"
              >
                <FiGithub size={14} />
                GitHub
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-chalk-400 hover:text-chalk-100 text-sm transition-colors"
              >
                <FiLinkedin size={14} />
                LinkedIn
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-2 text-chalk-400 hover:text-chalk-100 text-sm transition-colors"
              >
                <FiMail size={14} />
                {personalInfo.email}
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-obsidian-700/40 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-chalk-500 text-xs font-mono">
            © {year} Shanmuga Raj. All rights reserved.
          </p>
          <p className="text-chalk-500 text-xs font-mono">
            Built with React & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  )
}
