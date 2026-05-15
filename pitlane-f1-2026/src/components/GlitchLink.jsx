import { useLocation } from 'react-router-dom'
import { usePageTransition } from '../context/TransitionContext'

/**
 * Drop-in replacement for NavLink that plays the glitch transition before navigating.
 */
export default function GlitchLink({
  to,
  children,
  className,
  end = false,
  routeLabel = '',
  style,
}) {
  const { transitionTo } = usePageTransition()
  const location = useLocation()

  const isActive = end
    ? location.pathname === to
    : location.pathname === to || location.pathname.startsWith(to + '/')

  const computedClass =
    typeof className === 'function'
      ? className({ isActive })
      : [className, isActive ? 'active' : ''].filter(Boolean).join(' ')

  const handleClick = (e) => {
    e.preventDefault()
    if (location.pathname !== to) {
      transitionTo(to, routeLabel)
    }
  }

  return (
    <a href={to} className={computedClass} style={style} onClick={handleClick}>
      {children}
    </a>
  )
}
