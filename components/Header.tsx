'use client'

import { useRouter, usePathname } from 'next/navigation'
import { useSession, signOut } from 'next-auth/react'
import Logo from '@/components/Logo'
import { navLinks } from '@/components/navLinks'

export default function Header() {
  const router = useRouter()
  const pathname = usePathname()
  const { data: session, status } = useSession()

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-canvas/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3 md:px-6">
        <button onClick={() => router.push('/')} className="flex shrink-0 items-center gap-2">
          <Logo />
          <span className="text-2xl font-extrabold tracking-tight text-slate-900">CineHub</span>
        </button>

        {/* Liens (ordinateur uniquement — sur téléphone, c'est la barre du bas) */}
        <nav className="ml-6 hidden items-center gap-1 md:flex">
          {navLinks
            .filter((link) => link.href !== '/profile')
            .map((link) => {
              const active = pathname === link.href
              return (
                <button
                  key={link.href}
                  onClick={() => router.push(link.href)}
                  className={`rounded-lg px-3 py-2 text-sm font-semibold transition ${
                    active ? 'text-gold' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {link.label}
                </button>
              )
            })}
        </nav>

        <div className="ml-auto flex items-center gap-3">
          {status === 'loading' ? null : session ? (
            <>
              <button
                onClick={() => router.push('/profile')}
                title="Mon profil"
                className="hidden h-9 w-9 items-center justify-center rounded-full bg-brand-soft font-bold text-gold md:flex"
              >
                {session.user?.name?.charAt(0).toUpperCase()}
              </button>
              <button
                onClick={() => signOut({ callbackUrl: '/' })}
                className="text-sm font-semibold text-slate-500 hover:text-slate-900"
              >
                Déconnexion
              </button>
            </>
          ) : (
            <>
              <button onClick={() => router.push('/login')} className="font-semibold text-slate-500 hover:text-slate-900">
                Connexion
              </button>
              <button onClick={() => router.push('/register')} className="btn-primary px-4 py-2">
                S'inscrire
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  )
}
