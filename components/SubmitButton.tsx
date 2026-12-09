'use client'

import { useFormStatus } from 'react-dom'

export default function SubmitButton({
  label,
  pendingLabel = 'Enregistrement...',
}: {
  label: string
  pendingLabel?: string
}) {
  const { pending } = useFormStatus()

  return (
    <button type="submit" disabled={pending} className="btn-primary">
      {pending ? pendingLabel : label}
    </button>
  )
}
