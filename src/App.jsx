import { useState, useEffect } from 'react'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Projects from './components/Projects'
import Shop from './components/Shop'
import Team from './components/Team'
import Contact from './components/Contact'
import Navbar from './components/Navbar'

function App() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="min-h-screen bg-electric-dark">
      <Navbar scrolled={scrolled} />
      <Hero />
      <About />
      <Services />
      <Projects />
      <Shop />
      <Team />
      <Contact />
    </div>
  )
}

export default App


