import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import content from '../data/content.json'

/**
 * A small hand-drawn flower. Clicking it reveals a secret note.
 * Nothing in the UI announces that it is interactive.
 */
export default function SecretFlower() {
  const [open, setOpen] = useState(false)

  return (
    <div className="relative inline-block">
      <button
        aria-label="A small flower"
        onClick={() => setOpen((o) => !o)}
        className="cursor-interactive -ml-2 rounded-full p-2 opacity-70 transition-transform duration-300 hover:scale-110 hover:opacity-100"
      >
        <svg width="30" height="30" viewBox="0 0 40 40" fill="none">
          <g stroke="var(--color-gold-deep)" strokeWidth="1.2">
            {[0, 60, 120, 180, 240, 300].map((deg) => (
              <ellipse
                key={deg}
                cx="20"
                cy="12"
                rx="4.5"
                ry="7"
                transform={`rotate(${deg} 20 20)`}
                fill="var(--color-gold-light)"
                fillOpacity="0.5"
              />
            ))}
            <circle cx="20" cy="20" r="3" fill="var(--color-gold)" />
          </g>
        </svg>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.4 }}
            className="absolute left-0 top-full z-20 mt-3 w-72 rounded-sm border border-[var(--color-gold)]/40 bg-[var(--color-warmwhite)] p-5 shadow-xl"
          >
            <p className="font-hand text-xl leading-snug text-[var(--color-brown)]">
              {content.easterEggs.flowerNote}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
