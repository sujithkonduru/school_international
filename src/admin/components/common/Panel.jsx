export function Panel({ title, description, action, className = '', children }) {
  return (
    <section className={`admin-panel ${className}`}>
      {(title || action) && (
        <div className="admin-panel__header">
          <div>
            {title && <h3>{title}</h3>}
            {description && <p>{description}</p>}
          </div>
          {action && <div>{action}</div>}
        </div>
      )}
      {children}
    </section>
  )
}
