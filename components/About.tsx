'use client'
// ── THEME: edit color tokens in globals.css ──
// About.tsx — Two-column card: sidebar nav + social links on the left, bio + education on the right.
// Safe to edit: BIO constant, education details, sidebar links.

import { useState } from 'react'
import { motion } from 'framer-motion'
import { staggerContainer, fadeInUp } from '@/lib/variants'
import { contactInfo } from '@/lib/data'

// ── TODO: replace ── Edit your bio paragraph here
const BIO =
  'Aspiring Software Developer and AI/ML Developer passionate about building innovative solutions through software development and artificial intelligence. Experienced in developing technical projects that apply modern tools and data-driven approaches to real-world problems. Driven to continuously learn, collaborate, and create technology that delivers meaningful impact.'

export default function About() {
  const [logoError, setLogoError] = useState(false)

  return (
    <section
      className="pb-24 px-4"
      style={{ backgroundColor: 'var(--background)', paddingTop: 0 }}
    >
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        className="max-w-5xl mx-auto"
      >
        {/* Card — iOS-style window widget */}
        <motion.div
          variants={fadeInUp}
          className="rounded-2xl flex flex-col md:flex-row overflow-hidden"
          style={{
            backgroundColor: 'var(--surface)',
            border: '1px solid var(--border)',
            boxShadow: '0 8px 40px rgba(0,0,0,0.10)',
          }}
        >
          {/* ── Left sidebar ── */}
          <div
            className="md:w-44 flex-shrink-0 flex flex-col gap-2 p-6 pr-6"
            style={{ borderRight: '1px solid var(--border)' }}
          >
            {/* iOS / macOS traffic-light dots — window chrome */}
            <div className="flex items-center gap-1.5 mb-4">
              <span className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: '#EF4444' }} />
              <span className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: '#F59E0B' }} />
              <span className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: '#22C55E' }} />
            </div>

            {/* ── TODO: replace ── Edit sidebar nav links */}
            {[
              { label: 'About',      href: '#about'      },
              { label: 'Tech Stack', href: '#tech-stack' },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-sans py-1 transition-colors hover:underline"
                style={{ color: 'var(--text-primary)' }}
              >
                {link.label}
              </a>
            ))}

            {/* Social link — label + links grouped */}
            <div className="mt-4 flex flex-col gap-1">
              <span
                className="text-sm font-sans py-1"
                style={{ color: 'var(--text-secondary)' }}
              >
                Social Link
              </span>
              <a
                href={contactInfo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-sans transition-opacity hover:opacity-100 pl-0.5"
                style={{ color: 'var(--accent)', opacity: 0.75 }}
              >
                GitHub
              </a>
              <a
                href={contactInfo.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-sans transition-opacity hover:opacity-100 pl-0.5"
                style={{ color: 'var(--accent)', opacity: 0.75 }}
              >
                LinkedIn
              </a>
            </div>
          </div>

          {/* ── Right content ── */}
          <div className="flex-1 flex flex-col gap-5 p-6">
            {/* Name */}
            <h3
              className="text-3xl md:text-4xl font-playfair font-bold leading-tight"
              style={{ color: 'var(--accent)' }}
            >
              {/* ── TODO: replace ── Your name */}
              Lorraine Quezada
            </h3>

            {/* Bio */}
            <p
              className="text-base leading-relaxed"
              style={{ color: 'var(--text-primary)' }}
            >
              {BIO}
            </p>

            {/* Education badge */}
            <div
              className="flex items-center gap-4 p-4 rounded-xl mt-1"
              style={{
                backgroundColor: 'var(--card-bg)',
                border: '1px solid var(--border)',
              }}
            >
              {/* ── TODO: replace ── Drop your school logo at public/citu-logo.png */}
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 font-playfair font-bold text-sm"
                style={{
                  backgroundColor: logoError ? 'var(--accent)' : 'transparent',
                  color: '#fff',
                }}
              >
                {logoError ? (
                  'CIT'
                ) : (
                  <img
                    src="/cit_logo.png"
                    alt="CIT-U"
                    className="w-12 h-12 object-contain rounded-full"
                    onError={() => setLogoError(true)}
                  />
                )}
              </div>

              {/* Degree + school — flex-1 so the date is pushed right */}
              <div className="flex-1">
                <p
                  className="text-sm font-semibold leading-snug"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {/* ── TODO: replace ── Your degree */}
                  Bachelor of Science in Computer Science
                </p>
                <p
                  className="text-xs mt-0.5"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {/* ── TODO: replace ── Your school */}
                  Cebu Institute of Technology - University
                </p>
              </div>

              {/* Date — right-aligned */}
              <p
                className="text-xs italic flex-shrink-0"
                style={{ color: 'var(--text-secondary)' }}
              >
                {/* ── TODO: replace ── Your enrollment period */}
                2023 - present
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
