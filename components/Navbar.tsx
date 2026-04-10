'use client'
// ── THEME: edit color tokens in globals.css ──
// Navbar.tsx — Fixed, centered pill navbar with lq monogram, theme toggle, and mobile drawer.
// Safe to edit: LEFT_LINKS and RIGHT_LINKS arrays to change nav items.

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sun, Moon, Menu, X } from 'lucide-react'
import { useTheme } from 'next-themes'

// ── TODO: replace ── Edit nav links (href must match section id with # prefix)
const LEFT_LINKS  = [
  { label: 'About',    href: '#about'    },
  { label: 'Projects', href: '#projects' },
]
const RIGHT_LINKS = [
  { label: 'Experience', href: '#experience' },
  { label: 'Contact',    href: '#contact'    },
]
const ALL_LINKS = [...LEFT_LINKS, ...RIGHT_LINKS]

const OBSERVED_SECTIONS = ['hero', 'about', 'tech-stack', 'projects', 'experience', 'achievements', 'certifications', 'contact']

export default function Navbar() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted]       = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [active, setActive]         = useState('')

  // Wait for client mount before rendering theme-dependent UI
  useEffect(() => setMounted(true), [])

  // Track which section is in view
  useEffect(() => {
    const observers = OBSERVED_SECTIONS.map((id) => {
      const el = document.getElementById(id)
      if (!el) return null
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActive(id) },
        { threshold: 0.35 },
      )
      obs.observe(el)
      return obs
    })
    return () => observers.forEach((o) => o?.disconnect())
  }, [])

  const isActive = (href: string) => active === href.replace('#', '')

  const linkStyle = (href: string): React.CSSProperties => ({
    color: isActive(href) ? 'var(--accent)' : 'var(--text-secondary)',
    fontWeight: isActive(href) ? 600 : 400,
    transition: 'color 0.2s',
  })

  return (
    <>
      {/* ── Desktop pill navbar ── */}
      <motion.nav
        initial={{ opacity: 0, y: -20, x: '-50%' }}
        animate={{ opacity: 1, y: 0,  x: '-50%' }}
        transition={{ duration: 0.5, delay: 0.15 }}
        className="fixed top-5 left-1/2 z-50 hidden md:flex items-center gap-5 px-6 py-3 rounded-full backdrop-blur-md"
        style={{
          backgroundColor: 'var(--surface)',
          border: '1px solid var(--border)',
          boxShadow: '0 2px 20px rgba(0,0,0,0.08)',
        }}
      >
        {LEFT_LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="text-sm font-sans hover:opacity-100 transition-opacity"
            style={linkStyle(link.href)}
          >
            {link.label}
          </a>
        ))}

        {/* lq monogram */}
        <a
          href="#hero"
          className="mx-1 w-9 h-9 rounded-full flex items-center justify-center text-sm font-playfair font-bold text-white select-none"
          style={{ backgroundColor: 'var(--accent)' }}
          aria-label="Back to top"
        >
          lq
        </a>

        {RIGHT_LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="text-sm font-sans hover:opacity-100 transition-opacity"
            style={linkStyle(link.href)}
          >
            {link.label}
          </a>
        ))}
      </motion.nav>

      {/* ── Theme toggle — fixed upper-right, outside the navbar ── */}
      {mounted && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          whileHover={{ scale: 1.12 }}
          whileTap={{ scale: 0.88 }}
          className="fixed top-5 right-5 z-50 w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-md"
          style={{
            backgroundColor: 'var(--surface)',
            border: '1px solid var(--border)',
            boxShadow: '0 2px 20px rgba(0,0,0,0.08)',
            color: 'var(--text-primary)',
          }}
          aria-label="Toggle light/dark mode"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={theme}
              initial={{ rotate: -80, opacity: 0, scale: 0.7 }}
              animate={{ rotate: 0,   opacity: 1, scale: 1   }}
              exit={{    rotate:  80, opacity: 0, scale: 0.7 }}
              transition={{ duration: 0.22 }}
              className="flex items-center justify-center"
            >
              {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
            </motion.span>
          </AnimatePresence>
        </motion.button>
      )}

      {/* ── Mobile top bar ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="fixed top-4 left-4 right-4 z-50 md:hidden flex items-center justify-between px-5 py-3 rounded-full backdrop-blur-md"
        style={{
          backgroundColor: 'var(--surface)',
          border: '1px solid var(--border)',
          boxShadow: '0 2px 16px rgba(0,0,0,0.07)',
        }}
      >
        <a href="#hero" className="text-sm font-playfair font-bold" style={{ color: 'var(--accent)' }}>
          lq
        </a>
        <button
          onClick={() => setMobileOpen((v) => !v)}
          style={{ color: 'var(--text-primary)' }}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </motion.div>

      {/* ── Mobile drawer ── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0,  scale: 1     }}
            exit={{    opacity: 0, y: -8, scale: 0.97  }}
            transition={{ duration: 0.2 }}
            className="fixed top-[4.5rem] left-4 right-4 z-40 md:hidden rounded-2xl p-3 flex flex-col gap-1"
            style={{
              backgroundColor: 'var(--surface)',
              border: '1px solid var(--border)',
              boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
            }}
          >
            {ALL_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-2.5 px-4 rounded-xl text-sm font-sans transition-colors"
                style={{
                  color: isActive(link.href) ? 'var(--accent)' : 'var(--text-primary)',
                  fontWeight: isActive(link.href) ? 600 : 400,
                  backgroundColor: isActive(link.href) ? 'var(--border)' : 'transparent',
                }}
              >
                {link.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
