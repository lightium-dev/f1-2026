import { forwardRef, useImperativeHandle, useRef } from 'react'
import gsap from 'gsap'

const GlitchOverlay = forwardRef((_, ref) => {
  const panelRef    = useRef(null)
  const lineRef     = useRef(null)
  const labelRef    = useRef(null)
  const routeRef    = useRef(null)
  const shimmerRef  = useRef(null)

  useImperativeHandle(ref, () => ({
    // ── Cover screen ──────────────────────────────────────────────────────────
    enter: (routeName = '') =>
      new Promise((resolve) => {
        const panel   = panelRef.current
        const line    = lineRef.current
        const label   = labelRef.current
        const shimmer = shimmerRef.current

        if (routeRef.current) {
          routeRef.current.textContent = routeName.toUpperCase() || 'LOADING'
        }

        // Reset state
        gsap.set(panel,   { display: 'flex', scaleY: 0, transformOrigin: '50% 50%' })
        gsap.set(line,    { scaleX: 0, opacity: 0 })
        gsap.set(label,   { autoAlpha: 0, y: 12 })
        gsap.set(shimmer, { opacity: 0, x: '-110%' })

        const tl = gsap.timeline({ onComplete: resolve })

        tl
          // 1. Panel expands from center
          .to(panel, {
            scaleY: 1,
            duration: 0.38,
            ease: 'power4.inOut',
          })
          // 2. Scan line sweeps across
          .to(line, {
            scaleX: 1,
            opacity: 1,
            duration: 0.22,
            ease: 'power3.out',
          }, '-=0.1')
          // 3. Shimmer sweep
          .to(shimmer, {
            x: '110%',
            opacity: 0.35,
            duration: 0.45,
            ease: 'power2.inOut',
          }, '<')
          // 4. Label rises in
          .to(label, {
            autoAlpha: 1,
            y: 0,
            duration: 0.2,
            ease: 'power2.out',
          }, '-=0.15')
          // 5. Hold
          .to({}, { duration: 0.1 })
      }),

    // ── Reveal new page ───────────────────────────────────────────────────────
    exit: () =>
      new Promise((resolve) => {
        const panel = panelRef.current
        const label = labelRef.current
        const line  = lineRef.current

        const tl = gsap.timeline({
          onComplete: () => {
            gsap.set(panel, { display: 'none' })
            resolve()
          },
        })

        tl
          // Fade label & line first
          .to([label, line], { autoAlpha: 0, duration: 0.14, ease: 'power2.in' })
          // Panel collapses upward
          .to(panel, {
            scaleY: 0,
            transformOrigin: '50% 0%',
            duration: 0.32,
            ease: 'power4.inOut',
          }, '-=0.05')
      }),
  }))

  return (
    <div
      ref={panelRef}
      className="teleport-overlay"
      style={{ display: 'none' }}
      aria-hidden="true"
      role="presentation"
    >
      {/* Shimmer sweep */}
      <div ref={shimmerRef} className="teleport-shimmer" />

      {/* Horizontal scan line */}
      <div ref={lineRef} className="teleport-line" />

      {/* Label */}
      <div ref={labelRef} className="teleport-label" style={{ opacity: 0 }}>
        <span className="teleport-label-prefix">→ </span>
        <span ref={routeRef}>LOADING</span>
      </div>
    </div>
  )
})

GlitchOverlay.displayName = 'GlitchOverlay'
export default GlitchOverlay
