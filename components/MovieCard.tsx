'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import type { Movie } from '@/lib/movies'

export default function MovieCard({ movie }: { movie: Movie }) {
  const router = useRouter()
  // Affiche réelle seulement si ce n'est pas l'image automatique et qu'elle se charge
  const hasRealPoster = !!movie.poster && !movie.poster.startsWith('https://placehold.co')
  const [posterOk, setPosterOk] = useState(hasRealPoster)

  return (
    <button
      onClick={() => router.push(`/movies/${movie.id}`)}
      className="group relative block aspect-[2/3] w-full overflow-hidden rounded-2xl bg-gradient-to-b from-[#22345c] to-[#1d1f3f] text-left ring-1 ring-white/5 transition hover:-translate-y-1 hover:ring-gold/40"
    >
      {posterOk && (
        <img
          src={movie.poster}
          alt={`Affiche de ${movie.title}`}
          onError={() => setPosterOk(false)}
          className="absolute inset-0 h-full w-full object-cover transition duration-300 group-hover:scale-105"
        />
      )}

      {/* Dégradé pour que le texte reste lisible sur une vraie affiche */}
      {posterOk && <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />}

      <div className="relative flex h-full flex-col p-4">
        {!posterOk && <span className="h-1 w-10 rounded-full bg-gold" />}

        {!posterOk && (
          <h2 className="font-display my-auto text-3xl leading-none text-white">{movie.title}</h2>
        )}

        <div className="mt-auto">
          {posterOk && <h2 className="font-display mb-1 text-2xl leading-none text-white">{movie.title}</h2>}
          <div className="flex items-end justify-between gap-2">
            <span className="truncate text-sm text-white/75">{movie.genre}</span>
            <span className="font-display text-xl text-gold">{movie.releaseYear}</span>
          </div>
        </div>
      </div>

      {movie.averageRating > 0 && (
        <span className="absolute top-3 right-3 rounded-full bg-black/45 px-2 py-0.5 text-xs font-semibold text-gold backdrop-blur">
          ★ {movie.averageRating}
        </span>
      )}
    </button>
  )
}
