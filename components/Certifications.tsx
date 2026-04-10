'use client'
// ── THEME: edit color tokens in globals.css ──
// Certifications.tsx — Badge-style pill list of technical certifications.
// Safe to edit: certification data lives entirely in lib/data.ts.

import { motion } from 'framer-motion'
import { staggerContainer, fadeInUp } from '@/lib/variants'
import { certifications } from '@/lib/data'

export default function Certifications() {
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
        className="max-w-2xl mx-auto"
      >
        {/* Section heading */}
        <motion.div variants={fadeInUp} className="text-center mb-14">
          <p
            className="text-xs uppercase tracking-widest font-semibold mb-2"
            style={{ color: 'var(--accent)' }}
          >
            Credentials
          </p>
          <h2
            className="text-3xl font-playfair font-bold"
            style={{ color: 'var(--text-primary)' }}
          >
            Certifications
          </h2>
        </motion.div>

        {/* Cert rows */}
        <div className="flex flex-col gap-4">
          {certifications.map((cert, i) => (
            <motion.div
              key={i}
              variants={fadeInUp}
              whileHover={{ scale: 1.015, x: 2 }}
              transition={{ duration: 0.18 }}
              className="flex items-center justify-between px-6 py-4 rounded-2xl border"
              style={{
                backgroundColor: 'var(--card-bg)',
                borderColor: 'var(--border)',
              }}
            >
              {/* Left: checkmark + name + issuer */}
              <div className="flex items-center gap-4">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 text-white text-xs font-bold"
                  style={{ backgroundColor: 'var(--accent)' }}
                >
                  ✓
                </div>
                <div>
                  <p
                    className="text-sm font-semibold leading-snug"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {cert.name}
                  </p>
                  <p
                    className="text-xs mt-0.5"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {cert.issuer}
                  </p>
                </div>
              </div>

              {/* Right: verified pill — links to certificate if url is set */}
              {cert.url ? (
                <a
                  href={cert.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold px-3 py-1 rounded-full border flex-shrink-0 transition-colors duration-200"
                  style={{
                    borderColor: 'var(--accent)',
                    color: 'var(--accent)',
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
                  Verified ↗
                </a>
              ) : (
                <span
                  className="text-xs font-semibold px-3 py-1 rounded-full border flex-shrink-0"
                  style={{
                    borderColor: 'var(--accent)',
                    color: 'var(--accent)',
                  }}
                >
                  Verified
                </span>
              )}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
