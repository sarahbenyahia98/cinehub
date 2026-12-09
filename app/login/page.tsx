'use client'

import { useState } from 'react'
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const router = useRouter()
  const [error, setError] = useState('')

  async function handleSubmit(formData: FormData) {
    const result = await signIn('credentials', {
      email: formData.get('email'),
      password: formData.get('password'),
      redirect: false,
    })

    if (result?.error) {
      setError('E-mail ou mot de passe incorrect')
    } else {
      router.push('/')
    }
  }

  return (
    <div className="mx-auto max-w-md">
      <h1 className="page-title text-center">Connexion</h1>

      <form action={handleSubmit} className="card flex flex-col gap-4">
        <div>
          <label className="label" htmlFor="email">E-mail</label>
          <input id="email" name="email" type="email" required className="input" />
        </div>
        <div>
          <label className="label" htmlFor="password">Mot de passe</label>
          <input id="password" name="password" type="password" required className="input" />
        </div>

        {error && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}

        <button className="btn-primary">Se connecter</button>
      </form>

      <p className="mt-4 text-center text-sm text-slate-600">
        Pas encore de compte ?{' '}
        <button onClick={() => router.push('/register')} className="font-semibold text-gold hover:underline">
          S'inscrire
        </button>
      </p>
    </div>
  )
}
