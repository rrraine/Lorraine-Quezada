'use client'
// ── THEME: edit color tokens in globals.css ──
// Hero.tsx — Landing section: greeting label, headline, large photo with Resume overlay.
// Safe to edit: headline text, resume link path (public/resume.pdf), photo path.

import { useState } from 'react'
import { motion } from 'framer-motion'
import { staggerContainer, fadeInUp } from '@/lib/variants'

export default function Hero() {
  const [photoError, setPhotoError] = useState(false)

  return (
    <section
      className="flex flex-col items-center pt-28 pb-0 overflow-hidden"
      style={{ backgroundColor: 'var(--background)' }}
    >
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="w-full flex flex-col items-center"
      >
        {/* Label */}
        <motion.p
          variants={fadeInUp}
          className="text-xs tracking-[0.35em] uppercase font-semibold"
          style={{ color: 'var(--accent)' }}
        >
          HELLO!
        </motion.p>

        {/* Headline */}
        <motion.h1
          variants={fadeInUp}
          className="text-5xl md:text-6xl lg:text-7xl font-playfair font-bold mt-3 mb-10 text-center leading-tight px-4"
          style={{ color: 'var(--text-primary)' }}
        >
          {/* ── TODO: replace ── Change name or greeting here */}
          I&apos;m <span style={{ color: 'var(--accent)' }}>Lorraine</span>!
        </motion.h1>

        {/* Photo with Resume button overlaid at top-center */}
        <motion.div
          variants={fadeInUp}
          className="relative flex justify-center w-full max-w-xs md:max-w-sm"
        >
          {/* Resume + Contact Me buttons — float at the top edge of the photo */}
          <div className="absolute top-0 left-1/2 z-10 -translate-x-1/2 -translate-y-1/2 flex items-center gap-2">
            {/* ── TODO: replace ── Drop your resume at public/resume.pdf */}
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-6 py-3 rounded-full text-white font-semibold text-sm whitespace-nowrap"
              style={{
                backgroundColor: 'var(--accent)',
                boxShadow: '0 6px 20px rgba(155,0,0,0.35)',
              }}
            >
              Resume <span className="text-base leading-none">↗</span>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 px-6 py-3 rounded-full font-semibold text-sm whitespace-nowrap backdrop-blur-md"
              style={{
                backgroundColor: 'var(--surface)',
                border: '1px solid var(--border)',
                color: 'var(--text-primary)',
                boxShadow: '0 4px 16px rgba(0,0,0,0.08)',
              }}
            >
              Contact Me
            </a>
          </div>

          {/* Photo — full body, no circle crop */}
          {photoError ? (
            <div
              className="w-64 h-80 rounded-2xl flex items-center justify-center"
              style={{ border: '2px dashed var(--border)' }}
            >
              <span
                className="text-xs text-center px-4 leading-relaxed"
                style={{ color: 'var(--text-secondary)' }}
              >
                Add L.png<br />to /public
              </span>
            </div>
          ) : (
            // ── TODO: replace ── Drop your photo at public/L.png
            <img
              src="/L.png"
              alt="Lorraine Quezada"
              className="w-full object-contain object-bottom"
              style={{ maxHeight: '72vh' }}
              onError={() => setPhotoError(true)}
            />
          )}
        </motion.div>
      </motion.div>
    </section>
  )
}
