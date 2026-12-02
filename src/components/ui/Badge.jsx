import './Badge.css'

export function Badge({ 
  children, 
  variant = 'default',
  size = 'md',
  icon = null,
  animated = false
}) {
  return (
    <span className={`badge badge--${variant} badge--${size} ${animated ? 'badge--animated' : ''}`}>
      {icon && <span className="badge-icon">{icon}</span>}
      <span className="badge-text">{children}</span>
    </span>
  )
}
