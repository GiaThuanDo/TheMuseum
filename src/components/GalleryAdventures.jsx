import { motion } from 'framer-motion'
import content from '../data/content.json'
import GalleryShell from './GalleryShell'
import HiddenHeart from './HiddenHeart'

const rotations = [-4, 3, -2, 5]

export default function GalleryAdventures() {
  return (
    <GalleryShell
      id="adventures"
      numeral="III"
      name="Our Adventures"
      title="Our Adventures"
      subtitle="A scrapbook of tickets, maps, and places we made ours."
    >
      <div className="relative grid gap-x-8 gap-y-16 sm:grid-cols-2">
        {content.adventures.map((trip, i) => (
          <motion.div
            key={trip.id}
            initial={{ opacity: 0, y: 30, rotate: 0 }}
            whileInView={{ opacity: 1, y: 0, rotate: rotations[i % rotations.length] }}
            whileHover={{ rotate: 0, scale: 1.03, zIndex: 10 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: i * 0.1 }}
            className="cursor-interactive relative mx-auto w-full max-w-sm bg-[var(--color-warmwhite)] p-4 pb-14 shadow-[0_20px_45px_-20px_rgba(46,33,21,0.45)]"
          >
            {/* tape */}
            <span className="absolute -top-3 left-8 h-6 w-16 -rotate-6 bg-[var(--color-gold-light)]/40" />
            <img
              src={import.meta.env.BASE_URL + trip.image}
              alt={trip.place}
              loading="lazy"
              className="aspect-square w-full object-cover"
            />
            <div className="absolute inset-x-4 bottom-4">
              <p className="plaque-text font-display text-[10px] tracking-[0.25em]">
                {trip.ticketLabel}
              </p>
              <p className="mt-1 font-hand text-2xl leading-none text-[var(--color-brown)]">
                {trip.place}
              </p>
              <p className="font-body text-xs text-[var(--color-brown-soft)]">{trip.date}</p>
            </div>
          </motion.div>
        ))}
        <HiddenHeart id="heart-adventures" className="left-1 top-1/2" />
      </div>

      <div className="mx-auto mt-16 grid max-w-3xl gap-6 sm:grid-cols-2">
        {content.adventures.map((trip) => (
          <p
            key={`${trip.id}-note`}
            className="text-center font-body text-sm font-light italic text-[var(--color-brown-soft)]"
          >
            "{trip.note}"
          </p>
        ))}
      </div>
    </GalleryShell>
  )
}
