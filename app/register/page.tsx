import { register } from '@/app/actions/auth'
import SubmitButton from '@/components/SubmitButton'

export default function RegisterPage() {
  return (
    <div className="mx-auto max-w-md">
      <h1 className="page-title text-center">Inscription</h1>

      <form action={register} className="card flex flex-col gap-4">
        <div>
          <label className="label" htmlFor="name">Nom</label>
          <input id="name" name="name" required className="input" />
        </div>
        <div>
          <label className="label" htmlFor="email">E-mail</label>
          <input id="email" name="email" type="email" required className="input" />
        </div>
        <div>
          <label className="label" htmlFor="password">Mot de passe (6 caractères minimum)</label>
          <input id="password" name="password" type="password" required minLength={6} className="input" />
        </div>

        <SubmitButton label="S'inscrire" />
      </form>
    </div>
  )
}
