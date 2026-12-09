'use client'

import { useRouter } from 'next/navigation'
import type { Movie } from '@/lib/movies'
import PosterImage from '@/components/PosterImage'

// Film mis en avant en haut du catalogue (le mieux noté)
export default function FeaturedMovie({ movie }: { movie: Movie }) {
  const router = useRouter()

  return (
    <section className="card mb-10 flex flex-col gap-6 p-4 sm:flex-row sm:p-6">
      <div className="mx-auto w-48 shrink-0 overflow-hidden rounded-xl sm:mx-0 sm:w-56">
        <PosterImage src={movie.poster} title={movie.title} />
      </div>

      <div className="flex flex-1 flex-col justify-center gap-3">
        <span className="w-fit rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold tracking-wide text-brand-dark uppercase">
          À l'affiche
        </span>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">{movie.title}</h1>
        <div className="flex flex-wrap gap-2">
          <span className="chip">{movie.genre}</span>
          <span className="chip">{movie.releaseYear}</span>
          <span className="chip">{movie.duration} min</span>
          <span className="rounded-full bg-amber-50 px-3 py-1 text-sm font-semibold text-amber-800">⭐ {movie.averageRating}</span>
        </div>
        <p className="line-clamp-3 max-w-2xl leading-relaxed text-slate-600">{movie.description}</p>
        <p className="text-sm text-slate-500">Réalisé par {movie.director}</p>
        <div>
          <button onClick={() => router.push(`/movies/${movie.id}`)} className="btn-primary mt-1">
            Voir le film
          </button>
        </div>
      </div>
    </section>
  )
}
