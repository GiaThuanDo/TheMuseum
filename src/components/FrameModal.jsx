import { motion, AnimatePresence } from 'framer-motion'

export default function FrameModal({ photo, onClose }) {
  return (
    <AnimatePresence>
      {photo && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[var(--color-ink)]/90 px-6 py-10 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            layoutId={`frame-${photo.id}`}
            onClick={(e) => e.stopPropagation()}
            className="max-h-full w-full max-w-2xl overflow-y-auto rounded-sm border border-[var(--color-gold)]/40 bg-[var(--color-warmwhite)] p-4 shadow-2xl sm:p-6"
          >
            <img
              src={import.meta.env.BASE_URL + photo.image}
              alt={photo.title}
              className="w-full rounded-[2px] object-cover"
            />
            <div className="px-2 py-6 text-center sm:px-6">
              <h3 className="font-display text-2xl text-[var(--color-brown)] sm:text-3xl">{photo.title}</h3>
              <p className="mx-auto mt-4 max-w-md font-body text-base font-light leading-relaxed text-[var(--color-brown-soft)]">
                {photo.memory}
              </p>
              <button
                onClick={onClose}
                className="cursor-interactive mt-6 rounded-full border border-[var(--color-gold)] px-6 py-2 font-display text-sm tracking-wide text-[var(--color-gold-deep)] transition-colors hover:bg-[var(--color-gold)] hover:text-[var(--color-warmwhite)]"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
