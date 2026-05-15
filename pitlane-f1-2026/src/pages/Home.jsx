import { useState, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { scrambleText } from '../utils/scramble'
import { useGSAP } from '@gsap/react'
import { usePageTransition } from '../context/TransitionContext'
import heroBg from '../assets/hero-bg.png'
import driverImg from '../assets/driver.png'



const SCRAMBLE_CHARS = 'ﾊﾐﾋｰｳｼﾅﾓﾆｻ0123456789ABCDEF'

const TARGET_DATE = new Date('2026-03-06T14:00:00+11:00')

const AU_FLAG = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 640 480'%3E%3Crect fill='%23006' width='640' height='480'/%3E%3Cpath fill='%23fff' d='M299.7 392l-16.2-11.8-16.3 11.6 6.4-18.8-16.4-11.6 20.2-.2 6.1-18.9 5.9 19 20.2.4-16.5 11.4zm-118.6-60l-16.2-11.8-16.3 11.6 6.4-18.8-16.4-11.6 20.2-.2 6.1-18.9 5.9 19 20.2.4-16.5 11.4zm0-120l-16.2-11.8-16.3 11.6 6.4-18.8-16.4-11.6 20.2-.2 6.1-18.9 5.9 19 20.2.4-16.5 11.4zm118.6 60l-16.2-11.8-16.3 11.6 6.4-18.8-16.4-11.6 20.2-.2 6.1-18.9 5.9 19 20.2.4-16.5 11.4zm59.3-90l-16.2-11.8-16.3 11.6 6.4-18.8-16.4-11.6 20.2-.2 6.1-18.9 5.9 19 20.2.4-16.5 11.4z'/%3E%3Cpath fill='%23fff' d='M160 0v30h-30v60h30v150h60V90h30V30h-30V0z' transform='scale(.5)'/%3E%3Cpath fill='%23c00' d='M170 0v20h-20v60h20v170h40V80h20V20h-20V0z' transform='scale(.5)'/%3E%3C/svg%3E"

function useCountdown(targetDate) {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft(targetDate))
  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(getTimeLeft(targetDate)), 1000)
    return () => clearInterval(timer)
  }, [targetDate])
  return timeLeft
}

function getTimeLeft(target) {
  const now = new Date()
  const diff = Math.max(0, target - now)
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    mins: Math.floor((diff / (1000 * 60)) % 60),
    secs: Math.floor((diff / 1000) % 60),
  }
}

function pad(n) { return String(n).padStart(3, '0') }
function pad2(n) { return String(n).padStart(2, '0') }

