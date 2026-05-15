import { useState, useRef } from 'react'
import { usePageTransition } from '../context/TransitionContext'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { Flip } from 'gsap/Flip'
import { RACES } from '../data/races'



const CONTINENTS = ['all', 'europe', 'asia', 'americas', 'middle-east']
const TYPES = ['all', 'standard', 'sprint']

export default function Calendar() {
  const [continent, setContinent] = useState('all')
  const [type, setType] = useState('all')
  const { transitionTo } = usePageTransition()
  const containerRef = useRef(null)

  const filtered = RACES.filter(r => {
    if (continent !== 'all' && r.continent !== continent) return false
    if (type !== 'all' && r.type !== type) return false
    return true
  })

  useGSAP(() => {
    gsap.from('.page-title-cal', { autoAlpha: 0, y: 30, duration: 0.6, ease: 'power2.out' })
    gsap.from('.filter-bar', { autoAlpha: 0, y: 20, duration: 0.5, delay: 0.15, ease: 'power2.out' })
    gsap.from('.race-card-cal', {
      autoAlpha: 0,
      y: 40,
      stagger: 0.04,
      duration: 0.5,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '.calendar-grid',
        start: 'top 85%',
        toggleActions: 'play none none none'
      }
    })
  }, { scope: containerRef, once: true })

  const updateContinent = (c) => {
    const state = Flip.getState('.race-card-cal')
    setContinent(c)
    requestAnimationFrame(() => {
      Flip.from(state, {
        duration: 0.6,
        ease: 'power3.inOut',
        absolute: true,
        stagger: 0.02,
        onEnter: elements => gsap.fromTo(elements, { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.4 }),
        onLeave: elements => gsap.to(elements, { opacity: 0, scale: 0.8, duration: 0.3 })
      })
    })
  }

  const updateType = (t) => {
    const state = Flip.getState('.race-card-cal')
    setType(t)
    requestAnimationFrame(() => {
      Flip.from(state, {
        duration: 0.6,
        ease: 'power3.inOut',
        absolute: true,
        stagger: 0.02,
        onEnter: elements => gsap.fromTo(elements, { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.4 }),
        onLeave: elements => gsap.to(elements, { opacity: 0, scale: 0.8, duration: 0.3 })
      })
    })
  }

  return (
    <div ref={containerRef} className="page-calendar">
      <div className="page-header-row">
        <div>
          <div className="page-subtitle">Saison 2026 — 24 Grands Prix</div>
          <h1 className="page-title-cal">Calendrier</h1>
        </div>
      </div>

      <div className="filter-bar">
        <div className="filter-group">
          {CONTINENTS.map(c => (
            <button
              key={c}
              className={`filter-chip ${continent === c ? 'active' : ''}`}
              onClick={() => updateContinent(c)}
            >
              {c === 'all' ? 'TOUS' : c === 'middle-east' ? 'MOYEN ORIENT' : c.toUpperCase()}
            </button>
          ))}
        </div>
        <div className="filter-group">
          {TYPES.map(t => (
            <button
              key={t}
              className={`filter-chip type-chip ${type === t ? 'active' : ''}`}
              onClick={() => updateType(t)}
            >
              {t === 'all' ? 'TOUS' : t === 'standard' ? 'STANDARD' : 'SPRINT'}
            </button>
          ))}
        </div>
      </div>

      <div className="calendar-grid">
        {filtered.map(race => (
          <div
            key={race.id}
            className={`race-card-cal ${race.type === 'sprint' ? 'sprint-card' : ''}`}
            onClick={() => transitionTo(`/calendrier/${race.id}`, race.city)}
          >
            <div className="race-card-top">
              <span className={`race-round ${race.type === 'sprint' ? 'round-sprint' : ''}`}>
                R{String(race.round).padStart(2, '0')}
              </span>
              <span className="race-dates">{race.date.toUpperCase()}</span>
            </div>
            <div className="race-card-body">
              <div className="race-country">{race.country.toUpperCase()}</div>
              <h3 className="race-circuit-name">{race.circuit}</h3>
            </div>
            <div className="race-card-bottom">
              <span className="race-type-tag">
                {race.type === 'sprint' ? 'WEEKEND SPRINT' : 'WEEKEND STANDARD'}
              </span>
              <span className="material-symbols-outlined race-icon">{race.icon || 'sunny'}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
