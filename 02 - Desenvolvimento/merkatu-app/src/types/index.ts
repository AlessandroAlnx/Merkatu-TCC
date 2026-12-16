export type StoreStatus = 'Online' | 'Atenção' | 'Sem dados'
export type AccessStatus = 'Online' | 'Offline' | 'Sem dados'

export interface Store {
  id: number
  name: string
  condominium: string
  city: string
  state: string
  status: StoreStatus
  temperature: number | null
  power: number | null
  faceId: AccessStatus
  updatedAt: string | null
  isDemo: boolean
}
