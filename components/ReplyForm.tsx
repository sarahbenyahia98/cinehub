import { addReply } from '@/app/actions/review'
import SubmitButton from '@/components/SubmitButton'

// Formulaire de réponse, caché dans un <details> (s'ouvre au clic, sans JavaScript)
export default function ReplyForm({ reviewId }: { reviewId: string }) {
  return (
    <details className="mt-3">
      <summary className="cursor-pointer text-sm font-semibold text-gold hover:underline">
        Répondre
      </summary>

      <form action={addReply} className="mt-2 flex flex-col gap-2">
        <input type="hidden" name="reviewId" value={reviewId} />
        <textarea
          name="comment"
          required
          maxLength={500}
          rows={2}
          placeholder="Votre réponse..."
          className="input text-sm"
        />
        <div>
          <SubmitButton label="Envoyer la réponse" pendingLabel="Envoi..." />
        </div>
      </form>
    </details>
  )
}
