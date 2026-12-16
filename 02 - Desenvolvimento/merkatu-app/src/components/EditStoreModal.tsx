import { useState, type FormEvent } from 'react'
import { X } from 'lucide-react'
import type { UpdateStoreInput } from '../data/stores'
import type { AccessStatus, Store, StoreStatus } from '../types'

interface EditStoreModalProps {
  store: Store
  onClose: () => void
  onSubmit: (input: UpdateStoreInput) => Promise<void>
}

function parseReading(value: string): number | null {
  const normalized = value.trim().replace(',', '.')
  return normalized === '' ? null : Number(normalized)
}

export function EditStoreModal({ store, onClose, onSubmit }: EditStoreModalProps) {
  const [name, setName] = useState(store.name)
  const [condominium, setCondominium] = useState(store.condominium)
  const [city, setCity] = useState(store.city)
  const [state, setState] = useState(store.state)
  const [status, setStatus] = useState<StoreStatus>(store.status)
  const [faceId, setFaceId] = useState<AccessStatus>(store.faceId)
  const [temperature, setTemperature] = useState(store.temperature === null ? '' : String(store.temperature))
  const [power, setPower] = useState(store.power === null ? '' : String(store.power))
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')

    const temperatureValue = parseReading(temperature)
    const powerValue = parseReading(power)
    if (Number.isNaN(temperatureValue) || Number.isNaN(powerValue)) {
      setError('Temperatura e potência devem ser números.')
      return
    }

    setSaving(true)
    try {
      await onSubmit({
        name: name.trim(),
        condominium: condominium.trim(),
        city: city.trim(),
        state: state.trim(),
        status,
        faceId,
        temperature: temperatureValue,
        power: powerValue,
      })
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : 'Não foi possível salvar a loja.')
      setSaving(false)
    }
  }

  return (
    <div className="modal-backdrop" onMouseDown={(event) => {
      if (event.target === event.currentTarget && !saving) onClose()
    }}>
      <section className="store-modal scrollable" role="dialog" aria-modal="true" aria-labelledby="edit-store-title">
        <div className="modal-heading">
          <div>
            <h2 id="edit-store-title">Editar loja</h2>
            <p>Atualize os dados da unidade e as leituras dos equipamentos.</p>
          </div>
          <button className="icon-button" type="button" onClick={onClose} aria-label="Fechar" disabled={saving}>
            <X size={19} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <label className="form-field">
            Nome da loja
            <input value={name} onChange={(event) => setName(event.target.value)} maxLength={100} required autoFocus />
          </label>
          <label className="form-field">
            Condomínio
            <input value={condominium} onChange={(event) => setCondominium(event.target.value)} maxLength={150} required />
          </label>
          <div className="form-grid">
            <label className="form-field">
              Cidade
              <input value={city} onChange={(event) => setCity(event.target.value)} maxLength={100} required />
            </label>
            <label className="form-field">
              UF
              <input value={state} onChange={(event) => setState(event.target.value.toUpperCase())} maxLength={2} minLength={2} pattern="[A-Za-z]{2}" required />
            </label>
          </div>

          <p className="form-section">Leituras e equipamentos (manual por enquanto; depois virão dos sensores)</p>
          <div className="form-grid equal">
            <label className="form-field">
              Temperatura (°C)
              <input value={temperature} onChange={(event) => setTemperature(event.target.value)} inputMode="decimal" placeholder="Ex.: 22,5" />
            </label>
            <label className="form-field">
              Potência (kW)
              <input value={power} onChange={(event) => setPower(event.target.value)} inputMode="decimal" placeholder="Ex.: 11,2" />
            </label>
          </div>
          <div className="form-grid equal">
            <label className="form-field">
              Status da loja
              <select value={status} onChange={(event) => setStatus(event.target.value as StoreStatus)}>
                <option>Online</option>
                <option>Atenção</option>
                <option>Sem dados</option>
              </select>
            </label>
            <label className="form-field">
              Controle de acesso
              <select value={faceId} onChange={(event) => setFaceId(event.target.value as AccessStatus)}>
                <option>Online</option>
                <option>Offline</option>
                <option>Sem dados</option>
              </select>
            </label>
          </div>

          {error && <p className="form-error" role="alert">{error}</p>}

          <div className="modal-actions">
            <button className="secondary-button" type="button" onClick={onClose} disabled={saving}>Cancelar</button>
            <button className="primary-button" type="submit" disabled={saving}>
              {saving ? 'Salvando...' : 'Salvar alterações'}
            </button>
          </div>
        </form>
      </section>
    </div>
  )
}
