import { useState } from 'react'
import content from '../data/content.json'
import GalleryShell from './GalleryShell'
import EnvelopeCard from './EnvelopeCard'
import LetterModal from './LetterModal'

export default function GalleryLetters() {
  const [openLetter, setOpenLetter] = useState(null)

  return (
    <GalleryShell
      id="letters"
      numeral="VI"
      name="Letters Never Sent"
      title="Letters Never Sent"
      subtitle="Words I wrote for you, but never quite found the moment to say out loud."
      tone="beige"
    >
      <div className="grid gap-12 sm:grid-cols-3">
        {content.letters.map((letter, i) => (
          <EnvelopeCard key={letter.id} letter={letter} index={i} onOpen={setOpenLetter} />
        ))}
      </div>
      <LetterModal letter={openLetter} onClose={() => setOpenLetter(null)} />
    </GalleryShell>
  )
}
