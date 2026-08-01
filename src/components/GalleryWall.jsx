import { useState } from 'react'
import content from '../data/content.json'
import GalleryShell from './GalleryShell'
import PhotoFrame from './PhotoFrame'
import FrameModal from './FrameModal'
import HiddenHeart from './HiddenHeart'

export default function GalleryWall() {
  const [openPhoto, setOpenPhoto] = useState(null)

  return (
    <GalleryShell
      id="learning"
      numeral="II"
      name="Learning Each Other"
      title="Learning Each Other"
      subtitle="A wall of small discoveries — the first weeks of finding out who you are."
      tone="beige"
    >
      <div className="relative grid grid-cols-2 gap-5 sm:gap-8 md:grid-cols-3">
        {content.wallPhotos.map((photo, i) => (
          <PhotoFrame key={photo.id} photo={photo} index={i} onOpen={setOpenPhoto} />
        ))}
        <HiddenHeart id="heart-wall" className="right-2 top-0" />
      </div>
      <FrameModal photo={openPhoto} onClose={() => setOpenPhoto(null)} />
    </GalleryShell>
  )
}
