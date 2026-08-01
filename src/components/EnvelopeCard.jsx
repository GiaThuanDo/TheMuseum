import { motion } from 'framer-motion'

export default function EnvelopeCard({ letter, index, onOpen }) {
  return (
    <motion.button
      onClick={() => onOpen(letter)}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.7, delay: index * 0.12 }}
      whileHover={{ y: -6 }}
      className="cursor-interactive group relative mx-auto flex w-full max-w-xs flex-col items-center"
    >
      <div className="relative aspect-[3/2] w-full overflow-hidden rounded-sm border border-[var(--color-gold)]/35 bg-[var(--color-beige)] shadow-[0_16px_36px_-18px_rgba(46,33,21,0.4)] transition-shadow duration-500 group-hover:shadow-[0_22px_46px_-16px_rgba(46,33,21,0.5)]">
        {/* envelope flap */}
        <div
          className="absolute inset-x-0 top-0 h-1/2 bg-[var(--color-beige-dark)] transition-transform duration-500 group-hover:-translate-y-1"
          style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-gold)] bg-[var(--color-warmwhite)] font-display text-lg text-[var(--color-gold-deep)]">
            ❤
          </span>
        </div>
      </div>
      <p className="mt-4 font-display text-base italic text-[var(--color-brown)]">{letter.title}</p>
    </motion.button>
  )
}
