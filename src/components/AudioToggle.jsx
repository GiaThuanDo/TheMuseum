import { motion } from 'framer-motion'

export default function AudioToggle({ muted, onToggle }) {
  return (
    <motion.button
      onClick={onToggle}
      aria-label={muted ? 'Unmute music' : 'Mute music'}
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.2, duration: 0.8 }}
      className="cursor-interactive fixed right-5 top-5 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-gold)]/40 bg-[var(--color-warmwhite)]/80 text-[var(--color-brown)] shadow-sm backdrop-blur-sm transition-colors hover:bg-[var(--color-warmwhite)] sm:right-8 sm:top-8"
    >
      {muted ? (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M11 5 6 9H3v6h3l5 4V5Z" />
          <line x1="16" y1="9" x2="22" y2="15" />
          <line x1="22" y1="9" x2="16" y2="15" />
        </svg>
      ) : (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M11 5 6 9H3v6h3l5 4V5Z" />
          <path d="M15.5 8.5a5 5 0 0 1 0 7" />
          <path d="M18 6a8.5 8.5 0 0 1 0 12" />
        </svg>
      )}
    </motion.button>
  )
}
