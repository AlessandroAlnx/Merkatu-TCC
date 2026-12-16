import { MapPin, Pencil, Thermometer, Trash2, Zap } from 'lucide-react'
import type { Store } from '../types'

interface StoreCardProps {
  store: Store
  onEdit: (store: Store) => void
  onDelete: (store: Store) => void
}

export function StoreCard({ store, onEdit, onDelete }: StoreCardProps) {
  const attention = store.status === 'Atenção'
  const hasStatus = store.status !== 'Sem dados'
  const updatedLabel = store.updatedAt
    ? `há ${Math.max(1, Math.floor((Date.now() - new Date(store.updatedAt).getTime()) / 60_000))} min`
    : 'Sem comunicação'

  return (
    <article className="store-card">
      <div className="store-card-header">
        <div className="store-location">
          <div className="store-mark"><MapPin size={18} /></div>
          <div>
            <h3>{store.name}</h3>
            <p>{store.condominium} · {store.city}, {store.state}</p>
          </div>
        </div>
        <span className={`status-badge ${attention ? 'warning' : hasStatus ? 'online' : 'no-data'}`}>
          <span />{store.status}
        </span>
      </div>

      <div className="store-metrics">
        <div className="metric">
          <Thermometer size={17} />
          <span>Temperatura</span>
          <strong>{store.temperature === null ? '—' : `${store.temperature} °C`}</strong>
        </div>
        <div className="metric">
          <Zap size={17} />
          <span>Potência</span>
          <strong>{store.power === null ? '—' : `${store.power} kW`}</strong>
        </div>
      </div>

      <div className="face-status">
        <span>Controle de acesso</span>
        <strong className={store.faceId !== 'Online' ? 'offline' : ''}>
          <span />{store.faceId}
        </strong>
      </div>

      <div className="store-footer">
        <span>{store.updatedAt ? `Atualizado ${updatedLabel}` : updatedLabel}</span>
        {store.isDemo && <span className="demo-tag">Demonstração</span>}
        <button type="button" className="edit-store" onClick={() => onEdit(store)} aria-label={`Editar loja ${store.name}`}>
          <Pencil size={14} />Editar
        </button>
        <button type="button" className="delete-store" onClick={() => onDelete(store)} aria-label={`Excluir loja ${store.name}`}>
          <Trash2 size={14} />Excluir
        </button>
      </div>
    </article>
  )
}
