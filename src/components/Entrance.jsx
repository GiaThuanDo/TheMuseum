import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import content from '../data/content.json'
import AmbientBackground from './AmbientBackground'

export default function Entrance({ onEnter }) {
  const [opening, setOpening] = useState(false)
  const { recipientName, occasion, admissionLabel, openingCurator } = content.meta

  const handleEnter = () => {
    setOpening(true)
    setTimeout(onEnter, 1900)
  }

  return (
    <div className="fixed inset-0 z-40 overflow-hidden bg-[var(--color-ink)]">
      <AmbientBackground variant="dark" />

      {/* content, fades as doors begin to part */}
      <AnimatePresence>
        {!opening && (
          <motion.div
            exit={{ opacity: 0, transition: { duration: 0.6 } }}
            className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center"
          >
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 0.7, y: 0 }}
              transition={{ delay: 0.3, duration: 1 }}
              className="plaque-text mb-6 font-display text-xs tracking-[0.4em] sm:text-sm"
            >
              {occasion.toUpperCase()}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-5xl font-medium text-[var(--color-cream)] sm:text-7xl md:text-8xl"
            >
              The Museum of Us
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.8 }}
              transition={{ delay: 1, duration: 1 }}
              className="mt-8 font-display text-lg italic text-[var(--color-gold-light)] sm:text-xl"
            >
              Today's Exhibition
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.95 }}
              transition={{ delay: 1.2, duration: 1 }}
              className="mt-3 font-body text-base font-light text-[var(--color-cream)] sm:text-lg"
            >
              For: <span className="font-medium">{recipientName}</span>
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              transition={{ delay: 1.35, duration: 1 }}
              className="mt-1 font-body text-sm font-light text-[var(--color-cream)]"
            >
              {admissionLabel} ❤️
            </motion.p>

            <motion.button
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.7, duration: 0.9 }}
              onClick={handleEnter}
              className="cursor-interactive group mt-14 inline-flex items-center gap-3 rounded-full border border-[var(--color-gold)] px-8 py-3.5 font-display text-sm tracking-[0.2em] text-[var(--color-gold-light)] transition-colors duration-500 hover:bg-[var(--color-gold)] hover:text-[var(--color-ink)]"
            >
              ENTER MUSEUM
              <span className="transition-transform duration-500 group-hover:translate-x-1">→</span>
            </motion.button>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              transition={{ delay: 2.1, duration: 1 }}
              className="mt-10 font-body text-xs italic text-[var(--color-cream)]"
            >
              {openingCurator}
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* the two doors */}
      <motion.div
        className="absolute inset-y-0 left-0 z-20 w-1/2 border-r border-[var(--color-gold)]/20 bg-gradient-to-br from-[#241a10] via-[#1c140d] to-[#120d08]"
        animate={opening ? { x: '-100%' } : { x: 0 }}
        transition={{ duration: 1.7, ease: [0.76, 0, 0.24, 1] }}
      >
        <div className="absolute inset-6 border border-[var(--color-gold)]/25" />
        <div className="absolute right-8 top-1/2 h-16 w-[2px] -translate-y-1/2 bg-[var(--color-gold)]/40" />
      </motion.div>
      <motion.div
        className="absolute inset-y-0 right-0 z-20 w-1/2 border-l border-[var(--color-gold)]/20 bg-gradient-to-bl from-[#241a10] via-[#1c140d] to-[#120d08]"
        animate={opening ? { x: '100%' } : { x: 0 }}
        transition={{ duration: 1.7, ease: [0.76, 0, 0.24, 1] }}
      >
        <div className="absolute inset-6 border border-[var(--color-gold)]/25" />
        <div className="absolute left-8 top-1/2 h-16 w-[2px] -translate-y-1/2 bg-[var(--color-gold)]/40" />
      </motion.div>
    </div>
  )
}
