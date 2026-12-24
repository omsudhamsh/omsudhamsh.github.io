'use client'
import Image from 'next/image'
import { useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, X } from 'lucide-react'
import { asset } from '../../lib/content'
export default function Gallery({ photos }) {
  const dialog = useRef()
  const [i, set] = useState(0)
  function move(by) {
    set((i + by + photos.length) % photos.length)
  }
  return (
    <div className="grid gallery">
      {photos.map((g, j) => (
        <button
          key={j}
          className="card lift"
          onClick={() => {
            set(j)
            dialog.current.showModal()
          }}
        >
          <Image
            src={asset(g.image)}
            alt={g.alt}
            width={720}
            height={600}
            sizes="(max-width:760px) 90vw, 380px"
            unoptimized={!g.image.includes('assets/images/')}
          />
          <span>{g.title}</span>
        </button>
      ))}
      {photos.length > 0 && (
        <dialog
          ref={dialog}
          aria-label="Gallery viewer"
          onClick={(e) => {
            if (e.target === dialog.current) dialog.current.close()
          }}
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') move(-1)
            if (e.key === 'ArrowRight') move(1)
          }}
        >
          <button
            className="close button"
            aria-label="Close"
            onClick={() => dialog.current.close()}
          >
            <X />
          </button>
          <img key={i} src={asset(photos[i].image)} alt={photos[i].alt} />
          <div className="row">
            <button className="button" aria-label="Previous photo" onClick={() => move(-1)}>
              <ArrowLeft />
            </button>
            <span aria-live="polite">{photos[i].title}</span>
            <button className="button" aria-label="Next photo" onClick={() => move(1)}>
              <ArrowRight />
            </button>
          </div>
        </dialog>
      )}
    </div>
  )
}
