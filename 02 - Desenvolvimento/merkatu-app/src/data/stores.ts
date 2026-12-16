import type { AccessStatus, Store, StoreStatus } from '../types'

export interface CreateStoreInput {
  name: string
  condominium: string
  city: string
  state: string
}

export interface UpdateStoreInput extends CreateStoreInput {
  status: StoreStatus
  temperature: number | null
  power: number | null
  faceId: AccessStatus
}

async function getErrorMessage(response: Response): Promise<string> {
  const body: unknown = await response.json().catch(() => null)

  if (typeof body === 'object' && body !== null && 'message' in body) {
    const message = body.message
    if (Array.isArray(message)) return message.join(', ')
    if (typeof message === 'string') return message
  }

  return `A API respondeu com erro (${response.status}).`
}

export async function fetchStores(): Promise<Store[]> {
  const response = await fetch('/api/stores')
  if (!response.ok) throw new Error(await getErrorMessage(response))
  return response.json() as Promise<Store[]>
}

export async function createStore(input: CreateStoreInput): Promise<Store> {
  const response = await fetch('/api/stores', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  })

  if (!response.ok) throw new Error(await getErrorMessage(response))
  return response.json() as Promise<Store>
}

export async function updateStore(id: number, input: UpdateStoreInput): Promise<Store> {
  const response = await fetch(`/api/stores/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  })

  if (!response.ok) throw new Error(await getErrorMessage(response))
  return response.json() as Promise<Store>
}

export async function deleteStore(id: number): Promise<void> {
  const response = await fetch(`/api/stores/${id}`, { method: 'DELETE' })
  if (!response.ok) throw new Error(await getErrorMessage(response))
}
