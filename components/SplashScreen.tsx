'use client'
// ── THEME: Splash is intentionally always light (#FFF background) regardless of dark mode.
// SplashScreen.tsx — 4-phase cinematic intro (light mode).
// Sequence: logo pop → logo fades + nickname + icons burst simultaneously → letters burst in → exit.
// Safe to edit: FULL_NAME, NICKNAME, timing constants, TECH_ICONS, ICON_RADII.

import { useCallback, useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { Variants } from 'framer-motion'

// ── TODO: replace ── Names shown in the animation
const FULL_NAME = 'Lorraine Quezada'
const NICKNAME  = 'Raine'

// ── TODO: replace ── Timing constants (ms)
const LOGO_HOLD_MS      = 500   // logo is shown alone for this long
const BURST_START_MS    = 1000  // when nickname fades → letters burst in (= intro duration)
const LETTER_STAGGER_MS = 100   // gap between each letter bursting in (× 15 gaps ≈ 2 s total)
const EXIT_DELAY_MS     = 500   // pause after last letter before exit starts
const SAFETY_EXIT_MS    = 9000  // hard-cap in case something stalls

// Derived: when to fire triggerExit
const EXIT_TRIGGER_MS =
  BURST_START_MS + FULL_NAME.length * LETTER_STAGGER_MS + EXIT_DELAY_MS

interface IconDef { slug: string; label: string; variant?: string }

// ── TODO: replace ── Keep count at 12 for even 30° radial spread
const TECH_ICONS: IconDef[] = [
  { slug: 'python',     label: 'Python',     variant: 'original' },
  { slug: 'java',       label: 'Java',       variant: 'original' },
  { slug: 'javascript', label: 'JavaScript', variant: 'original' },
  { slug: 'cplusplus',  label: 'C++',        variant: 'original' },
  { slug: 'csharp',     label: 'C#',         variant: 'original' },
  { slug: 'php',        label: 'PHP',        variant: 'original' },
  { slug: 'mysql',      label: 'MySQL',      variant: 'original' },
  { slug: 'docker',     label: 'Docker',     variant: 'original' },
  { slug: 'git',        label: 'Git',        variant: 'original' },
  { slug: 'github',     label: 'GitHub',     variant: 'original' },
  { slug: 'linux',      label: 'Linux',      variant: 'original' },
  { slug: 'vscode',     label: 'VS Code',    variant: 'original' },
]

// ── TODO: replace ── Radii per icon (px). Larger = further from center.
const ICON_RADII = [310, 400, 270, 460, 340, 250, 445, 370, 295, 420, 320, 440]

// Precomputed burst endpoints — module-level so they never differ between server/client
const ICON_POSITIONS = TECH_ICONS.map((_, i) => {
  const angle = (i * (360 / TECH_ICONS.length)) * (Math.PI / 180)
  return { x: Math.cos(angle) * ICON_RADII[i], y: Math.sin(angle) * ICON_RADII[i] }
})

const ICON_PX     = 56
const ICON_OFFSET = -(ICON_PX / 2)

// ── Letter burst variants ─────────────────────────────────────────────────────
const letterVariants: Variants = {
  hidden: { opacity: 0, scale: 0.2, y: 28 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 320, damping: 18 },
  },
}

const nameContainerVariants: Variants = {
  hidden:  {},
  visible: {
    transition: { staggerChildren: LETTER_STAGGER_MS / 1000 },
  },
}

// ── Types ─────────────────────────────────────────────────────────────────────
type Phase = 'logo' | 'reveal' | 'burst' | 'exiting'

interface SplashScreenProps {
  onComplete: () => void
}

