'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { deleteMovie } from '@/app/actions/movie'
import SubmitButton from '@/components/SubmitButton'

export default function MovieActions({ id }: { id: string }) {
  const router = useRouter()
  // false = boutons normaux, true = on demande la confirmation dans la page
  const [confirming, setConfirming] = useState(false)

  if (confirming) {
    return (
      <div className="w-full rounded-xl border border-red-200 bg-red-50 p-4">
        <p className="font-semibold text-red-800">Voulez-vous vraiment supprimer ce film ?</p>
        <p className="mt-1 text-sm text-red-700">Ses avis et réponses seront aussi supprimés. Cette action est définitive.</p>

        <div className="mt-3 flex flex-wrap gap-2">
          <form action={deleteMovie}>
            <input type="hidden" name="id" value={id} />
            <SubmitButton label="Oui, supprimer" pendingLabel="Suppression..." />
          </form>
          <button type="button" onClick={() => setConfirming(false)} className="btn-secondary">
            Annuler
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-wrap gap-2">
      <button type="button" onClick={() => router.push(`/movies/${id}/edit`)} className="btn-secondary">
        Modifier
      </button>

      <button
        type="button"
        onClick={() => setConfirming(true)}
        className="rounded-xl border border-red-200 bg-red-50 px-5 py-3 font-semibold text-red-700 transition hover:bg-red-100"
      >
        Supprimer
      </button>
    </div>
  )
}
