'use client'

import { useRouter } from 'next/navigation'

export default function BackLink() {
  const router = useRouter()

  return (
    <button
      onClick={() => router.push('/')}
      className="mb-4 inline-flex items-center gap-1 rounded-lg px-2 py-1 text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900"
    >
      <span aria-hidden="true">←</span> Retour au catalogue
    </button>
  )
}
