import { useCallback, useEffect, useRef, useState } from 'react'
import { asset, dimensions } from '../lib/images'
import { useFocusTrap } from '../hooks/useFocusTrap'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { useScrollLock } from '../hooks/useScrollLock'
import { photographs } from '../data/photographs'
import { stepIndex } from '../lib/viewer'
import { Photo } from './Photo'
import styles from './Viewer.module.css'

type ViewerProps = {
  openId: string
  ids: string[]
  onClose: () => void
  onChange: (id: string) => void
}

export function Viewer({ openId, ids, onClose, onChange }: ViewerProps) {
  const dialogRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const swipeStart = useRef<number | null>(null)
  const [closing, setClosing] = useState(false)
  const reduceMotion = useReducedMotion()

  const photo = photographs.find((item) => item.id === openId) ?? photographs[0]
  const index = Math.max(0, ids.indexOf(photo.id))
  const total = ids.length

  useScrollLock(true)
  useFocusTrap(dialogRef, true)

  const requestClose = useCallback(() => {
    if (closing) return
    if (reduceMotion) {
      onClose()
      return
    }
    setClosing(true)
    window.setTimeout(onClose, 260)
  }, [closing, onClose, reduceMotion])

  const step = useCallback(
    (direction: 1 | -1) => {
      if (total < 2) return
      onChange(ids[stepIndex(index, direction, total)])
    },
    [ids, index, onChange, total],
  )

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        requestClose()
      } else if (event.key === 'ArrowRight') {
        event.preventDefault()
        step(1)
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault()
        step(-1)
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [requestClose, step])

  const onPointerDown = (event: React.PointerEvent) => {
    swipeStart.current = event.clientX
  }

  const onPointerUp = (event: React.PointerEvent) => {
    if (swipeStart.current === null) return
    const delta = event.clientX - swipeStart.current
    swipeStart.current = null
    if (Math.abs(delta) > 56) step(delta < 0 ? 1 : -1)
  }

  return (
    <div
      className={styles.viewer}
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="viewer-title"
      data-closing={closing}
    >
      <div className={styles.bar}>
        <span className={`${styles.counter} meta`}>
          {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
        <span className={`${styles.principle} meta`}>{photo.principle}</span>
        <button
          type="button"
          className={`${styles.close} meta`}
          onClick={requestClose}
          aria-label="Close viewer"
        >
          <span>Close viewer</span>
          <span aria-hidden="true" className={styles.closeIcon} />
        </button>
      </div>

      <div
        className={styles.stage}
        ref={stageRef}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
      >
        <button
          type="button"
          className={`${styles.nav} ${styles.prev}`}
          onClick={() => step(-1)}
          aria-label="Previous photograph"
        >
          <span aria-hidden="true">←</span>
        </button>

        <div className={styles.frame}>
          <Photo
            id={photo.id}
            alt={photo.alt}
            sizes="(min-width: 1200px) 74vw, 94vw"
            priority
            className={styles.photo}
          />
        </div>

        <button
          type="button"
          className={`${styles.nav} ${styles.next}`}
          onClick={() => step(1)}
          aria-label="Next photograph"
        >
          <span aria-hidden="true">→</span>
        </button>
      </div>

      <div className={styles.info}>
        <div className={styles.caption}>
          <h2 className={styles.title} id="viewer-title">
            {photo.title}
          </h2>
          <p className={styles.description}>{photo.description}</p>
        </div>

        <div className={styles.thumbs} role="group" aria-label="All photographs">
          {ids.map((id) => {
            const item = photographs.find((entry) => entry.id === id)
            if (!item) return null
            const { width, height } = dimensions(id)
            return (
              <button
                key={id}
                type="button"
                className={styles.thumb}
                aria-label={`Show ${item.title}`}
                aria-current={id === photo.id}
                onClick={() => onChange(id)}
              >
                <img
                  src={asset(`images/${id}/480.jpg`)}
                  alt=""
                  width={width}
                  height={height}
                  loading="lazy"
                  decoding="async"
                />
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
