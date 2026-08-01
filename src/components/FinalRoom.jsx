import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import content from '../data/content.json'
import AmbientBackground from './AmbientBackground'

export default function FinalRoom() {
  const { image, closingLine, mainMessage, volumeLabel } = content.finalRoom
  const [secretShown, setSecretShown] = useState(false)

  return (
    <section
      id="final"
      className="relative overflow-hidden bg-[var(--color-ink)] px-6 py-32 text-center text-[var(--color-cream)] sm:px-10 md:py-44"
    >
      <AmbientBackground variant="dark" />
      <div className="relative mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mb-12 max-w-md"
        >
          <div
            onDoubleClick={() => setSecretShown(true)}
            className="cursor-interactive relative rounded-sm border border-[var(--color-gold)]/35 bg-black/20 p-3"
          >
            <img
              src={import.meta.env.BASE_URL + image}
              alt="Our story"
              loading="lazy"
              className="aspect-[4/3] w-full rounded-[2px] object-cover opacity-90"
            />
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 0.85, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
          className="mx-auto max-w-md font-display text-xl italic leading-relaxed text-[var(--color-gold-light)] sm:text-2xl"
        >
          "{closingLine}"
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.4 }}
          className="mt-12 font-display text-3xl font-medium leading-snug sm:text-5xl"
        >
          {mainMessage}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.7 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.7 }}
          className="mt-10 font-display text-sm tracking-[0.25em] text-[var(--color-gold-light)]"
        >
          {volumeLabel}
        </motion.p>
      </div>

      <AnimatePresence>
        {secretShown && (
          <motion.div
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/85 px-6 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSecretShown(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              className="max-w-md rounded-sm border border-[var(--color-gold)]/40 bg-[var(--color-cream)] p-8 text-center"
              onClick={(e) => e.stopPropagation()}
            >
              <p className="font-hand text-2xl leading-relaxed text-[var(--color-brown)]">
                {content.easterEggs.doubleClickMessage}
              </p>
              <button
                onClick={() => setSecretShown(false)}
                className="cursor-interactive mt-6 rounded-full border border-[var(--color-gold)] px-5 py-2 font-display text-sm text-[var(--color-gold-deep)] transition-colors hover:bg-[var(--color-gold)] hover:text-[var(--color-warmwhite)]"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
