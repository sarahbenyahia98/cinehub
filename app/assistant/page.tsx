'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { getRecommendations } from '@/app/actions/ai'
import SubmitButton from '@/components/SubmitButton'

type Recommendation = {
  movieId: string
  title: string
  reason: string
}

export default function AssistantPage() {
  const router = useRouter()
  const [results, setResults] = useState<Recommendation[] | null>(null)
  const [error, setError] = useState('')

  async function handleSubmit(formData: FormData) {
    setError('')
    setResults(null)

    try {
      const preferences = formData.get('preferences')?.toString() ?? ''
      const response = await getRecommendations(preferences)

      // Le serveur renvoie soit des recommandations, soit un message d'erreur clair
      if (response.error) {
        setError(response.error)
      } else {
        setResults(response.recommendations)
      }
    } catch {
      setError('Le service IA est très sollicité en ce moment. Réessayez dans quelques instants.')
    }
  }

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="page-title">Assistant IA</h1>
      <p className="-mt-4 mb-6 text-slate-600">
        Décrivez ce que vous avez envie de regarder, et l'assistant vous propose des films du catalogue.
      </p>

      <form action={handleSubmit} className="card flex flex-col gap-3">
        <textarea
          name="preferences"
          required
          rows={3}
          placeholder="Ex : un film de science-fiction qui fait réfléchir, pas trop long..."
          className="input"
        />
        <SubmitButton label="Obtenir des recommandations" pendingLabel="L'IA réfléchit..." />
      </form>

      {error && <p className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}

      {results && (
        <div className="mt-6 flex flex-col gap-3">
          {results.length === 0 ? (
            <p className="muted">Aucun film ne correspond pour le moment.</p>
          ) : (
            results.map((rec) => (
              <div
                key={rec.movieId}
                onClick={() => router.push(`/movies/${rec.movieId}`)}
                className="card cursor-pointer transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <p className="font-semibold text-slate-900">🎬 {rec.title}</p>
                <p className="mt-1 text-sm text-slate-600">{rec.reason}</p>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  )
}
