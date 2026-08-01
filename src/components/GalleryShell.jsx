import { motion } from 'framer-motion'
import AmbientBackground from './AmbientBackground'

const fadeUp = {
  hidden: { opacity: 0, y: 36 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
}

/**
 * Shared "room" wrapper for every gallery: consistent spacing, a brass
 * plaque eyebrow + title, and an ambient backdrop.
 */
export default function GalleryShell({
  id,
  numeral,
  name,
  title,
  subtitle,
  tone = 'cream', // 'cream' | 'beige' | 'ink'
  children,
  className = '',
}) {
  const toneBg =
    tone === 'ink'
      ? 'bg-[var(--color-ink)] text-[var(--color-cream)]'
      : tone === 'beige'
      ? 'bg-[var(--color-cream-2)] text-[var(--color-brown)]'
      : 'bg-[var(--color-cream)] text-[var(--color-brown)]'

  return (
    <section
      id={id}
      className={`relative overflow-hidden px-6 py-28 sm:px-10 md:py-36 ${toneBg} ${className}`}
    >
      <AmbientBackground variant={tone === 'ink' ? 'dark' : 'light'} />
      <div className="relative mx-auto max-w-6xl">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          variants={fadeUp}
          className="mb-14 text-center md:mb-20"
        >
          <div className="mb-4 inline-flex items-center gap-3 rounded-full border border-[var(--color-gold)]/35 bg-black/[0.02] px-4 py-1.5">
            <span className="plaque-text font-display text-xs tracking-[0.28em]">
              GALLERY {numeral}
            </span>
            <span className="h-1 w-1 rounded-full bg-[var(--color-gold)]/60" />
            <span className="plaque-text text-xs tracking-[0.2em] opacity-80">{name}</span>
          </div>
          <h2 className="font-display text-4xl font-medium leading-tight sm:text-5xl md:text-6xl">
            {title}
          </h2>
          {subtitle && (
            <p className="mx-auto mt-5 max-w-xl text-balance font-body text-base font-light opacity-75 sm:text-lg">
              {subtitle}
            </p>
          )}
        </motion.div>
        {children}
      </div>
    </section>
  )
}
