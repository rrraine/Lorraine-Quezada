'use client'
// ── THEME: edit color tokens in globals.css ──
// Achievements.tsx — Trophy-style centered cards for competition wins and recognitions.
// Safe to edit: achievement data lives entirely in lib/data.ts.

import { motion } from 'framer-motion'
import { staggerContainer, fadeInUp } from '@/lib/variants'
import { achievements } from '@/lib/data'

export default function Achievements() {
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
        className="max-w-4xl mx-auto"
      >
        {/* Section heading */}
        <motion.div variants={fadeInUp} className="text-center mb-14">
          <p
            className="text-xs uppercase tracking-widest font-semibold mb-2"
            style={{ color: 'var(--accent)' }}
          >
            Recognition
          </p>
          <h2
            className="text-3xl font-playfair font-bold"
            style={{ color: 'var(--text-primary)' }}
          >
            Achievements
          </h2>
        </motion.div>

        {/* Trophy cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {achievements.map((ach, i) => (
            <motion.div
              key={i}
              variants={fadeInUp}
              whileHover={{ scale: 1.02, y: -3 }}
              transition={{ duration: 0.2 }}
              className="rounded-2xl border p-8 text-center flex flex-col items-center gap-3"
              style={{
                backgroundColor: 'var(--card-bg)',
                borderColor: 'var(--border)',
                boxShadow: '0 2px 12px rgba(155,0,0,0.05)',
              }}
            >
              <span className="text-5xl select-none">{ach.icon}</span>
              <h3
                className="text-lg font-playfair font-bold"
                style={{ color: 'var(--text-primary)' }}
              >
                {ach.title}
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{ color: 'var(--text-secondary)' }}
              >
                {ach.subtitle}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
