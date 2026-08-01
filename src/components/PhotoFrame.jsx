import { motion } from 'framer-motion'

export default function PhotoFrame({ photo, index, onOpen }) {
  return (
    <motion.button
      layoutId={`frame-${photo.id}`}
      onClick={() => onOpen(photo)}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, delay: index * 0.08 }}
      whileHover={{ y: -6 }}
      className="cursor-interactive group relative block w-full text-left"
    >
      <div className="relative overflow-hidden rounded-sm border border-[var(--color-gold)]/25 bg-[var(--color-warmwhite)] p-2.5 shadow-[0_18px_40px_-20px_rgba(46,33,21,0.4)] transition-shadow duration-500 group-hover:shadow-[0_26px_55px_-18px_rgba(46,33,21,0.5)]">
        <div className="relative overflow-hidden">
          <motion.img
            src={import.meta.env.BASE_URL + photo.image}
            alt={photo.title}
            loading="lazy"
            className="aspect-[4/5] w-full object-cover"
            whileHover={{ scale: 1.06 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        </div>
      </div>
      <p className="mt-3 text-center font-display text-sm italic text-[var(--color-brown-soft)] opacity-0 transition-opacity duration-400 group-hover:opacity-100">
        {photo.title}
      </p>
    </motion.button>
  )
}
