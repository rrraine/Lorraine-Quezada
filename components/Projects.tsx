'use client'
// ── THEME: edit color tokens in globals.css ──
// Projects.tsx — Auto-fit card grid with hover crimson top bar, tag badges, and tech chips.
// Safe to edit: project data lives entirely in lib/data.ts. Tag colors are defined below.

import { motion } from 'framer-motion'
import { staggerContainer, fadeInUp } from '@/lib/variants'
import { projects } from '@/lib/data'

// ── TODO: replace ── Map tag names to badge background colors
const TAG_COLORS: Record<string, string> = {
  'AI / ML':    '#9B0000',
  'Mobile':     '#2563EB',
  'Web':        '#059669',
  'Game Dev':   '#7C3AED',
  'Hackathon':  '#D97706',
}

export default function Projects() {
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
        className="max-w-5xl mx-auto"
      >
        {/* Section heading */}
        <motion.div variants={fadeInUp} className="text-center mb-14">
          <p
            className="text-xs uppercase tracking-widest font-semibold mb-2"
            style={{ color: 'var(--accent)' }}
          >
            Work
          </p>
          <h2
            className="text-3xl font-playfair font-bold"
            style={{ color: 'var(--text-primary)' }}
          >
            Projects
          </h2>
        </motion.div>

        {/* Card grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {projects.map((project) => (
            <motion.div
              key={project.title}
              variants={fadeInUp}
              whileHover="hover"
              initial="rest"
              animate="rest"
              className="group relative rounded-2xl border overflow-hidden flex flex-col"
              style={{
                backgroundColor: 'var(--card-bg)',
                borderColor: 'var(--border)',
              }}
            >
              {/* Top crimson bar — scales in on hover */}
              <motion.div
                className="h-[3px] w-full origin-left"
                style={{ backgroundColor: 'var(--accent)' }}
                variants={{
                  rest:  { scaleX: 0, transition: { duration: 0.25 } },
                  hover: { scaleX: 1, transition: { duration: 0.3, ease: 'easeOut' } },
                }}
              />

              <div className="p-6 flex flex-col gap-3 flex-1">
                {/* Tag badge */}
                <span
                  className="self-start text-[11px] font-semibold px-3 py-1 rounded-full text-white leading-none"
                  style={{
                    backgroundColor: TAG_COLORS[project.tag] ?? 'var(--accent)',
                  }}
                >
                  {project.tag}
                </span>

                {/* Title */}
                <h3
                  className="text-lg font-playfair font-bold leading-snug"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {project.title}
                </h3>

                {/* Description */}
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {project.description}
                </p>

                {/* Bullet points */}
                <ul className="flex flex-col gap-1.5 mt-1">
                  {project.bullets.map((bullet, j) => (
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

                {/* Tech chips — pushed to bottom */}
                <div className="flex flex-wrap gap-1.5 mt-auto pt-4">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="text-[11px] px-2.5 py-1 rounded-full border font-medium"
                      style={{
                        borderColor: 'var(--border)',
                        color: 'var(--text-secondary)',
                        backgroundColor: 'var(--surface)',
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
