'use client'

import { useState } from 'react'

// Champ « URL de l'affiche » avec aperçu en direct
export default function PosterInput({ defaultValue = '' }: { defaultValue?: string }) {
  const [url, setUrl] = useState(defaultValue)
  const [broken, setBroken] = useState(false)

  const isValid = /^https?:\/\/.+/i.test(url)

  return (
    <div>
      <label className="label" htmlFor="poster">URL de l'affiche (optionnel)</label>
      <input
        id="poster"
        name="poster"
        type="url"
        value={url}
        onChange={(e) => {
          setUrl(e.target.value)
          setBroken(false)
        }}
        placeholder="https://exemple.com/affiche.jpg"
        className="input"
      />
      <p className="mt-1 text-xs text-slate-500">
        Clic droit sur une affiche en ligne → « Copier l'adresse de l'image ». Laissez vide pour une affiche automatique.
      </p>

      {isValid && (
        <div className="mt-3 flex items-center gap-3">
          {broken ? (
            <p className="text-sm text-red-600">Impossible de charger cette image : vérifiez le lien.</p>
          ) : (
            <>
              <img
                src={url}
                alt="Aperçu de l'affiche"
                onError={() => setBroken(true)}
                className="aspect-[2/3] w-24 rounded-lg border border-slate-200 object-cover"
              />
              <p className="text-sm text-slate-500">Aperçu de l'affiche</p>
            </>
          )}
        </div>
      )}
    </div>
  )
}
