import { useEffect, useRef, useState } from 'react'
import { photographs, photographer } from '../data/photographs'
import { useScrollLock } from '../hooks/useScrollLock'
import styles from './TopRail.module.css'

const SECTIONS = [
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
]

export function TopRail() {
  const [open, setOpen] = useState(false)
  const panelRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  useScrollLock(open)

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        buttonRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    panelRef.current?.querySelector<HTMLElement>('a')?.focus()
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <header className={styles.rail}>
      <a className={styles.mark} href="#top" aria-label={`${photographer.displayName} — back to the top`}>
        {photographer.displayName}
      </a>

      <nav className={styles.nav} aria-label="Sections">
        <ol className={styles.index}>
          {photographs.map((photo) => (
            <li key={photo.id}>
              <a className={styles.indexLink} href={`#chapter-${photo.id}`}>
                <span className={styles.indexNumber}>{photo.index}</span>
                <span className={styles.indexName}>{photo.principle}</span>
              </a>
            </li>
          ))}
        </ol>
        <ul className={styles.links}>
          {SECTIONS.map((section) => (
            <li key={section.href}>
              <a className={styles.link} href={section.href}>
                {section.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <button
        ref={buttonRef}
        className={styles.toggle}
        type="button"
        aria-expanded={open}
        aria-controls="menu-panel"
        onClick={() => setOpen((value) => !value)}
      >
        <span className={styles.toggleLabel}>{open ? 'Close' : 'Index'}</span>
        <span className={styles.toggleBars} aria-hidden="true" data-open={open} />
      </button>

      <div
        id="menu-panel"
        ref={panelRef}
        className={styles.panel}
        data-open={open}
        aria-hidden={!open}
        inert={!open}
      >
        <ol className={styles.panelList}>
          {photographs.map((photo) => (
            <li key={photo.id}>
              <a className={styles.panelLink} href={`#chapter-${photo.id}`} onClick={() => setOpen(false)}>
                <span className={styles.panelNumber}>{photo.index}</span>
                <span className={styles.panelTitle}>{photo.principle}</span>
                <span className={styles.panelSub}>{photo.title}</span>
              </a>
            </li>
          ))}
        </ol>
        <div className={styles.panelFoot}>
          {SECTIONS.map((section) => (
            <a key={section.href} className={styles.panelFootLink} href={section.href} onClick={() => setOpen(false)}>
              {section.label}
            </a>
          ))}
        </div>
      </div>
    </header>
  )
}
