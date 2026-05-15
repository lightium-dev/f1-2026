import { createContext, useContext, useRef, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'

const TransitionContext = createContext({
  transitionTo: () => {},
  overlayRef: { current: null },
})

export function TransitionProvider({ children }) {
  const navigate = useNavigate()
  const overlayRef = useRef(null)

  const transitionTo = useCallback(
    async (path, routeName = '') => {
      // Play the glitch-in (overlay covers screen)
      if (overlayRef.current?.enter) {
        await overlayRef.current.enter(routeName)
      }
      // Switch route while hidden
      navigate(path)
      // Two frames so React can render the new page
      await new Promise((r) => requestAnimationFrame(r))
      await new Promise((r) => requestAnimationFrame(r))
      // Play the glitch-out (overlay reveals new page)
      if (overlayRef.current?.exit) {
        await overlayRef.current.exit()
      }
    },
    [navigate]
  )

  return (
    <TransitionContext.Provider value={{ transitionTo, overlayRef }}>
      {children}
    </TransitionContext.Provider>
  )
}

export const usePageTransition = () => useContext(TransitionContext)
