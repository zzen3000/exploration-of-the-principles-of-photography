import { photographs, series } from '../data/photographs'
import { Photo } from './Photo'
import styles from './SeriesStrip.module.css'

export function SeriesStrip() {
  const current = series[0]

  return (
    <section className={styles.series} id="series" aria-labelledby="series-title">
      <div className={styles.copy}>
        <p className={`${styles.label} meta`}>Series 01 — {current.year}</p>

        <h2 className={styles.title} id="series-title" data-heading>
          {current.title}
        </h2>

        <p className={styles.summary}>{current.summary}</p>

        <dl className={styles.stats}>
          <div>
            <dt className="meta">Frames</dt>
            <dd>0{photographs.length}</dd>
          </div>
          <div>
            <dt className="meta">Made with</dt>
            <dd>iPhone 14 · iPhone XS Max</dd>
          </div>
          <div>
            <dt className="meta">Light</dt>
            <dd>Available light only</dd>
          </div>
        </dl>

        <a className={styles.enter} href="#photographs">
          Enter the series
          <span aria-hidden="true" className={styles.arrow}>
            ↓
          </span>
        </a>
      </div>

      <div className={styles.cover} data-frame>
        <Photo
          id={current.cover === 'variety' ? 'contrast' : current.cover}
          alt="A warm, dimly lit train interior with a bright window framing a city skyline."
          sizes="(min-width: 900px) 38vw, 88vw"
          className={styles.coverPhoto}
        />
        <p className={`${styles.coverMeta} meta`}>
          Fig. 03 — Contrast
        </p>
      </div>
    </section>
  )
}
