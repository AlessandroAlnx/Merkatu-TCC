import { useState, type FormEvent } from 'react'
import { X } from 'lucide-react'
import type { CreateStoreInput } from '../data/stores'

interface AddStoreModalProps {
  onClose: () => void
  onSubmit: (input: CreateStoreInput) => Promise<void>
  saving: boolean
}

export function AddStoreModal({ onClose, onSubmit, saving }: AddStoreModalProps) {
  const [name, setName] = useState('')
  const [condominium, setCondominium] = useState('')
  const [city, setCity] = useState('')
  const [state, setState] = useState('')
  const [error, setError] = useState('')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')

    try {
      await onSubmit({ name: name.trim(), condominium: condominium.trim(), city: city.trim(), state: state.trim() })
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : 'Não foi possível cadastrar a loja.')
    }
  }

  return (
    <div className="modal-backdrop" onMouseDown={(event) => {
      if (event.target === event.currentTarget && !saving) onClose()
    }}>
      <section className="store-modal" role="dialog" aria-modal="true" aria-labelledby="add-store-title">
        <div className="modal-heading">
          <div>
            <h2 id="add-store-title">Adicionar loja</h2>
            <p>Cadastre a unidade e o condomínio onde ela funciona.</p>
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

          {error && <p className="form-error" role="alert">{error}</p>}

          <div className="modal-actions">
            <button className="secondary-button" type="button" onClick={onClose} disabled={saving}>Cancelar</button>
            <button className="primary-button" type="submit" disabled={saving}>
              {saving ? 'Salvando...' : 'Salvar loja'}
            </button>
          </div>
        </form>
      </section>
    </div>
  )
}
