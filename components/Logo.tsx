// Logo CineHub : pellicule rouge avec bouton lecture
export default function Logo({ className = 'h-8 w-8' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 32 32" className={className}>
      <rect x="2" y="6" width="28" height="20" rx="4" fill="#b8264f" />
      <rect x="4.5" y="8.5" width="2.5" height="2.5" rx="0.6" fill="#1c1832" opacity="0.55" />
      <rect x="4.5" y="14.75" width="2.5" height="2.5" rx="0.6" fill="#1c1832" opacity="0.55" />
      <rect x="4.5" y="21" width="2.5" height="2.5" rx="0.6" fill="#1c1832" opacity="0.55" />
      <rect x="25" y="8.5" width="2.5" height="2.5" rx="0.6" fill="#1c1832" opacity="0.55" />
      <rect x="25" y="14.75" width="2.5" height="2.5" rx="0.6" fill="#1c1832" opacity="0.55" />
      <rect x="25" y="21" width="2.5" height="2.5" rx="0.6" fill="#1c1832" opacity="0.55" />
      <path d="M13 11.5v9l7.5-4.5z" fill="#ffffff" />
    </svg>
  )
}
