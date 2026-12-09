'use client'

import { useRouter, usePathname } from 'next/navigation'
import NavIcon from '@/components/NavIcon'
import { navLinks } from '@/components/navLinks'

// Barre d'onglets en bas de l'écran (téléphone uniquement), comme une vraie application
export default function BottomNav() {
  const router = useRouter()
  const pathname = usePathname()

  return (
    <nav className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-canvas/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden">
      <ul className="grid grid-cols-5">
        {navLinks.map((link) => {
          const active = pathname === link.href
          return (
            <li key={link.href}>
              <button
                onClick={() => router.push(link.href)}
                aria-current={active ? 'page' : undefined}
                className={`flex w-full flex-col items-center gap-1 py-2.5 text-xs font-medium transition ${
                  active ? 'text-gold' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <NavIcon name={link.icon} />
                {link.label}
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
