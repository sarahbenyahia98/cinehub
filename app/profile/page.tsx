import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { connectDB } from '@/lib/db'
import { User } from '@/models/User'
import ProfileForm from '@/components/ProfileForm'

export default async function ProfilePage() {
  const session = await getServerSession(authOptions)

  if (!session?.user?.email) {
    return <p className="card muted">Vous devez être connecté pour voir votre profil.</p>
  }

  await connectDB()
  const user = await User.findOne({ email: session.user.email })

  if (!user) {
    return <p className="card muted">Utilisateur introuvable.</p>
  }

  return (
    <div className="mx-auto max-w-md">
      <h1 className="page-title">Mon profil</h1>

      <div className="card mb-6 flex items-center gap-4">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-brand-soft text-xl font-bold text-gold">
          {user.name?.charAt(0).toUpperCase()}
        </div>
        <div className="min-w-0">
          <p className="truncate text-lg font-semibold text-slate-900">{user.name}</p>
          <p className="truncate text-sm text-slate-500">{user.email}</p>
          <p className="text-xs text-slate-400">
            Membre depuis le {user.createdAt.toLocaleDateString('fr-FR')}
          </p>
        </div>
      </div>

      <div className="card">
        <h2 className="mb-3 text-lg font-semibold text-slate-900">Modifier mon nom</h2>
        <ProfileForm name={user.name} />
      </div>
    </div>
  )
}
