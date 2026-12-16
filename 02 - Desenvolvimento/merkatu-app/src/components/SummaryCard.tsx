import type { LucideIcon } from 'lucide-react'

interface SummaryCardProps {
  title: string
  value: string
  detail: string
  icon: LucideIcon
  accent?: 'green' | 'amber' | 'blue'
}

export function SummaryCard({ title, value, detail, icon: Icon, accent = 'green' }: SummaryCardProps) {
  return (
    <article className="summary-card">
      <div className={`summary-icon ${accent}`}><Icon size={21} /></div>
      <div className="summary-content">
        <span className="summary-label">{title}</span>
        <strong>{value}</strong>
        <div className="summary-detail"><span className="live-dot" />{detail}</div>
      </div>
    </article>
  )
}
