import { Link } from 'react-router-dom'
import { WifiOff, ArrowUpRight } from 'lucide-react'

/** A single chat bubble (user or bot), with optional action buttons + offline flag. */
export function ChatMessage({ message }) {
  const isUser = message.role === 'user'

  return (
    <div className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}>
      <div
        className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
          isUser
            ? 'rounded-br-sm bg-slate-600 text-cream-50'
            : 'rounded-bl-sm bg-cream-200 text-ink-soft'
        }`}
      >
        {message.text}
      </div>

      {message.offline && (
        <span className="mt-1 inline-flex items-center gap-1 text-[0.65rem] text-slate-400">
          <WifiOff className="h-3 w-3" /> offline answer
        </span>
      )}

      {message.actions?.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-2">
          {message.actions.map((a) => <ActionButton key={a.label + a.href} action={a} />)}
        </div>
      )}
    </div>
  )
}

function ActionButton({ action }) {
  const cls =
    'inline-flex items-center gap-1 rounded-full border border-slate-300 bg-cream-50 px-3 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:border-brand-purple hover:text-brand-purple'

  if (action.type === 'anchor' || action.href?.startsWith('/#')) {
    return (
      <a href={action.href} className={cls}>
        {action.label}
      </a>
    )
  }
  if (action.type === 'mail') {
    return (
      <a href={action.href} className={cls}>
        {action.label} <ArrowUpRight className="h-3 w-3" />
      </a>
    )
  }
  if (action.type === 'external') {
    return (
      <a href={action.href} target="_blank" rel="noopener noreferrer" className={cls}>
        {action.label} <ArrowUpRight className="h-3 w-3" />
      </a>
    )
  }
  return (
    <Link to={action.href} className={cls}>
      {action.label}
    </Link>
  )
}
