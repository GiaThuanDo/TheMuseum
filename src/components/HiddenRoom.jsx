import { motion, AnimatePresence } from 'framer-motion'
import { useHiddenHearts } from '../hooks/useHiddenHearts'
import content from '../data/content.json'

export default function HiddenRoom() {
  const { justCompleted, dismissCompletion, unlocked, closeRoom, openRoom } = useHiddenHearts()
  const { heartsUnlockTitle, heartsUnlockMessage } = content.easterEggs

  return (
    <>
      {/* toast announcing the unlock, appears once all 5 hearts are found */}
      <AnimatePresence>
        {justCompleted && !unlocked && (
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            onClick={() => {
              dismissCompletion()
              openRoom()
            }}
            className="cursor-interactive fixed bottom-6 left-1/2 z-[70] -translate-x-1/2 rounded-full border border-[var(--color-gold)]/50 bg-[var(--color-ink)] px-6 py-3 font-display text-sm tracking-wide text-[var(--color-cream)] shadow-lg"
          >
            ✦ You found all five hearts. Tap to open the hidden room.
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {unlocked && (
          <motion.div
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[var(--color-ink)]/90 px-6 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeRoom}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="grain max-w-lg rounded-sm border border-[var(--color-gold)]/40 bg-[var(--color-cream)] p-10 text-center shadow-2xl sm:p-14"
            >
              <p className="plaque-text mb-4 font-display text-xs tracking-[0.3em]">SECRET GALLERY</p>
              <h3 className="mb-6 font-display text-3xl text-[var(--color-brown)] sm:text-4xl">
                {heartsUnlockTitle}
              </h3>
              <p className="whitespace-pre-line font-body text-base leading-relaxed text-[var(--color-brown-soft)]">
                {heartsUnlockMessage}
              </p>
              <button
                onClick={closeRoom}
                className="cursor-interactive mt-8 rounded-full border border-[var(--color-gold)] px-6 py-2 font-display text-sm tracking-wide text-[var(--color-gold-deep)] transition-colors hover:bg-[var(--color-gold)] hover:text-[var(--color-warmwhite)]"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
