import { Outlet, useLocation } from 'react-router-dom'
import { usePageTransition } from '../context/TransitionContext'
import GlitchLink from './GlitchLink'
import GlitchOverlay from './GlitchOverlay'

export default function Layout() {
  const location = useLocation()
  const isHome = location.pathname === '/'
  const { overlayRef } = usePageTransition()

  return (
    <div className="app-layout">
      {/* Glitch transition overlay — always mounted, hidden when idle */}
      <GlitchOverlay ref={overlayRef} />

      {/* Header */}
      <header className="app-header">
        <div className="header-inner">
          <div className="header-left">
            <GlitchLink to="/" className="logo" end routeLabel="Home">
              PITLANE
            </GlitchLink>
            <nav className="main-nav">
              <GlitchLink to="/" className="nav-link" end routeLabel="Accueil">Accueil</GlitchLink>
              <GlitchLink to="/calendrier" className="nav-link" routeLabel="Calendrier">Calendrier</GlitchLink>
              <GlitchLink to="/mongarage" className="nav-link" routeLabel="Mon Garage">Mon Garage</GlitchLink>
              <GlitchLink to="/masaison" className="nav-link" routeLabel="Ma Saison">Ma Saison</GlitchLink>
            </nav>
          </div>
          <div className="header-actions">
            <button className="icon-btn material-symbols-outlined" aria-label="Settings">settings</button>
            <button className="icon-btn material-symbols-outlined" aria-label="Account">account_circle</button>
          </div>
        </div>
      </header>

      {isHome ? (
        <main className="main-full">
          <Outlet />
        </main>
      ) : (
        <div className="layout-body">
          {/* Sidebar */}
          <aside className="sidebar">
            <div className="sidebar-brand">
              <div className="sidebar-logo">PITLANE</div>
              <div className="sidebar-version">v26.4.0-STABLE</div>
            </div>
            <nav className="sidebar-nav">
              <GlitchLink to="/" className="sidebar-link" end routeLabel="Accueil">
                <span className="material-symbols-outlined">home</span>
                Accueil
              </GlitchLink>
              <GlitchLink to="/calendrier" className="sidebar-link" routeLabel="Calendrier">
                <span className="material-symbols-outlined">calendar_month</span>
                Calendrier
              </GlitchLink>
              <GlitchLink to="/mongarage" className="sidebar-link" routeLabel="Mon Garage">
                <span className="material-symbols-outlined">garage</span>
                Mon Garage
              </GlitchLink>
              <GlitchLink to="/masaison" className="sidebar-link" routeLabel="Ma Saison">
                <span className="material-symbols-outlined">flag</span>
                Ma Saison
              </GlitchLink>
            </nav>
            <div className="sidebar-status">
              <span className="material-symbols-outlined sidebar-status-icon">speed</span>
              <div>
                <div className="sidebar-status-label">Driver Status</div>
                <div className="sidebar-status-value">PRO-ACTIVE</div>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <main className="main-with-sidebar">
            <Outlet />
          </main>
        </div>
      )}
      {/* Footer */}
      <footer className="app-footer">
        <div className="footer-inner">
          <div className="footer-logo">PITLANE</div>
          <div className="footer-links">
            <GlitchLink to="/" className="footer-link">Accueil</GlitchLink>
            <GlitchLink to="/calendrier" className="footer-link">Calendrier</GlitchLink>
            <GlitchLink to="/mongarage" className="footer-link">Mon Garage</GlitchLink>
            <GlitchLink to="/masaison" className="footer-link">Ma Saison</GlitchLink>
          </div>
          <div className="footer-copy">© 2026 AGENCE WEB — PROJET F1 PITLANE</div>
        </div>
      </footer>
    </div>
  )
}
