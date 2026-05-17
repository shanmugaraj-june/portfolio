import { useState, useEffect } from 'react'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import ScrollProgress from './components/ui/ScrollProgress'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Skills from './components/sections/Skills'
import Projects from './components/sections/Projects'
import Journey from './components/sections/Journey'
import Resume from './components/sections/Resume'
import Contact from './components/sections/Contact'

export default function App() {
  const [darkMode, setDarkMode] = useState(true)

  useEffect(() => {
    const saved = localStorage.getItem('theme')
    if (saved) setDarkMode(saved === 'dark')
  }, [])

  useEffect(() => {
    localStorage.setItem('theme', darkMode ? 'dark' : 'light')
    if (darkMode) {
      document.documentElement.classList.add('dark')
      document.body.style.backgroundColor = '#0d1117'
      document.body.style.color = '#d8dce6'
    } else {
      document.documentElement.classList.remove('dark')
      document.body.style.backgroundColor = '#f8f9fb'
      document.body.style.color = '#0d1117'
    }
  }, [darkMode])

  const toggleDark = () => setDarkMode((d) => !d)

  return (
    <div className={darkMode ? '' : 'light-mode'}>
      <ScrollProgress />
      <Navbar darkMode={darkMode} toggleDark={toggleDark} />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Journey />
        <Resume />
        <Contact />
      </main>

      <Footer />
    </div>
  )
}
