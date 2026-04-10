// lib/variants.ts — shared Framer Motion animation variants.
// Import from this file in components instead of defining animations inline.

import type { Variants } from 'framer-motion'

/** Base reveal: fades up from 30px below. Used on most section elements. */
export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
}

/** Parent wrapper for staggered children reveal. Pair with fadeInUp on children. */
export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05,
    },
  },
}

/** Card hover: subtle lift with crimson shadow. Used on project and achievement cards. */
export const cardHover: Variants = {
  rest: {
    scale: 1,
    boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
    transition: { duration: 0.2 },
  },
  hover: {
    scale: 1.02,
    boxShadow: '0 8px 24px rgba(155,0,0,0.15)',
    transition: { duration: 0.2, ease: 'easeOut' },
  },
}

/** Splash exit: scales up slightly while fading out. */
export const splashExit: Variants = {
  visible: { opacity: 1, scale: 1 },
  exit: {
    opacity: 0,
    scale: 1.04,
    transition: { duration: 0.55, ease: 'easeInOut' },
  },
}

/** Splash icon entry: flies in from below with a spring bounce. */
export const splashIconEntry: Variants = {
  hidden: { opacity: 0, y: 28, scale: 0.75 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      delay: i * 0.07,
      duration: 0.45,
      ease: [0.34, 1.56, 0.64, 1], // spring-like
    },
  }),
}

/** Subtle y-axis float loop. Use on decorative icons or hero imagery. */
export const iconFloat: Variants = {
  initial: { y: 0 },
  animate: {
    y: [-6, 0, -6],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
}
