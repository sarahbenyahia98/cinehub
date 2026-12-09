import MovieCard from '@/components/MovieCard'
import { connectDB } from '@/lib/db'
import { Movie } from '@/models/Movie'

// Échappe les caractères spéciaux pour chercher le texte tel quel
function escapeRegex(text: string) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; genre?: string }>
}) {
  const { q, genre } = await searchParams
  const search = q?.trim() ?? ''
  const selectedGenre = genre?.trim() ?? ''

  await connectDB()

  // Liste des genres pour le filtre (sans doublons, sans tenir compte des majuscules)
  const rawGenres: string[] = await Movie.distinct('genre')
  const genres = Array.from(
    new Map(rawGenres.map((g) => g.trim()).filter(Boolean).map((g) => [g.toLowerCase(), g])).values()
  ).sort((a, b) => a.localeCompare(b, 'fr'))

  const filter: Record<string, unknown> = {}
  if (search) filter.title = { $regex: escapeRegex(search), $options: 'i' }
  if (selectedGenre) filter.genre = { $regex: `^\\s*${escapeRegex(selectedGenre)}\\s*$`, $options: 'i' }

  const docs = await Movie.find(filter).sort({ createdAt: -1 })

  const movies = docs.map((doc) => ({
    id: doc._id.toString(),
    title: doc.title,
    poster: doc.poster,
    description: doc.description,
    genre: doc.genre,
    releaseYear: doc.releaseYear,
    director: doc.director,
    duration: doc.duration,
    averageRating: doc.averageRating,
  }))

  const filtering = !!(search || selectedGenre)

  return (
    <div>
      <section className="relative -mx-4 mb-10 px-4 pt-6 pb-2 md:mx-0 md:px-0">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 -top-10 mx-auto h-48 max-w-lg rounded-full bg-white/[0.06] blur-3xl" />

        <h1 className="font-display relative text-[2.6rem] leading-[0.95] text-slate-900 sm:text-5xl md:text-7xl">
          Ce soir, on regarde quoi&nbsp;?
        </h1>
        <p className="relative mt-4 max-w-xl text-lg text-slate-500">
          Les films partagés par la communauté CineHub, avec leurs notes et leurs avis.
        </p>

        {/* Recherche + filtre par genre (formulaire GET : /?q=...&genre=...) */}
        <form className="relative mt-8 flex max-w-2xl flex-col gap-3">
          <div className="relative">
            <svg aria-hidden="true" viewBox="0 0 24 24" className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-slate-500" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
            <input name="q" defaultValue={search} placeholder="Rechercher un titre..." className="input py-3.5 pl-12" />
          </div>
          <div className="flex gap-3">
            <select name="genre" defaultValue={selectedGenre} aria-label="Genre" className="input flex-1 py-3.5">
              <option value="">Tous les genres</option>
              {genres.map((g) => (
                <option key={g} value={g}>{g}</option>
              ))}
            </select>
            <button className="btn-primary shrink-0 px-6">Rechercher</button>
          </div>
        </form>
      </section>

      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
          {filtering ? 'Résultats' : 'Derniers ajouts'}
        </h2>
        <p className="text-sm text-slate-500">{movies.length} film(s)</p>
      </div>

      {movies.length === 0 ? (
        <p className="card muted text-center">
          {filtering ? 'Aucun film ne correspond à votre recherche.' : 'Aucun film pour le moment.'}
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-6 lg:grid-cols-4">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </div>
  )
}
