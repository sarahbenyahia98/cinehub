'use client'

import { useEffect, useRef, useState } from 'react'

// Affiche d'un film : si le lien est cassé, on affiche une image de remplacement
export default function PosterImage({
  src,
  title,
  className = '',
}: {
  src: string
  title: string
  className?: string
}) {
  const fallback = `https://placehold.co/300x450?text=${encodeURIComponent(title)}`
  const [current, setCurrent] = useState(src || fallback)
  const imgRef = useRef<HTMLImageElement>(null)

  // Si l'image a échoué avant que React soit prêt, onError n'a pas été appelé : on vérifie ici
  useEffect(() => {
    const img = imgRef.current
    if (img && img.complete && img.naturalWidth === 0) {
      setCurrent(fallback)
    }
  }, [fallback])

  return (
    <img
      ref={imgRef}
      src={current}
      alt={`Affiche de ${title}`}
      onError={() => setCurrent(fallback)}
      className={`aspect-[2/3] w-full bg-slate-100 object-cover ${className}`}
    />
  )
}