export default function Home() {
  const containerRef = useRef(null)
  const countdown = useCountdown(TARGET_DATE)
  const { transitionTo } = usePageTransition()

  useGSAP(() => {
    const heroTl = gsap.timeline({ defaults: { duration: 0.8, ease: 'power3.out' } })
    heroTl
      .from('.hero-label', { autoAlpha: 0, x: -30 })
      .add(scrambleText('.hero-label-text', 'Prochaine Destination: Round 01', { speed: 0.4, duration: 1.5 }), '<0.3')
      .from('.hero-title', { autoAlpha: 0, y: 60, duration: 1 }, '<0.1')
      .from('.hero-meta', { autoAlpha: 0, y: 20 }, '<0.3')
      .from('.countdown-card', { autoAlpha: 0, y: 40, stagger: 0.08, duration: 0.6 }, '<0.2')
      .from('.hero-ctas', { autoAlpha: 0, y: 20 }, '<0.2')
      .from('.featured-card', { autoAlpha: 0, x: 80, duration: 1, ease: 'power2.out' }, '<0.3')
      .add(scrambleText('.featured-tag', 'Course à la Une', { chars: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', speed: 0.4, duration: 1.5 }), '<0.2')

    // Telemetry section — scramble title on scroll
    ScrollTrigger.create({
      trigger: '.telemetry-section',
      start: 'top 75%',
      once: true,
      onEnter: () => {
        gsap.from('.telemetry-card', { autoAlpha: 0, y: 60, duration: 0.8, ease: 'power2.out' })
        scrambleText('.telemetry-header h2', 'Télémétrie Live Garage', { chars: SCRAMBLE_CHARS, speed: 0.3, duration: 2.5, delay: 0.3 })
      }
    })
    gsap.from('.driver-card', {
      autoAlpha: 0, x: 60, duration: 0.8, ease: 'power2.out',
      scrollTrigger: { trigger: '.telemetry-section', start: 'top 65%', toggleActions: 'play none none none' }
    })
    gsap.from('.data-bar-fill', {
      width: 0, duration: 1.5, ease: 'power2.out', stagger: 0.15,
      scrollTrigger: { trigger: '.telemetry-data', start: 'top 80%', toggleActions: 'play none none none' }
    })

    // Season section — scramble title on scroll
    ScrollTrigger.create({
      trigger: '.season-section',
      start: 'top 80%',
      once: true,
      onEnter: () => {
        gsap.from('.season-header', { autoAlpha: 0, y: 40, duration: 0.6 })
        scrambleText('.season-header h2', 'Vélocité Saisonnière', { chars: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', speed: 0.4, duration: 1.5, delay: 0.2 })
      }
    })
    gsap.from('.standing-card', {
      autoAlpha: 0, y: 50, stagger: 0.1, duration: 0.6, ease: 'power2.out',
      scrollTrigger: { trigger: '.standings-grid', start: 'top 80%', toggleActions: 'play none none none' }
    })
    gsap.from('.standing-bar-fill', {
      width: 0, duration: 1.2, ease: 'power2.out', stagger: 0.1,
      scrollTrigger: { trigger: '.standings-grid', start: 'top 75%', toggleActions: 'play none none none' }
    })
  }, { scope: containerRef })

  return (
    <div ref={containerRef}>
      <section className="hero-section">
        <div className="hero-bg">
          <img src={heroBg} alt="" aria-hidden="true" />
          <div className="hero-gradient"></div>
        </div>
        <div className="hero-content">
          <div className="hero-label">
            <span className="hero-dot pulse-dot"></span>
            <span className="hero-label-text">Next Destination: Round 01</span>
          </div>
          <h1 className="hero-title">
            Grand Prix<br />d'Australie<br /><span className="hero-accent">(Melbourne)</span>
          </h1>
          <div className="hero-meta">
            <img className="hero-flag" src={AU_FLAG} alt="Australia Flag" />
            <span className="hero-date">March 6-8, 2026</span>
          </div>
          <div className="countdown-grid">
            {[
              { val: pad(countdown.days), label: 'Jours' },
              { val: pad2(countdown.hours), label: 'Heures' },
              { val: pad2(countdown.mins), label: 'Mins' },
              { val: pad2(countdown.secs), label: 'Secs' },
            ].map(item => (
              <div className="countdown-card carbon-mesh" key={item.label}>
                <div className="countdown-value">{item.val}</div>
                <div className="countdown-label">{item.label}</div>
              </div>
            ))}
          </div>
          <div className="hero-ctas">
            <button className="btn-primary" onClick={() => transitionTo('/calendrier', 'Calendrier')}>Sync Calendrier</button>
            <button className="btn-ghost" onClick={() => transitionTo('/calendrier/1', 'Détail Course')}>Specs Circuit</button>
          </div>
        </div>
        <div className="featured-card carbon-mesh">
          <div className="featured-card-header">
            <div>
              <div className="featured-tag">Current Feature</div>
              <div className="featured-title">Albert Park</div>
            </div>
            <span className="featured-icon material-symbols-outlined">speed</span>
          </div>
          <div className="featured-stats">
            <div className="featured-stat-row">
              <span className="featured-stat-label">Lap Record</span>
              <span className="featured-stat-value">1:20.235</span>
            </div>
            <div className="featured-stat-row">
              <span className="featured-stat-label">Laps</span>
              <span className="featured-stat-value">58</span>
            </div>
            <div className="featured-stat-row">
              <span className="featured-stat-label">Distance</span>
              <span className="featured-stat-value">306.124 KM</span>
            </div>
          </div>
          <button className="btn-featured" onClick={() => transitionTo('/calendrier/1', 'Détail Course')}>View Analytics</button>
        </div>
      </section>

      <section className="telemetry-section">
        <div className="telemetry-grid">
          <div className="telemetry-card">
            <div className="telemetry-header">
              <h2>Live Garage Telemetry</h2>
              <div className="telemetry-badges">
                <span className="badge badge-active">Active Session</span>
                <span className="badge badge-version">V-26.4</span>
              </div>
            </div>
            <div className="telemetry-data">
              <div className="data-col">
                <span className="data-label">Engine Temp</span>
                <div className="data-value">104<span className="data-unit">°C</span></div>
                <div className="data-bar"><div className="data-bar-fill bar-red" style={{ width: '75%' }}></div></div>
              </div>
              <div className="data-col">
                <span className="data-label">Tire Wear</span>
                <div className="data-value">22<span className="data-unit">%</span></div>
                <div className="data-bar"><div className="data-bar-fill bar-green" style={{ width: '22%' }}></div></div>
              </div>
              <div className="data-col">
                <span className="data-label">Fuel Delta</span>
                <div className="data-value">-0.4<span className="data-unit">L</span></div>
                <div className="data-bar"><div className="data-bar-fill bar-yellow" style={{ width: '50%' }}></div></div>
              </div>
            </div>
          </div>
          <div className="driver-card">
            <img src={driverImg} alt="F1 Driver in helmet" />
            <div className="driver-gradient"></div>
            <div className="driver-info">
              <div className="driver-badge">Driver Focus</div>
              <h3 className="driver-title">Elite Performance<br />Protocol</h3>
              <p className="driver-desc">Reviewing telemetry from the final simulation stint in Melbourne.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="season-section">
        <div className="season-header">
          <div>
            <h2>Season Velocity</h2>
            <p>Global standings and constructor performance tracking.</p>
          </div>
          <span className="trend-icon material-symbols-outlined">trending_up</span>
        </div>
        <div className="standings-grid">
          {[
            { pos: '01', team: 'Red Bull', pts: 445, pct: '100%', cls: 'team-redbull', bar: 'bar-primary' },
            { pos: '02', team: 'Ferrari', pts: 412, pct: '92%', cls: 'team-ferrari', bar: 'bar-racing-red' },
            { pos: '03', team: 'Mercedes', pts: 388, pct: '87%', cls: 'team-mercedes', bar: 'bar-tertiary' },
            { pos: '04', team: 'McLaren', pts: 365, pct: '82%', cls: 'team-mclaren', bar: 'bar-orange' },
          ].map(s => (
            <div className="standing-card" key={s.pos}>
              <div className="standing-top">
                <span className="standing-pos">Pos {s.pos}</span>
                <span className={`standing-team ${s.cls}`}>{s.team}</span>
              </div>
              <div className="standing-points">{s.pts} PTS</div>
              <div className="standing-bar"><div className={`standing-bar-fill ${s.bar}`} style={{ width: s.pct }}></div></div>
            </div>
          ))}
        </div>
      </section>

      <footer className="app-footer">
        <div className="footer-inner">
          <span className="footer-logo">PITLANE</span>
          <div className="footer-links">
            <a href="#" className="footer-link">Sponsors</a>
            <a href="#" className="footer-link">Social</a>
            <a href="#" className="footer-link">Technical Docs</a>
            <a href="#" className="footer-link">Privacy</a>
          </div>
          <span className="footer-copy">© 2026 Pitlane Performance. Carbon Neutral Certified.</span>
        </div>
      </footer>
    </div>
  )
}