// ── Component ─────────────────────────────────────────────────────────────────
export default function SplashScreen({ onComplete }: SplashScreenProps) {
  const [phase,     setPhase]     = useState<Phase>('logo')
  const [showIcons, setShowIcons] = useState(false)
  const [visible,   setVisible]   = useState(true)

  const exitTriggeredRef = useRef(false)
  const timersRef        = useRef<ReturnType<typeof setTimeout>[]>([])

  const triggerExit = useCallback(() => {
    if (exitTriggeredRef.current) return
    exitTriggeredRef.current = true
    timersRef.current.forEach(clearTimeout)
    timersRef.current = []
    setPhase('exiting')
    setTimeout(() => setVisible(false), 850)
  }, [])

  // ── Master timeline
  useEffect(() => {
    const push = (fn: () => void, ms: number) => {
      const t = setTimeout(fn, ms)
      timersRef.current.push(t)
    }
    // 500 ms — logo fades, nickname + icons appear simultaneously
    push(() => { setPhase('reveal'); setShowIcons(true) }, LOGO_HOLD_MS)
    // 1 000 ms — nickname fades, letter burst begins
    push(() => setPhase('burst'), BURST_START_MS)
    // auto-exit after burst completes + hold
    push(triggerExit, EXIT_TRIGGER_MS)
    // safety net
    push(triggerExit, SAFETY_EXIT_MS)

    return () => timersRef.current.forEach(clearTimeout)
  }, [triggerExit])

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {visible && (
        <motion.div
          key="splash"
          className="fixed inset-0 z-[9999] overflow-hidden flex items-center justify-center"
          style={{ backgroundColor: '#FFFFFF' }}   // always light
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04, transition: { duration: 0.6, ease: 'easeInOut' } }}
        >

          {/* ── Skip button ── */}
          <AnimatePresence>
            {phase !== 'exiting' && (
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.15 } }}
                transition={{ delay: 0.5 }}
                onClick={triggerExit}
                className="absolute top-6 right-6 z-20 px-4 py-2 rounded-full text-sm font-sans"
                style={{ border: '1px solid rgba(0,0,0,0.15)', color: 'rgba(0,0,0,0.4)' }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(0,0,0,0.4)'
                  e.currentTarget.style.color = '#111'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(0,0,0,0.15)'
                  e.currentTarget.style.color = 'rgba(0,0,0,0.4)'
                }}
              >
                Skip
              </motion.button>
            )}
          </AnimatePresence>

          {/* ── Phase 1: Logo pop ── */}
          <AnimatePresence>
            {phase === 'logo' && (
              <motion.div
                key="logo"
                className="absolute inset-0 flex items-center justify-center z-10"
                initial={{ opacity: 0, scale: 0.55 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.82, transition: { duration: 0.35, ease: 'easeIn' } }}
                transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
              >
                {/*
                  ── TODO: replace ── Swap with your actual logo file:
                  <img src="/logo.png" alt="Logo" className="w-32 h-32 object-contain" />
                */}
                <div
                  className="w-32 h-32 rounded-full flex items-center justify-center
                             font-playfair font-bold text-5xl text-white select-none"
                  style={{
                    backgroundColor: 'var(--accent)',
                    boxShadow: '0 0 48px rgba(155,0,0,0.25), 0 0 96px rgba(155,0,0,0.1)',
                  }}
                >
                  lq
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* ── Center text block ── */}
          <div className="relative z-10 flex flex-col items-center" style={{ pointerEvents: 'none' }}>

            {/* "HELLO, I'M" label — appears with reveal, hides on exit */}
            <motion.p
              animate={{
                opacity: phase === 'reveal' || phase === 'burst' ? 1 : 0,
                y:       phase === 'reveal' || phase === 'burst' ? 0 : -10,
              }}
              transition={{ duration: 0.35 }}
              className="text-xs tracking-[0.38em] uppercase font-semibold font-sans mb-5"
              style={{ color: 'var(--accent)' }}
            >
              HELLO, I&apos;M
            </motion.p>

            {/* Name area */}
            <div className="flex items-center justify-center" style={{ minHeight: '5.5rem' }}>
              <AnimatePresence mode="wait">

                {/* Phase 2: Nickname "Raine" */}
                {phase === 'reveal' && (
                  <motion.h1
                    key="nickname"
                    className="font-playfair font-bold text-6xl md:text-7xl lg:text-8xl"
                    style={{ color: '#111111' }}
                    initial={{ opacity: 0, scale: 0.78 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.18 } }}
                    transition={{ duration: 0.45, ease: [0.34, 1.56, 0.64, 1] }}
                  >
                    {NICKNAME}
                  </motion.h1>
                )}

                {/* Phase 3 + exit: Letter burst for full name */}
                {(phase === 'burst' || phase === 'exiting') && (
                  <motion.div
                    key="fullname-wrapper"
                    animate={{
                      opacity: phase === 'exiting' ? 0    : 1,
                      scale:   phase === 'exiting' ? 1.06 : 1,
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    <motion.div
                      variants={nameContainerVariants}
                      initial="hidden"
                      animate="visible"
                      className="flex flex-wrap justify-center items-end"
                    >
                      {FULL_NAME.split('').map((char, i) =>
                        char === ' ' ? (
                          // Space — invisible but holds stagger position
                          <motion.span
                            key={`space-${i}`}
                            variants={letterVariants}
                            className="inline-block"
                            style={{ width: '0.3em' }}
                            aria-hidden
                          />
                        ) : (
                          <motion.span
                            key={`char-${i}`}
                            variants={letterVariants}
                            className="inline-block font-playfair font-bold
                                       text-5xl md:text-6xl lg:text-7xl"
                            style={{ color: '#111111' }}
                          >
                            {char}
                          </motion.span>
                        )
                      )}
                    </motion.div>
                  </motion.div>
                )}

              </AnimatePresence>
            </div>
          </div>

          {/* ── Icon burst — origin at screen center ── */}
          {TECH_ICONS.map((icon, i) => {
            const { x, y } = ICON_POSITIONS[i]
            return (
              <motion.div
                key={icon.slug}
                className="absolute"
                style={{
                  top: '50%', left: '50%',
                  marginLeft: ICON_OFFSET,
                  marginTop:  ICON_OFFSET,
                  pointerEvents: 'none',
                }}
                initial={{ x: 0, y: 0, scale: 0, opacity: 0 }}
                animate={
                  phase === 'exiting'
                    ? { x, y, scale: 0, opacity: 0 }
                    : showIcons
                    ? { x, y, scale: 1, opacity: 1 }
                    : { x: 0, y: 0, scale: 0, opacity: 0 }
                }
                transition={
                  phase === 'exiting'
                    ? { duration: 0.3, ease: 'easeIn' }
                    : { type: 'spring', stiffness: 80, damping: 14, delay: i * 0.06 }
                }
              >
                {/* Float loop on inner element */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ repeat: Infinity, duration: 2.2, delay: i * 0.18, ease: 'easeInOut' }}
                  className="flex flex-col items-center gap-1.5"
                >
                  <img
                    src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${icon.slug}/${icon.slug}-${icon.variant ?? 'original'}.svg`}
                    alt={icon.label}
                    width={ICON_PX}
                    height={ICON_PX}
                    style={{ width: ICON_PX, height: ICON_PX }}
                    className="object-contain"
                    onError={(e) => {
                      const t = e.currentTarget
                      if (!t.src.includes('plain'))
                        t.src = `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${icon.slug}/${icon.slug}-plain.svg`
                    }}
                  />
                  <span
                    className="text-[11px] font-sans leading-none"
                    style={{ color: 'rgba(0,0,0,0.38)' }}
                  >
                    {icon.label}
                  </span>
                </motion.div>
              </motion.div>
            )
          })}

          {/* ── Progress bar ── */}
          <motion.div
            className="absolute bottom-0 left-0 h-[3px] w-full origin-left"
            style={{ backgroundColor: 'var(--accent)' }}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: EXIT_TRIGGER_MS / 1000, ease: 'linear' }}
          />

        </motion.div>
      )}
    </AnimatePresence>
  )
}
