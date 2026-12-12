import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { useMediaQuery } from '../hooks/useMediaQuery'
import { useReducedMotion } from '../hooks/useReducedMotion'
import styles from './Cursor.module.css'

export function Cursor() {
  const ref = useRef<HTMLDivElement>(null)
  const fine = useMediaQuery('(pointer: fine)')
  const reduceMotion = useReducedMotion()
  const enabled = fine && !reduceMotion

  useEffect(() => {
    if (!enabled) return
    const node = ref.current
    if (!node) return

    gsap.set(node, { autoAlpha: 0 })
    const moveX = gsap.quickTo(node, 'x', { duration: 0.32, ease: 'power3' })
    const moveY = gsap.quickTo(node, 'y', { duration: 0.32, ease: 'power3' })
    let shown = false

    const onMove = (event: PointerEvent) => {
      moveX(event.clientX + 20)
      moveY(event.clientY + 20)

      const origin = event.target instanceof Element ? event.target.closest('[data-cursor]') : null
      const label = origin?.getAttribute('data-cursor')

      if (label) {
        if (node.textContent !== label) node.textContent = label
        if (!shown) {
          shown = true
          gsap.to(node, { autoAlpha: 1, duration: 0.24, ease: 'power2.out' })
        }
      } else if (shown) {
        shown = false
        gsap.to(node, { autoAlpha: 0, duration: 0.18, ease: 'power2.out' })
      }
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      gsap.killTweensOf(node)
    }
  }, [enabled])

  if (!enabled) return null

  return <div ref={ref} className={styles.cursor} aria-hidden="true" />
}
