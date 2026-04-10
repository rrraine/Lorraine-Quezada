'use client'
// ── THEME: edit color tokens in globals.css ──
// Experience.tsx — Vertical timeline of work and leadership experience.
// Safe to edit: experience data lives entirely in lib/data.ts.

import { motion } from 'framer-motion'
import { staggerContainer, fadeInUp } from '@/lib/variants'
import { experiences } from '@/lib/data'

export default function Experience() {
  return (
    <section
      className="py-24 px-4"
      style={{ backgroundColor: 'var(--surface)' }}
    >
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        className="max-w-3xl mx-auto"
      >
        {/* Section heading */}
        <motion.div variants={fadeInUp} className="text-center mb-14">
          <p
            className="text-xs uppercase tracking-widest font-semibold mb-2"
            style={{ color: 'var(--accent)' }}
          >
            Timeline
          </p>
          <h2
            className="text-3xl font-playfair font-bold"
            style={{ color: 'var(--text-primary)' }}
          >
            Experience
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative pl-8">
          {/* Vertical connector line */}
          <div
            className="absolute left-[11px] top-2 bottom-2 w-px"
            style={{ backgroundColor: 'var(--border)' }}
          />

          <div className="flex flex-col gap-8">
            {experiences.map((exp, i) => (
              <motion.div key={i} variants={fadeInUp} className="relative">
                {/* Crimson dot on the timeline */}
                <div
                  className="absolute -left-[21px] top-2 w-4 h-4 rounded-full ring-4"
                  style={{
                    backgroundColor: 'var(--accent)',
                    // ringColor: 'var(--surface)',
                    boxShadow: '0 0 0 4px var(--surface)',
                  }}
                />

                {/* Card */}
                <motion.div
                    whileHover={{ y: -6, scale: 1.004 }}
                    transition={{ type: "spring", stiffness: 260, damping: 20 }}
                    className="rounded-2xl p-6 border transition-shadow duration-300 hover:shadow-xl"
                    style={{
                      backgroundColor: 'var(--card-bg)',
                      borderColor: 'var(--border)',
                    }}
                >
                
                  <p
                    className="text-xs font-semibold mb-1"
                    style={{ color: 'var(--accent)' }}
                  >
                    {exp.period}
                  </p>
                  <h3
                    className="text-xl font-playfair font-bold leading-snug"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {exp.role}
                  </h3>
                  <p
                    className="text-sm mt-0.5 mb-4"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {exp.org}
                  </p>
                  <ul className="flex flex-col gap-2">
                    {exp.bullets.map((bullet, j) => (
                      <li
                        key={j}
                        className="flex gap-2 text-sm leading-snug"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        <span
                          className="mt-0.5 flex-shrink-0 font-bold"
                          style={{ color: 'var(--accent)' }}
                        >
                          ›
                        </span>
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  )
}
