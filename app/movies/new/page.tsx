import { createMovie } from '@/app/actions/movie'
import SubmitButton from '@/components/SubmitButton'
import PosterInput from '@/components/PosterInput'
import { getCurrentUser } from '@/lib/currentUser'

export default async function NewMoviePage() {
  const user = await getCurrentUser()

  if (!user) {
    return <p className="card muted">Vous devez être connecté pour ajouter un film.</p>
  }

  return (
    <div className="mx-auto max-w-xl">
      <h1 className="page-title">Ajouter un film</h1>

      <form action={createMovie} className="card flex flex-col gap-4">
        <div>
          <label className="label" htmlFor="title">Titre</label>
          <input id="title" name="title" required className="input" />
        </div>

        <PosterInput />

        <div>
          <label className="label" htmlFor="description">Description</label>
          <textarea id="description" name="description" required rows={4} className="input" />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label" htmlFor="genre">Genre</label>
            <input id="genre" name="genre" required className="input" />
          </div>
          <div>
            <label className="label" htmlFor="director">Réalisateur</label>
            <input id="director" name="director" required className="input" />
          </div>
          <div>
            <label className="label" htmlFor="releaseYear">Année de sortie</label>
            <input id="releaseYear" name="releaseYear" type="number" min={1888} max={2100} required className="input" />
          </div>
          <div>
            <label className="label" htmlFor="duration">Durée (minutes)</label>
            <input id="duration" name="duration" type="number" min={1} required className="input" />
          </div>
        </div>

        <SubmitButton label="Ajouter le film" />
      </form>
    </div>
  )
}
