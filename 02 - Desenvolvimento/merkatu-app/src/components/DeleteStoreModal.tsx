import { useState } from 'react'
import type { Store } from '../types'

interface DeleteStoreModalProps {
  store: Store
  onCancel: () => void
  onConfirm: () => Promise<void>
}

export function DeleteStoreModal({ store, onCancel, onConfirm }: DeleteStoreModalProps) {
  const [deleting, setDeleting] = useState(false)
  const [error, setError] = useState('')

  async function handleConfirm() {
    setDeleting(true)
    setError('')
    try {
      await onConfirm()
    } catch (deleteError) {
      setError(deleteError instanceof Error ? deleteError.message : 'Não foi possível excluir a loja.')
      setDeleting(false)
    }
  }

  return (
    <div className="modal-backdrop" onMouseDown={(event) => {
      if (event.target === event.currentTarget && !deleting) onCancel()
    }}>
      <section className="store-modal" role="alertdialog" aria-modal="true" aria-labelledby="delete-store-title">
        <div className="modal-heading">
          <div>
            <h2 id="delete-store-title">Excluir loja?</h2>
            <p>
              Você realmente deseja excluir <strong>{store.name}</strong> ({store.condominium})? Esta ação não pode ser desfeita.
            </p>
          </div>
        </div>

        {error && <p className="form-error" role="alert">{error}</p>}

        <div className="modal-actions">
          <button className="secondary-button" type="button" onClick={onCancel} disabled={deleting} autoFocus>Cancelar</button>
          <button className="danger-button" type="button" onClick={() => void handleConfirm()} disabled={deleting}>
            {deleting ? 'Excluindo...' : 'Sim, excluir'}
          </button>
        </div>
      </section>
    </div>
  )
}
