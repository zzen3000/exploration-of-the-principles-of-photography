import { useEffect, useRef, useState, lazy, Suspense } from 'react'
import { photographs } from '../data/photographs'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { useMediaQuery } from '../hooks/useMediaQuery'
import { dimensions } from '../lib/images'
import styles from './ContactSheet.module.css'

const ContactSheet3D = lazy(() => import('./ContactSheet3D'))

function supportsWebGL() {
  try {
    const canvas = document.createElement('canvas')
    return Boolean(window.WebGLRenderingContext && (canvas.getContext('webgl') || canvas.getContext('webgl2')))
  } catch {
    return false
  }
}

export function ContactSheet() {
  const sectionRef = useRef<HTMLElement>(null)
  const [near, setNear] = useState(false)
  const [ready, setReady] = useState(false)
  const [webgl] = useState(() => typeof window !== 'undefined' && supportsWebGL())
  const reduceMotion = useReducedMotion()
  const wide = useMediaQuery('(min-width: 900px)')

  useEffect(() => {
    const node = sectionRef.current
    if (!node || !wide) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setNear(true)
          observer.disconnect()
        }
      },
      { rootMargin: '300px' },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [wide])

  const interactive = wide && webgl && !reduceMotion && near

  return (
    <section className={styles.sheet} id="contact-sheet" ref={sectionRef} aria-labelledby="sheet-title">
      <div className={styles.head}>
        <p className={`${styles.label} meta`}>Contact sheet</p>
        <h2 className={styles.title} id="sheet-title" data-heading>
          Four frames on a table
        </h2>
        <p className={styles.note}>
          {!interactive
            ? 'A flat sheet — the four frames laid out side by side.'
            : ready
              ? 'Interactive sheet — move the pointer to look across it.'
              : 'Preparing the sheet…'}
        </p>
      </div>

      <div className={styles.stage} data-interactive={interactive}>
        {interactive ? (
          <Suspense fallback={<StaticSheet />}>
            <ContactSheet3D onReady={() => setReady(true)} />
          </Suspense>
        ) : (
          <StaticSheet />
        )}
      </div>
    </section>
  )
}

function StaticSheet() {
  return (
    <ul className={styles.static}>
      {photographs.map((photo) => {
        const { width, height } = dimensions(photo.id)
        return (
          <li key={photo.id} className={styles.staticItem}>
            <img
              src={`${import.meta.env.BASE_URL}images/${photo.id}/480.jpg`}
              alt={photo.alt}
              width={width}
              height={height}
              loading="lazy"
              decoding="async"
            />
            <span className={`${styles.staticCaption} meta`}>
              {photo.index} · {photo.principle}
            </span>
          </li>
        )
      })}
    </ul>
  )
}
