import gsap from 'gsap'

const SCRAMBLE_CHARS = 'ﾊﾐﾋｰｳｼﾅﾓﾆｻ0123456789ABCDEF@#$%'

/**
 * Scramble text animation — mimics GSAP ScrambleTextPlugin
 * Progressively reveals the target text while showing random characters
 */
export function scrambleText(elementOrSelector, targetText, options = {}) {
  const element = typeof elementOrSelector === 'string' 
    ? document.querySelector(elementOrSelector) 
    : elementOrSelector

  if (!element) return gsap.to({}, { duration: 0.1 }) // Silent fail if element missing

  const {
    duration = 2.5,
    speed = 0.3,
    chars = SCRAMBLE_CHARS,
    delay = 0,
    ease = 'none',
  } = options

  const length = targetText.length
  const obj = { progress: 0 }

  return gsap.to(obj, {
    progress: 1,
    duration,
    delay,
    ease,
    onUpdate() {
      const p = obj.progress
      const revealed = Math.floor(p * length)
      let result = ''

      for (let i = 0; i < length; i++) {
        if (i < revealed) {
          result += targetText[i]
        } else if (i < revealed + 3) {
          result += chars[Math.floor(Math.random() * chars.length)]
        } else {
          result += targetText[i] === ' ' ? ' ' : chars[Math.floor(Math.random() * chars.length)]
        }
      }

      element.textContent = result
    },
    onComplete() {
      element.textContent = targetText
    },
  })
}

/**
 * Apply scramble to multiple elements with stagger
 */
export function scrambleElements(selector, options = {}) {
  const { stagger = 0.3, ...rest } = options
  const elements = document.querySelectorAll(selector)

  elements.forEach((el, i) => {
    const text = el.getAttribute('data-scramble') || el.textContent
    el.textContent = ''
    scrambleText(el, text, { ...rest, delay: i * stagger })
  })
}
