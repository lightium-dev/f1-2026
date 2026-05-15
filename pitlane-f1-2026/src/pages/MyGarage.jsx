import { useState, useRef } from 'react'
import { usePageTransition } from '../context/TransitionContext'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Flip } from 'gsap/Flip'
import { useGSAP } from '@gsap/react'
import { GARAGE_RACES } from '../data/races'
import heroBg from '../assets/hero-bg.png'



export default function MyGarage() {
  const [garage, setGarage] = useState(GARAGE_RACES)
  const containerRef = useRef(null)
  const { transitionTo } = usePageTransition()

  useGSAP(() => {
    gsap.from('.garage-title', { autoAlpha: 0, y: 30, duration: 0.6, ease: 'power2.out' })
    gsap.from('.garage-card', {
      autoAlpha: 0,
      y: 40,
      stagger: 0.08,
      duration: 0.5,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '.garage-grid',
        start: 'top 85%',
        toggleActions: 'play none none none'
      }
    })
  }, { scope: containerRef, once: true })

  const remove = (id) => {
    const cards = containerRef.current.querySelectorAll('.garage-card')
    const state = Flip.getState(cards)

    // Update state
    setGarage(g => g.filter(r => r.id !== id))

    // Animate Flip on next tick (after React render)
    requestAnimationFrame(() => {
      Flip.from(state, {
        duration: 0.6,
        ease: 'power3.inOut',
        absolute: true,
        stagger: 0.05,
        onEnter: elements => gsap.fromTo(elements, { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.4 }),
        onLeave: elements => gsap.to(elements, { opacity: 0, scale: 0.8, duration: 0.3 })
      })
    })
  }

  const statusColor = (s) => s === 'live' ? 'status-live' : s === 'upcoming' ? 'status-upcoming' : 'status-historic'
  const statusLabel = (s) => s === 'live' ? 'LIVE' : s === 'upcoming' ? 'UPCOMING' : 'HISTORIC'

  return (
    <div ref={containerRef} className="page-garage">
      <div className="garage-header">
        <div>
          <div className="page-subtitle">Vitesse et Passion — Votre collection personnelle</div>
          <h1 className="garage-title">Mon Garage</h1>
        </div>
        <div className="garage-count">
          <span className="garage-count-num">{String(garage.length).padStart(2, '0')}</span>
          <span className="garage-count-label"> / Courses Sauvegardées</span>
        </div>
      </div>

      <div className="garage-grid">
        {garage.length > 0 ? (
          garage.map(race => (
            <div className="garage-card" key={race.id}>
              <div className="garage-card-img">
                <img src={heroBg} alt={race.circuit} />
                <div className="garage-card-overlay"></div>
                <span className={`garage-status ${statusColor(race.status)}`}>{statusLabel(race.status)}</span>
              </div>
              <div className="garage-card-body">
                <h3 className="garage-race-name" onClick={() => transitionTo(`/calendrier/${race.id}`, race.country)}>{race.country} GP</h3>
                <div className="garage-circuit">{race.circuit} · {race.date}</div>

                {race.status === 'historic' && (
                  <div className="garage-stats">
                    <div><div className="garage-stat-label">Winning Time</div><div className="garage-stat-val">{race.winningTime}</div></div>
                    <div><div className="garage-stat-label">Fastest Lap</div><div className="garage-stat-val">{race.fastestLap}</div></div>
                  </div>
                )}
                {race.status === 'live' && (
                  <div className="garage-stats">
                    <div><div className="garage-stat-label">Current Lap</div><div className="garage-stat-val">{race.currentLap} / {race.totalLaps}</div></div>
                    <div><div className="garage-stat-label">Leader Gap</div><div className="garage-stat-val">{race.leaderGap}</div></div>
                  </div>
                )}
                {race.status === 'upcoming' && (
                  <div className="garage-stats">
                    <div><div className="garage-stat-label">Starts In</div><div className="garage-stat-val">Coming Soon</div></div>
                  </div>
                )}

                <button className="btn-remove" onClick={() => remove(race.id)}>
                  <span className="material-symbols-outlined" style={{ fontSize: 16 }}>delete</span> Retirer du Garage
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="garage-empty">
            <span className="material-symbols-outlined garage-empty-icon">garage_home</span>
            <div className="garage-empty-text">Votre collection est vide. Ajoutez des courses depuis le calendrier pour construire votre propre paddock 2026.</div>
            <button className="btn-primary" onClick={() => transitionTo('/calendrier', 'Calendrier')}>Explorer le Calendrier</button>
          </div>
        )}
      </div>
    </div>
  )
}
