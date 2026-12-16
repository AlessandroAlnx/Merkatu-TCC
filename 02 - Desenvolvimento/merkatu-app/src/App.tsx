import { useCallback, useEffect, useMemo, useState } from 'react'
import { AlertTriangle, Bell, Building2, Menu, Moon, Plus, Search, Sun, Thermometer, Zap } from 'lucide-react'
import { AddStoreModal } from './components/AddStoreModal'
import { Sidebar } from './components/Sidebar'
import { SummaryCard } from './components/SummaryCard'
import { StoreCard } from './components/StoreCard'
import { DeleteStoreModal } from './components/DeleteStoreModal'
import { EditStoreModal } from './components/EditStoreModal'
import { createStore, deleteStore, fetchStores, updateStore, type CreateStoreInput, type UpdateStoreInput } from './data/stores'
import type { Store, StoreStatus } from './types'

type DashboardView = 'overview' | 'stores'

function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('merkatu-theme')
    return saved === 'dark' ? 'dark' : 'light'
  })
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [view, setView] = useState<DashboardView>('overview')
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState<'Todas' | StoreStatus>('Todas')
  const [stores, setStores] = useState<Store[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [storeToDelete, setStoreToDelete] = useState<Store | null>(null)
  const [storeToEdit, setStoreToEdit] = useState<Store | null>(null)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('merkatu-theme', theme)
  }, [theme])

  const loadStores = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      setStores(await fetchStores())
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : 'Não foi possível carregar as lojas.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void loadStores()
  }, [loadStores])

  const filteredStores = useMemo(() => {
    const term = search.trim().toLowerCase()
    return stores.filter((store) => {
      const matchesSearch = !term
        || store.name.toLowerCase().includes(term)
        || store.condominium.toLowerCase().includes(term)
        || store.city.toLowerCase().includes(term)
      const matchesFilter = filter === 'Todas' || store.status === filter
      return matchesSearch && matchesFilter
    })
  }, [stores, search, filter])

  const attentionCount = stores.filter((store) => store.status === 'Atenção').length
  const storesWithTemperature = stores.filter((store) => store.temperature !== null)
  const averageTemperature = storesWithTemperature.length
    ? `${(storesWithTemperature.reduce((total, store) => total + (store.temperature ?? 0), 0) / storesWithTemperature.length).toFixed(1).replace('.', ',')} °C`
    : '—'
  const storesWithPower = stores.filter((store) => store.power !== null)
  const totalPower = storesWithPower.length
    ? `${storesWithPower.reduce((total, store) => total + (store.power ?? 0), 0).toFixed(1).replace('.', ',')} kW`
    : '—'
  const demoDataPresent = stores.some((store) => store.isDemo)
  const statusText = loading
    ? 'Carregando status'
    : error
      ? 'API indisponível'
      : attentionCount
        ? `${attentionCount} loja${attentionCount === 1 ? '' : 's'} requer atenção`
        : stores.length
          ? 'Sem alertas nas lojas'
          : 'Nenhuma loja cadastrada'

  async function handleCreateStore(input: CreateStoreInput): Promise<void> {
    setSaving(true)
    try {
      const createdStore = await createStore(input)
      setStores((currentStores) => [...currentStores, createdStore])
      setModalOpen(false)
      setView('stores')
      setSearch('')
      setFilter('Todas')
    } finally {
      setSaving(false)
    }
  }

  async function handleUpdateStore(input: UpdateStoreInput): Promise<void> {
    if (!storeToEdit) return
    const updatedStore = await updateStore(storeToEdit.id, input)
    setStores((currentStores) => currentStores.map((store) => (store.id === updatedStore.id ? updatedStore : store)))
    setStoreToEdit(null)
  }

  async function handleDeleteStore(): Promise<void> {
    if (!storeToDelete) return
    await deleteStore(storeToDelete.id)
    setStores((currentStores) => currentStores.filter((store) => store.id !== storeToDelete.id))
    setStoreToDelete(null)
  }

  return (
    <div className="app-shell">
      <Sidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        activeView={view}
        onNavigate={setView}
      />

      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumb-wrap">
            <button className="menu-button icon-button" onClick={() => setSidebarOpen(true)} aria-label="Abrir menu">
              <Menu size={20} />
            </button>
            <div className="breadcrumb"><span>Painel</span><b>/</b><strong>{view === 'overview' ? 'Visão geral' : 'Minhas lojas'}</strong></div>
          </div>

          <div className="header-actions">
            <div className={`systems-status ${attentionCount ? 'has-alert' : error ? 'unavailable' : ''}`} role="status">
              <span />{statusText}
            </div>
            <div className="theme-switch" aria-label="Alternar tema">
              <button className={theme === 'light' ? 'active' : ''} onClick={() => setTheme('light')} aria-label="Usar tema claro"><Sun size={16} /></button>
              <button className={theme === 'dark' ? 'active' : ''} onClick={() => setTheme('dark')} aria-label="Usar tema escuro"><Moon size={16} /></button>
            </div>
            <button className="notification icon-button" aria-label="Notificações"><Bell size={19} /><span /></button>
          </div>
        </header>

        <div className="dashboard">
          <section className="welcome">
            <div>
              <h1>{view === 'overview' ? 'Olá, Alessandro. Acompanhe suas lojas.' : 'Minhas lojas'}</h1>
              <p>{view === 'overview' ? 'Gestão de lojas autônomas em condomínios.' : 'Cadastre e acompanhe as unidades da rede.'}</p>
            </div>
            <button className="primary-button" onClick={() => setModalOpen(true)}><Plus size={18} />Adicionar loja</button>
          </section>

          {error && (
            <div className="api-error" role="alert">
              <span>{error}</span>
              <button type="button" onClick={() => void loadStores()}>Tentar novamente</button>
            </div>
          )}

          {view === 'overview' && (
            <section className="summary-grid" aria-label="Resumo da rede">
              <SummaryCard title="Lojas cadastradas" value={String(stores.length)} detail="Unidades na rede" icon={Building2} />
              <SummaryCard title="Lojas em atenção" value={String(attentionCount)} detail="Precisam de verificação" icon={AlertTriangle} accent="amber" />
              <SummaryCard title="Temperatura média" value={averageTemperature} detail={demoDataPresent ? 'Dados demonstrativos' : 'Leituras recebidas'} icon={Thermometer} accent="blue" />
              <SummaryCard title="Potência monitorada" value={totalPower} detail={demoDataPresent ? 'Dados demonstrativos' : 'Soma das leituras'} icon={Zap} accent="green" />
            </section>
          )}

          {demoDataPresent && (
            <p className="demo-notice">As unidades marcadas como demonstração usam dados de exemplo, não leituras reais.</p>
          )}

          <section className="stores-section">
            <div className="section-heading">
              <div>
                <h2>{view === 'overview' ? 'Suas lojas' : 'Unidades cadastradas'}</h2>
                <p>{filteredStores.length} unidade{filteredStores.length === 1 ? '' : 's'} encontrada{filteredStores.length === 1 ? '' : 's'}</p>
              </div>
            </div>

            <div className="store-toolbar">
              <label className="search-box">
                <Search size={18} />
                <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Buscar loja, condomínio ou cidade" />
              </label>
              <div className="filters" aria-label="Filtrar lojas por status">
                {(['Todas', 'Online', 'Atenção', 'Sem dados'] as const).map((option) => (
                  <button key={option} className={filter === option ? 'filter-active' : ''} onClick={() => setFilter(option)}>{option}</button>
                ))}
              </div>
            </div>

            {loading && !stores.length ? (
              <div className="empty-state"><p>Carregando lojas...</p></div>
            ) : filteredStores.length ? (
              <div className="stores-grid">
                {filteredStores.map((store) => <StoreCard key={store.id} store={store} onEdit={setStoreToEdit} onDelete={setStoreToDelete} />)}
              </div>
            ) : (
              <div className="empty-state">
                <Search size={28} />
                <h3>{stores.length ? 'Nenhuma loja encontrada' : 'Nenhuma loja cadastrada'}</h3>
                <p>{stores.length ? 'Tente alterar a busca ou o filtro selecionado.' : 'Adicione a primeira unidade para começar.'}</p>
              </div>
            )}
          </section>
        </div>
      </main>

      {modalOpen && (
        <AddStoreModal onClose={() => setModalOpen(false)} onSubmit={handleCreateStore} saving={saving} />
      )}

      {storeToEdit && (
        <EditStoreModal store={storeToEdit} onClose={() => setStoreToEdit(null)} onSubmit={handleUpdateStore} />
      )}

      {storeToDelete && (
        <DeleteStoreModal store={storeToDelete} onCancel={() => setStoreToDelete(null)} onConfirm={handleDeleteStore} />
      )}
    </div>
  )
}

export default App
