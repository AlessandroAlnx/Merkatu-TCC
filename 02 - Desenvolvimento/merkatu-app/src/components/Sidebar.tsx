import { Building2, LayoutDashboard, X } from 'lucide-react'

interface SidebarProps {
  open: boolean
  onClose: () => void
  activeView: 'overview' | 'stores'
  onNavigate: (view: 'overview' | 'stores') => void
}

const menu: Array<{ label: string; icon: typeof LayoutDashboard; view: SidebarProps['activeView'] }> = [
  { label: 'Visão geral', icon: LayoutDashboard, view: 'overview' },
  { label: 'Minhas lojas', icon: Building2, view: 'stores' },
]

export function Sidebar({ open, onClose, activeView, onNavigate }: SidebarProps) {
  return (
    <>
      {open && <button className="sidebar-backdrop" aria-label="Fechar menu" onClick={onClose} />}
      <aside className={`sidebar ${open ? 'sidebar-open' : ''}`}>
        <div className="brand-row">
          <img className="brand-logo" src="/merkatu-logo.jpg" alt="Logo da Merkatu" />
          <div>
            <div className="brand-name">Merkatu</div>
            <div className="brand-subtitle">Lojas autônomas em condomínios</div>
          </div>
          <button className="mobile-close icon-button" onClick={onClose} aria-label="Fechar menu"><X size={20} /></button>
        </div>

        <nav className="main-nav" aria-label="Navegação principal">
          {menu.map(({ label, icon: Icon, view }) => (
            <button
              aria-current={activeView === view ? 'page' : undefined}
              className={`nav-item ${activeView === view ? 'nav-active' : ''}`}
              key={label}
              onClick={() => {
                onNavigate(view)
                onClose()
              }}
            >
              <Icon size={19} />
              <span>{label}</span>
            </button>
          ))}
        </nav>

        <div className="profile">
          <div className="avatar">AS</div>
          <div className="profile-copy">
            <strong>Alessandro</strong>
            <span>Administrador</span>
          </div>
        </div>
      </aside>
    </>
  )
}
