import { motion, AnimatePresence } from 'framer-motion'

export default function LetterModal({ letter, onClose }) {
  return (
    <AnimatePresence>
      {letter && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[var(--color-ink)]/90 px-6 py-10 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.85, rotateX: -12 }}
            animate={{ opacity: 1, scale: 1, rotateX: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="grain max-h-full w-full max-w-xl overflow-y-auto rounded-sm border border-[var(--color-gold)]/40 bg-[var(--color-warmwhite)] px-8 py-10 shadow-2xl sm:px-14 sm:py-14"
            style={{ perspective: 1000 }}
          >
            <p className="plaque-text mb-1 text-center font-display text-xs tracking-[0.3em]">
              {letter.date}
            </p>
            <h3 className="mb-6 text-center font-display text-2xl text-[var(--color-brown)] sm:text-3xl">
              {letter.title}
            </h3>
            <p className="whitespace-pre-line font-hand text-2xl leading-relaxed text-[var(--color-brown)] sm:text-[26px]">
              {letter.body}
            </p>
            <div className="mt-8 text-center">
              <button
                onClick={onClose}
                className="cursor-interactive rounded-full border border-[var(--color-gold)] px-6 py-2 font-display text-sm tracking-wide text-[var(--color-gold-deep)] transition-colors hover:bg-[var(--color-gold)] hover:text-[var(--color-warmwhite)]"
              >
                Fold letter closed
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
