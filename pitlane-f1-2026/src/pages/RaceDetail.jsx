import { useParams } from 'react-router-dom'
import { usePageTransition } from '../context/TransitionContext'
import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { RACES } from '../data/races'

export default function RaceDetail() {
  const { id } = useParams()
  const { transitionTo } = usePageTransition()
  const containerRef = useRef(null)
  const race = RACES.find(r => r.id === parseInt(id)) || RACES[0]

  useGSAP(() => {
    const tl = gsap.timeline({ defaults: { duration: 0.6, ease: 'power2.out' } })
    tl.from('.rd-breadcrumb', { autoAlpha: 0, x: -20 })
      .from('.rd-title', { autoAlpha: 0, y: 30 }, '<0.1')
      .from('.rd-actions', { autoAlpha: 0, y: 15 }, '<0.2')
      .from('.rd-circuit-visual', { autoAlpha: 0, scale: 0.95, duration: 0.8 }, '<0.2')
      .from('.rd-atmos', { autoAlpha: 0, x: 30 }, '<0.2')
      .from('.rd-briefing', { autoAlpha: 0, y: 40 }, '<0.3')
  }, { scope: containerRef })

  return (
    <div ref={containerRef} className="page-race-detail">
      <div className="rd-breadcrumb">
        <button className="rd-back" onClick={() => transitionTo('/calendrier', 'Calendrier')}>CALENDRIER</button>
        <span className="rd-sep">›</span>
        <span>ROUND {race.round}</span>
      </div>
      <div className="rd-header-row">
        <div>
          <h1 className="rd-title">{race.city} <em>Grand Prix</em></h1>
          <div className="rd-meta-row">
            <span className="rd-meta-item">CIRCUIT: {race.circuit}</span>
            <span className="rd-meta-item">COUNTRY: {race.country}</span>
            <span className="rd-meta-item">DATE: {race.date.toUpperCase()}</span>
          </div>
        </div>
        <div className="rd-actions">
          <button className="btn-primary rd-btn"><span className="material-symbols-outlined">sync</span> Ajouter au Garage</button>
          <button className="btn-ghost rd-btn">Notifier Live</button>
        </div>
      </div>

      <div className="rd-specs-grid">
        <div className="rd-spec-card">
          <span className="rd-spec-label">DISTANCE</span>
          <span className="rd-spec-value">{race.distance}</span>
        </div>
        <div className="rd-spec-card">
          <span className="rd-spec-label">TOURS</span>
          <span className="rd-spec-value">{race.laps}</span>
        </div>
        <div className="rd-spec-card">
          <span className="rd-spec-label">FORMAT</span>
          <span className="rd-spec-value">{race.type === 'sprint' ? 'SPRINT' : 'STANDARD'}</span>
        </div>
        {race.id === 8 && (
          <div className="rd-spec-card rd-new-badge">
            <span className="rd-spec-label">DÉBUT</span>
            <span className="rd-spec-value">NOUVEAU CIRCUIT</span>
          </div>
        )}
      </div>
      <div className="rd-main-grid">
        <div className="rd-circuit-visual carbon-mesh">
          <div className="rd-telemetry-badge"><span className="hero-dot pulse-dot"></span><span>LIAISON TÉLÉMÉTRIE ÉTABLIE</span></div>
          <svg viewBox="0 0 500 350" className="circuit-svg">
            <path d="M100,280 L100,120 Q100,60 160,60 L340,60 Q420,60 420,140 L420,180 Q420,220 380,240 L280,280 Q240,300 200,280 L160,260 Q120,240 100,280 Z" fill="none" stroke="#444" strokeWidth="18" strokeLinecap="round"/>
            <path d="M100,280 L100,120 Q100,60 160,60 L340,60 Q420,60 420,140 L420,180 Q420,220 380,240 L280,280 Q240,300 200,280 L160,260 Q120,240 100,280 Z" fill="none" stroke="#fff" strokeWidth="2" strokeDasharray="8,6"/>
            <path d="M100,280 L100,120 Q100,60 160,60 L200,60" fill="none" stroke="#E10600" strokeWidth="3"/>
            <path d="M200,60 L340,60 Q420,60 420,140" fill="none" stroke="#7B3FFF" strokeWidth="3"/>
            <path d="M420,140 L420,180 Q420,220 380,240 L280,280 Q240,300 200,280 L160,260 Q120,240 100,280" fill="none" stroke="#22c55e" strokeWidth="3"/>
            <circle cx="100" cy="280" r="6" fill="#E10600"/>
            <text x="75" y="310" fill="#E10600" fontSize="11" fontFamily="JetBrains Mono" fontWeight="600">START</text>
          </svg>
        </div>
        <div className="rd-data-panel">
          <div className="rd-atmos">
            <h3 className="rd-section-title"><span className="material-symbols-outlined" style={{color:'var(--primary-container)',fontSize:18}}>sensors</span> Atmos Live</h3>
            <div className="rd-atmos-grid">
              <div className="rd-atmos-card"><div className="rd-atmos-label">Temp. Piste</div><div className="rd-atmos-value">{race.trackTemp||'28.5°C'}</div></div>
              <div className="rd-atmos-card"><div className="rd-atmos-label">Humidité</div><div className="rd-atmos-value">{race.humidity||'55%'}</div></div>
            </div>
            <div className="rd-sectors">
              {['S1','S2','S3'].map((s,i) => (
                <div className="rd-sector-row" key={s}><span>Record {s}</span><span className="rd-sector-time">{[race.s1,race.s2,race.s3][i]||'—'}</span></div>
              ))}
            </div>
            <div className="rd-schedule">
              <h4 className="rd-schedule-title">Programme (Local)</h4>
              <div className="rd-schedule-row"><span>Essais 1</span><span className="rd-schedule-time">VEN 12:30</span></div>
              <div className="rd-schedule-row"><span>Qualif.</span><span className="rd-schedule-time">SAM 16:00</span></div>
              <div className="rd-schedule-row rd-schedule-gp"><span>Grand Prix</span><span className="rd-schedule-time">DIM 15:00</span></div>
            </div>
          </div>
        </div>
      </div>
      <div className="rd-briefing carbon-mesh">
        <h3 className="rd-briefing-title"><span className="material-symbols-outlined" style={{color:'#eab308'}}>engineering</span> Briefing Technique : Ère 2026</h3>
        <p className="rd-briefing-text">{race.description || `${race.city} est une étape clé du calendrier 2026. Le passage aux carburants 100% durables a imposé une refonte complète des systèmes de refroidissement.`}</p>
      </div>
    </div>
  )
}
