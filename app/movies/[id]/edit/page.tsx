import mongoose from 'mongoose'
import { connectDB } from '@/lib/db'
import { Movie } from '@/models/Movie'
import { updateMovie } from '@/app/actions/movie'
import SubmitButton from '@/components/SubmitButton'
import PosterInput from '@/components/PosterInput'
import { getCurrentUser } from '@/lib/currentUser'

export default async function EditMoviePage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params

  if (!mongoose.isValidObjectId(id)) {
    return <p className="card muted">Film introuvable.</p>
  }

  await connectDB()
  const movie = await Movie.findById(id)

  if (!movie) {
    return <p className="card muted">Film introuvable.</p>
  }

  const user = await getCurrentUser()

  if (!user) {
    return <p className="card muted">Vous devez être connecté pour modifier un film.</p>
  }

  if (movie.owner?.toString() !== user._id.toString()) {
    return <p className="card muted">Vous ne pouvez modifier que vos propres films.</p>
  }

  // On ne pré-remplit pas le champ avec l'affiche automatique (placehold.co)
  const currentPoster: string = movie.poster?.startsWith('https://placehold.co') ? '' : movie.poster ?? ''

  return (
    <div className="mx-auto max-w-xl">
      <h1 className="page-title">Modifier le film</h1>

      <form action={updateMovie} className="card flex flex-col gap-4">
        <input type="hidden" name="id" value={id} />

        <div>
          <label className="label" htmlFor="title">Titre</label>
          <input id="title" name="title" defaultValue={movie.title} required className="input" />
        </div>

        <PosterInput defaultValue={currentPoster} />

        <div>
          <label className="label" htmlFor="description">Description</label>
          <textarea id="description" name="description" defaultValue={movie.description} required rows={4} className="input" />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label" htmlFor="genre">Genre</label>
            <input id="genre" name="genre" defaultValue={movie.genre} required className="input" />
          </div>
          <div>
            <label className="label" htmlFor="director">Réalisateur</label>
            <input id="director" name="director" defaultValue={movie.director} required className="input" />
          </div>
          <div>
            <label className="label" htmlFor="releaseYear">Année de sortie</label>
            <input id="releaseYear" name="releaseYear" type="number" min={1888} max={2100} defaultValue={movie.releaseYear} required className="input" />
          </div>
          <div>
            <label className="label" htmlFor="duration">Durée (minutes)</label>
            <input id="duration" name="duration" type="number" min={1} defaultValue={movie.duration} required className="input" />
          </div>
        </div>

        <SubmitButton label="Enregistrer les modifications" />
      </form>
    </div>
  )
}
