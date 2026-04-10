'use client'
// ── THEME: edit color tokens in globals.css ──
// Contact.tsx — Centered section with headline, subtitle, and pill-outline contact buttons.
// Safe to edit: contact data in lib/data.ts, SUBTITLE constant below.

import { motion } from 'framer-motion'
import { staggerContainer, fadeInUp } from '@/lib/variants'
import { contactInfo } from '@/lib/data'
import { Mail, Github, Linkedin, Phone } from 'lucide-react'

// ── TODO: replace ── Edit the contact section subtitle
const SUBTITLE =
  "Open to internship opportunities, collaborations, and interesting projects. Feel free to reach out — I'd love to connect!"

export default function Contact() {
  const buttons = [
    {
      icon: <Mail size={15} />,
      label: contactInfo.email,
      href: `mailto:${contactInfo.email}`,
      external: false,
    },
    {
      icon: <Github size={15} />,
      label: `GitHub: ${contactInfo.github}`,
      href: contactInfo.githubUrl,
      external: true,
    },
    {
      icon: <Linkedin size={15} />,
      label: `LinkedIn: ${contactInfo.linkedin}`,
      href: contactInfo.linkedinUrl,
      external: true,
    },
    {
      icon: <Phone size={15} />,
      label: contactInfo.phone,
      href: `tel:${contactInfo.phone.replace(/\s/g, '')}`,
      external: false,
    },
  ]

  return (
    <section
      className="py-24 px-4"
      style={{ backgroundColor: 'var(--background)' }}
    >
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        className="max-w-2xl mx-auto text-center"
      >
        {/* Label */}
        <motion.p
          variants={fadeInUp}
          className="text-xs uppercase tracking-widest font-semibold mb-2"
          style={{ color: 'var(--accent)' }}
        >
          Get in Touch
        </motion.p>

        {/* Headline */}
        <motion.h2
          variants={fadeInUp}
          className="text-3xl font-playfair font-bold mb-4"
          style={{ color: 'var(--accent)' }}
        >
          Contact Me
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          variants={fadeInUp}
          className="text-base leading-relaxed mb-10"
          style={{ color: 'var(--text-secondary)' }}
        >
          {SUBTITLE}
        </motion.p>

        {/* Contact buttons */}
        <motion.div
          variants={staggerContainer}
          className="flex flex-col sm:flex-row flex-wrap justify-center gap-3"
        >
          {buttons.map((btn) => (
            <motion.a
              key={btn.label}
              href={btn.href}
              target={btn.external ? '_blank' : undefined}
              rel={btn.external ? 'noopener noreferrer' : undefined}
              variants={fadeInUp}
              whileHover={{ scale: 1.04, y: -1 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border font-medium text-sm transition-colors duration-200"
              style={{
                borderColor: 'var(--accent)',
                color: 'var(--accent)',
                backgroundColor: 'transparent',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--accent)'
                e.currentTarget.style.color = '#fff'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent'
                e.currentTarget.style.color = 'var(--accent)'
              }}
            >
              {btn.icon}
              {btn.label}
            </motion.a>
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}
