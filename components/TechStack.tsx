'use client'
// ── THEME: edit color tokens in globals.css ──
// TechStack.tsx — Skills section: 3-column badge grid + inline cert cards + others pills.
// Safe to edit: LANGUAGES, WEB_AND_DB, TOOLS, OTHERS arrays below.

import { motion } from 'framer-motion'
import { staggerContainer, fadeInUp } from '@/lib/variants'
import { certifications } from '@/lib/data'

interface SkillBadge {
  slug: string
  label: string
  variant?: string
}

// ── TODO: replace ── Edit badge arrays to match your skills
const LANGUAGES: SkillBadge[] = [
  { slug: 'c',          label: 'C'          },
  { slug: 'cplusplus',  label: 'C++'        },
  { slug: 'csharp',     label: 'C#'         },
  { slug: 'python',     label: 'Python'     },
  { slug: 'java',       label: 'Java'       },
  { slug: 'javascript', label: 'JavaScript' },
  { slug: 'php',        label: 'PHP'        },
]

const WEB_AND_DB: SkillBadge[] = [
  { slug: 'html5',      label: 'HTML5'      },
  { slug: 'css3',       label: 'CSS3'       },
  { slug: 'mysql',      label: 'MySQL'      },
  { slug: 'sqlite',     label: 'SQLite'     },
  { slug: 'postman',    label: 'Postman',  variant: 'plain' },
]

const TOOLS: SkillBadge[] = [
  { slug: 'git',        label: 'Git'        },
  { slug: 'github',     label: 'GitHub'     },
  { slug: 'docker',     label: 'Docker'     },
  { slug: 'vercel',     label: 'Vercel',   variant: 'original' },
  { slug: 'vscode',     label: 'VS Code'    },
  { slug: 'linux',      label: 'Linux'      },
  { slug: 'xampp',      label: 'XAMPP',    variant: 'plain' },
]

// ── TODO: replace ── Text-only items (no devicon available)
const OTHERS = [
  'REST APIs',
  'Google Workspace',
  'Microsoft 365',
  'Notion',
  'Slack',
]

// ── Badge pill component
function Badge({ slug, label, variant = 'original' }: SkillBadge) {
  const src      = `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${slug}/${slug}-${variant}.svg`
  const fallback = `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${slug}/${slug}-plain.svg`

  return (
    <motion.div
      whileHover={{ y: -2, scale: 1.04 }}
      transition={{ duration: 0.15 }}
      className="inline-flex items-center gap-2 px-3 py-2 rounded-full border text-sm font-sans cursor-default"
      style={{
        backgroundColor: 'var(--card-bg)',
        borderColor: 'var(--border)',
        color: 'var(--text-primary)',
      }}
    >
      <img
        src={src}
        alt={label}
        width={18}
        height={18}
        className="w-[18px] h-[18px] object-contain flex-shrink-0"
        onError={(e) => {
          if (e.currentTarget.src !== fallback) e.currentTarget.src = fallback
        }}
      />
      {label}
    </motion.div>
  )
}

// ── Column of badges
function BadgeColumn({
  title,
  items,
}: {
  title: string
  items: SkillBadge[]
}) {
  return (
    <div className="flex flex-col gap-3">
      <p
        className="text-[10px] uppercase tracking-widest font-semibold"
        style={{ color: 'var(--text-secondary)' }}
      >
        {title}
      </p>
      <div className="flex flex-wrap gap-2">
        {items.map((item) => (
          <Badge key={`${item.slug}-${item.label}`} {...item} />
        ))}
      </div>
    </div>
  )
}

export default function TechStack() {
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
        className="max-w-5xl mx-auto flex flex-col gap-10"
      >
        {/* Section heading — large, left-aligned */}
        <motion.h2
          variants={fadeInUp}
          className="text-4xl font-playfair font-bold"
          style={{ color: 'var(--text-primary)' }}
        >
          Skills
        </motion.h2>

        {/* ── 3-column badge grid ── */}
        <motion.div
          variants={fadeInUp}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          <BadgeColumn title="Languages"    items={LANGUAGES}   />
          <BadgeColumn title="Web & Databases" items={WEB_AND_DB} />
          <BadgeColumn title="Tools"        items={TOOLS}       />
        </motion.div>

        {/* ── Certifications ── */}
        <motion.div variants={fadeInUp} className="flex flex-col gap-3">
          <p
            className="text-[10px] uppercase tracking-widest font-semibold"
            style={{ color: 'var(--text-secondary)' }}
          >
            Certifications
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {certifications.map((cert) =>
              cert.url ? (
                <motion.a
                  key={cert.name}
                  href={cert.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -2 }}
                  transition={{ duration: 0.15 }}
                  className="flex items-center justify-between px-5 py-4 rounded-2xl border group"
                  style={{
                    backgroundColor: 'var(--card-bg)',
                    borderColor: 'var(--border)',
                  }}
                >
                  <span
                    className="text-sm font-semibold leading-snug"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {cert.name}
                  </span>
                  <span
                    className="text-base flex-shrink-0 ml-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    style={{ color: 'var(--accent)' }}
                  >
                    ↗
                  </span>
                </motion.a>
              ) : (
                <div
                  key={cert.name}
                  className="flex items-center px-5 py-4 rounded-2xl border"
                  style={{
                    backgroundColor: 'var(--card-bg)',
                    borderColor: 'var(--border)',
                  }}
                >
                  <span
                    className="text-sm font-semibold leading-snug"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {cert.name}
                  </span>
                </div>
              )
            )}
          </div>
        </motion.div>

        {/* ── Others ── */}
        <motion.div variants={fadeInUp} className="flex flex-col items-center gap-3">
          <p
            className="text-[10px] uppercase tracking-widest font-semibold"
            style={{ color: 'var(--text-secondary)' }}
          >
            Others
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {OTHERS.map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border text-sm font-sans"
                style={{
                  backgroundColor: 'var(--card-bg)',
                  borderColor: 'var(--border)',
                  color: 'var(--text-primary)',
                }}
              >
                <span style={{ color: 'var(--accent)' }}>*</span>
                {item}
              </span>
            ))}
          </div>
        </motion.div>

      </motion.div>
    </section>
  )
}
