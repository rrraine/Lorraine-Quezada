'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import SplashScreen from '@/components/SplashScreen'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import About from '@/components/About'
import TechStack from '@/components/TechStack'
import Projects from '@/components/Projects'
import Experience from '@/components/Experience'
import Achievements from '@/components/Achievements'
import Certifications from '@/components/Certifications'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

export default function Home() {
  const [splashDone, setSplashDone] = useState(false)

  return (
    <>
      {/* SplashScreen manages its own exit; calls onComplete when animation finishes */}
      <SplashScreen onComplete={() => setSplashDone(true)} />

      {splashDone && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <Navbar />
          <main>
            <section id="hero">
              <Hero />
            </section>
            <section id="about">
              <About />
            </section>
            <section id="tech-stack">
              <TechStack />
            </section>
            <section id="projects">
              <Projects />
            </section>
            <section id="experience">
              <Experience />
            </section>
            <section id="achievements">
              <Achievements />
            </section>
            <section id="certifications">
              <Certifications />
            </section>
            <section id="contact">
              <Contact />
            </section>
          </main>
          <Footer />
        </motion.div>
      )}
    </>
  )
}
