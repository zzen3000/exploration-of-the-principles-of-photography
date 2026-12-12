import { useEffect, useMemo, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { categories, photographs, type Category, type Photograph } from '../data/photographs'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { Photo } from './Photo'
import styles from './Gallery.module.css'

type Filter = 'All' | Category

const LAYOUT: Record<string, { column: string; offset: string }> = {
  harmony: { column: '1 / 8', offset: '0' },
  variety: { column: '6 / 13', offset: 'clamp(40px, 7vw, 120px)' },
  contrast: { column: '2 / 9', offset: '0' },
  emphasis: { column: '7 / 13', offset: 'clamp(24px, 5vw, 88px)' },
}

const EXPOSURE: Array<{ key: keyof Photograph['exif']; label: string }> = [
  { key: 'camera', label: 'Camera' },
  { key: 'lens', label: 'Lens' },
  { key: 'aperture', label: 'Aperture' },
  { key: 'shutter', label: 'Shutter' },
  { key: 'iso', label: 'ISO' },
  { key: 'focal', label: 'Focal length' },
  { key: 'date', label: 'Captured' },
]

type GalleryProps = {
  onOpen: (id: string, ids: string[]) => void
}

export function Gallery({ onOpen }: GalleryProps) {
  const [filter, setFilter] = useState<Filter>('All')
  const listRef = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()

  const visible = useMemo(
    () => (filter === 'All' ? photographs : photographs.filter((photo) => photo.category === filter)),
    [filter],
  )

  useEffect(() => {
    const node = listRef.current
    if (!node) return
    gsap.set(node.querySelectorAll('[data-frame], [data-caption] > *'), { clearProps: 'all' })
    ScrollTrigger.refresh()
  }, [filter])

  const changeFilter = (next: Filter) => {
    setFilter(next)
    if (reduceMotion || !listRef.current) return
    gsap.fromTo(
      listRef.current.querySelectorAll('[data-chapter]'),
      { autoAlpha: 0, y: 24 },
      { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.08, ease: 'power3.out', overwrite: true },
    )
  }

  return (
    <section className={styles.gallery} id="photographs" aria-labelledby="gallery-title">
      <div className={styles.head}>
        <h2 className={styles.heading} id="gallery-title" data-heading>
          The photographs
        </h2>
        <p className={styles.count} aria-live="polite">
          <span className="meta">
            {String(visible.length).padStart(2, '0')} of {String(photographs.length).padStart(2, '0')}
          </span>
        </p>
      </div>

      <div className={styles.filters} role="group" aria-label="Filter photographs by category">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className={styles.filter}
            aria-pressed={filter === category}
            onClick={() => changeFilter(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className={styles.list} ref={listRef}>
        {visible.map((photo) => (
          <article
            key={photo.id}
            id={`chapter-${photo.id}`}
            className={styles.chapter}
            data-chapter
            style={
              {
                '--column': LAYOUT[photo.id]?.column ?? '1 / 13',
                '--offset': LAYOUT[photo.id]?.offset ?? '0',
              } as React.CSSProperties
            }
          >
            <div className={styles.chapterHead}>
              <span className={`${styles.index} meta`}>{photo.index}</span>
              <button
                type="button"
                className={`${styles.principle} ${styles.principleOpen} meta`}
                aria-label={`Open ${photo.principle} at full size`}
                onClick={() => onOpen(photo.id, visible.map((item) => item.id))}
              >
                {photo.principle}
              </button>
            </div>

            <button
              type="button"
              className={styles.open}
              data-frame
              data-cursor="View"
              aria-label={`Open ${photo.title} at full size`}
              onClick={() => onOpen(photo.id, visible.map((item) => item.id))}
            >
              <Photo
                id={photo.id}
                alt={photo.alt}
                sizes="(min-width: 1100px) 52vw, (min-width: 700px) 74vw, 92vw"
                className={styles.photo}
              />
              <span className={styles.cue} aria-hidden="true">
                <span className={styles.cueText}>View</span>
              </span>
            </button>

            <div className={styles.caption} data-caption>
              <h3 className={styles.title}>{photo.title}</h3>
              <p className={styles.description}>{photo.description}</p>

              <ul className={styles.exif}>
                {EXPOSURE.map(({ key, label }) => {
                  const value = photo.exif[key]
                  if (!value) return null
                  return (
                    <li className={styles.exifItem} key={key}>
                      <span className="visually-hidden">{label}: </span>
                      {value}
                    </li>
                  )
                })}
                {photo.exif.exposure ? (
                  <li className={styles.exifItem}>
                    <span className="visually-hidden">Exposure compensation: </span>
                    {photo.exif.exposure}
                  </li>
                ) : null}
                {photo.location ? (
                  <li className={styles.exifItem}>
                    <span className="visually-hidden">Location: </span>
                    {photo.location}
                  </li>
                ) : null}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
