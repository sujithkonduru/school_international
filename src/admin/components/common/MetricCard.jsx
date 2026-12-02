import { ArrowDownRight, ArrowUpRight } from 'lucide-react'

export function MetricCard({ label, value, note, change, Icon, direction = 'up' }) {
  const TrendIcon = direction === 'down' ? ArrowDownRight : ArrowUpRight

  return (
    <article className="admin-metric-card">
      <div className="admin-metric-card__top">
        <span>{label}</span>
        {Icon && <span className="admin-metric-card__icon"><Icon size={19} strokeWidth={1.8} /></span>}
      </div>
      <strong className="admin-metric-card__value">{value}</strong>
      <div className="admin-metric-card__bottom">
        <small>{note}</small>
        {change && <span><TrendIcon size={14} />{change}</span>}
      </div>
    </article>
  )
}
