import emailjs from '@emailjs/browser'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiGithub, FiLinkedin, FiMail, FiMapPin, FiSend, FiCheckCircle } from 'react-icons/fi'
import SectionReveal from '../ui/SectionReveal'
import { personalInfo } from '../../data/portfolio'

const contactDetails = [
  { icon: FiMail, label: 'Email', value: personalInfo.email, href: `mailto:${personalInfo.email}` },
  { icon: FiGithub, label: 'GitHub', value: 'github.com/shanmugaraj', href: personalInfo.github },
  { icon: FiLinkedin, label: 'LinkedIn', value: 'linkedin.com/in/shanmugaraj', href: personalInfo.linkedin },
  { icon: FiMapPin, label: 'Location', value: 'Chennai, Tamil Nadu, India', href: null },
]

function InputField({ label, id, type = 'text', value, onChange, error, rows }) {
  const baseClass = `w-full bg-obsidian-800 border text-chalk-200 font-body font-300 text-sm rounded-sm px-4 py-3 outline-none transition-all duration-200 placeholder:text-chalk-600 focus:border-ember-500/60 focus:bg-obsidian-700 ${
    error ? 'border-red-500/50' : 'border-obsidian-600 hover:border-obsidian-500'
  }`

  return (
    <div>
      <label htmlFor={id} className="block font-mono text-[11px] text-chalk-500 uppercase tracking-widest mb-2">
        {label}
      </label>
      {rows ? (
        <textarea
            id={id}
            name={id}
            rows={rows}
            value={value}
            onChange={onChange}
            className={`${baseClass} resize-none`}
            placeholder={`Your ${label.toLowerCase()}...`}
          />
      ) : (
        <input
          id={id}
          name={id}
          type={type}
          value={value}
          onChange={onChange}
          className={baseClass}
          placeholder={`Your ${label.toLowerCase()}...`}
        />
      )}
      {error && (
        <p className="mt-1.5 text-red-400 font-mono text-[11px]">{error}</p>
      )}
    </div>
  )
}

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | loading | success | error

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.email.trim()) e.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email'
    if (!form.message.trim()) e.message = 'Message is required'
    return e
  }
const handleSubmit = async (e) => {
  e.preventDefault()

  const errs = validate()

  if (Object.keys(errs).length > 0) {
    setErrors(errs)
    return
  }

  setErrors({})
  setStatus('loading')

  try {
    await emailjs.send(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      {
        from_name: form.name,
        reply_to: form.email,
        subject: form.subject,
        message: form.message,
      },
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    )

    setStatus('success')

    setForm({
      name: '',
      email: '',
      subject: '',
      message: '',
    })
  } catch (error) {
    console.error(error)
    setStatus('error')
  }
}

  const field = (key) => ({
    value: form[key],
    onChange: (e) => {
      setForm((f) => ({ ...f, [key]: e.target.value }))
      if (errors[key]) setErrors((er) => ({ ...er, [key]: '' }))
    },
    error: errors[key],
  })

  return (
    <section id="contact" className="py-24 md:py-32 bg-obsidian-950">
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Left */}
          <div className="lg:col-span-2">
            <SectionReveal>
              <span className="section-label">Contact</span>
            </SectionReveal>
            <SectionReveal delay={0.1}>
              <h2 className="font-display font-700 text-4xl md:text-5xl text-chalk-50 leading-tight mt-4 mb-6">
                Let's work
                <br />
                <span className="text-gradient">together.</span>
              </h2>
            </SectionReveal>
            <SectionReveal delay={0.15}>
              <p className="text-chalk-400 font-300 text-sm leading-relaxed mb-10">
                Open to full-time roles, freelance projects, and interesting problems worth solving.
                If you have something in mind, let's talk.
              </p>
            </SectionReveal>

            <div className="space-y-5">
              {contactDetails.map(({ icon: Icon, label, value, href }, i) => (
                <SectionReveal key={label} delay={0.2 + i * 0.07}>
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-obsidian-800 border border-obsidian-700 rounded-sm flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Icon size={14} className="text-ember-400" />
                    </div>
                    <div>
                      <div className="font-mono text-[10px] text-chalk-600 uppercase tracking-widest mb-0.5">
                        {label}
                      </div>
                      {href ? (
                        <a
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-chalk-300 font-400 text-sm hover:text-chalk-50 transition-colors"
                        >
                          {value}
                        </a>
                      ) : (
                        <span className="text-chalk-300 font-400 text-sm">{value}</span>
                      )}
                    </div>
                  </div>
                </SectionReveal>
              ))}
            </div>
          </div>

          {/* Right — Form */}
          <SectionReveal delay={0.15} className="lg:col-span-3">
            <div className="card-dark p-7 md:p-9">
              <AnimatePresence mode="wait">
                {status === 'success' ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center text-center py-12 gap-4"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 200, delay: 0.1 }}
                    >
                      <FiCheckCircle size={48} className="text-emerald-400" />
                    </motion.div>
                    <h3 className="font-display font-700 text-xl text-chalk-50">Message sent!</h3>
                    <p className="text-chalk-400 font-300 text-sm">
                      Thanks for reaching out. I'll get back to you within 24–48 hours.
                    </p>
                    <button
                      onClick={() => setStatus('idle')}
                      className="btn-ghost mt-2 text-xs py-2"
                    >
                      Send another
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    className="space-y-5"
                    noValidate
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <InputField label="Name" id="name" {...field('name')} />
                      <InputField label="Email" id="email" type="email" {...field('email')} />
                    </div>
                    <InputField label="Subject" id="subject" {...field('subject')} />
                    <InputField label="Message" id="message" rows={5} {...field('message')} />

                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={status === 'loading'}
                        className="btn-primary w-full sm:w-auto justify-center min-w-[160px]"
                      >
                        {status === 'loading' ? (
                          <>
                            <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            Sending...
                          </>
                        ) : (
                          <>
                            <FiSend size={14} />
                            Send Message
                          </>
                        )}
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  )
}
