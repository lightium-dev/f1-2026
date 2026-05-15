import { useState, useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { Flip } from 'gsap/Flip'
import { RACES, WATCHED_RACES } from '../data/races'

const FILTERS = ['all', 'europe', 'americas', 'sprint']

export default function MySeason() {
  const [watched, setWatched] = useState(new Set(WATCHED_RACES))
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')
  const containerRef = useRef(null)

  const toggle = (id) => {
    setWatched(prev => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }

  const filtered = RACES.filter(r => {
    if (filter === 'europe' && r.continent !== 'europe') return false
    if (filter === 'americas' && r.continent !== 'americas') return false
    if (filter === 'sprint' && r.type !== 'sprint') return false
    if (search && !r.circuit.toLowerCase().includes(search.toLowerCase()) && !r.country.toLowerCase().includes(search.toLowerCase())) return false
    return true
  })

  const lastWatched = [...watched].sort((a, b) => b - a)[0]
  const lastRace = RACES.find(r => r.id === lastWatched)

  // Initial entrance
  useGSAP(() => {
    gsap.from('.season-log-title', { autoAlpha: 0, y: 30, duration: 0.6, ease: 'power2.out' })
    gsap.from('.season-row', {
      autoAlpha: 0,
      x: -20,
      stagger: 0.04,
      duration: 0.5,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '.season-list',
        start: 'top 85%',
        toggleActions: 'play none none none'
      }
    })
  }, { scope: containerRef, once: true })

  const updateFilter = (f) => {
    const state = Flip.getState('.season-row')
    setFilter(f)
    requestAnimationFrame(() => {
      Flip.from(state, {
        duration: 0.5,
        ease: 'power2.inOut',
        stagger: 0.02,
        absolute: true,
        onEnter: elements => gsap.fromTo(elements, { opacity: 0, x: -10 }, { opacity: 1, x: 0, duration: 0.3 }),
        onLeave: elements => gsap.to(elements, { opacity: 0, x: 10, duration: 0.2 })
      })
    })
  }

  const updateSearch = (val) => {
    const state = Flip.getState('.season-row')
    setSearch(val)
    requestAnimationFrame(() => {
      Flip.from(state, {
        duration: 0.5,
        ease: 'power2.inOut',
        stagger: 0.02,
        absolute: true,
        onEnter: elements => gsap.fromTo(elements, { opacity: 0, x: -10 }, { opacity: 1, x: 0, duration: 0.3 }),
        onLeave: elements => gsap.to(elements, { opacity: 0, x: 10, duration: 0.2 })
      })
    })
  }

  return (
    <div ref={containerRef} className="page-season">
      <div className="season-top-grid">
        <div className="season-log-card">
          <h1 className="season-log-title">Journal de Saison</h1>
          <div className="season-progress-row">
            <span className="season-watched-count">{watched.size}</span>
            <span className="season-watched-total">/ 24 Courses Visionnées</span>
          </div>
          <div className="season-progress-bar">
            <div className="season-progress-fill" style={{ width: `${(watched.size / 24) * 100}%` }}></div>
          </div>
        </div>
        <div className="season-last-card">
          <div className="season-last-label">Dernier Événement</div>
          <div className="season-last-name">{lastRace?.country || '—'} GP</div>
          <div className="season-last-status">
            <span className="material-symbols-outlined" style={{color:'#22c55e',fontSize:18}}>check_circle</span>
            Visionnage Terminé
          </div>
        </div>
      </div>

      <div className="season-filters">
        <span className="filter-label">Filtres</span>
        {FILTERS.map(f => (
          <button key={f} className={`filter-chip ${filter === f ? 'active' : ''} ${f === 'sprint' ? 'sprint-chip' : ''}`} onClick={() => updateFilter(f)}>
            {f === 'all' ? 'TOUTES RÉGIONS' : f === 'sprint' ? 'WEEKENDS SPRINT' : f.toUpperCase()}
          </button>
        ))}
        <div className="search-box">
          <input type="text" placeholder="Chercher un circuit..." value={search} onChange={e => updateSearch(e.target.value)} className="search-input" />
          <span className="material-symbols-outlined search-icon">search</span>
        </div>
      </div>

      <div className="season-list">
        {filtered.map(race => (
          <div className={`season-row ${watched.has(race.id) ? 'row-watched' : ''}`} key={race.id}>
            <span className="season-round">{String(race.round).padStart(2, '0')}</span>
            <div className="season-race-info">
              <div className="season-race-country">{race.country} Grand Prix {race.type === 'sprint' && <span className="sprint-tag">SPRINT</span>}</div>
              <div className="season-race-circuit">{race.circuit}</div>
            </div>
            <div className="season-race-date"><span className="season-date-label">Date</span>{race.date.split(' ')[0]} {race.month}</div>
            <div className="season-race-type"><span className="season-date-label">Type</span>{race.type.toUpperCase()}</div>
            <div className="season-watched-col">{watched.has(race.id) ? "J'ai regardé ça ✓" : 'À VOIR'}</div>
            <button className={`watch-toggle ${watched.has(race.id) ? 'toggled' : ''}`} onClick={() => toggle(race.id)}>
              {watched.has(race.id) ? <span className="material-symbols-outlined">check</span> : <span className="material-symbols-outlined">radio_button_unchecked</span>}
            </button>
          </div>
        ))}
      </div>

      <div className="season-bottom-stats">
        <div className="season-stat-card"><div className="season-stat-card-label">Suivi Continent</div><div className="season-stat-card-row"><span>Europe</span><span className="text-racing-red">6/10</span></div></div>
        <div className="season-stat-card"><div className="season-stat-card-label">Analyse Temps de Visionnage</div><span className="material-symbols-outlined" style={{color:'var(--on-surface-variant)'}}>trending_up</span></div>
        <div className="season-stat-card"><div className="season-stat-card-label">Badge de Saison</div><div className="season-badge-icon">🏆</div></div>
      </div>
    </div>
  )
}
