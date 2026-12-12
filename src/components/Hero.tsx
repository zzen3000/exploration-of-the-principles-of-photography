import { photographer, series } from '../data/photographs'
import { Photo } from './Photo'
import styles from './Hero.module.css'

const HERO_ID = 'variety'

export function Hero() {
  const [first, ...rest] = photographer.displayName.split(' ')

  return (
    <section className={styles.hero} id="top" aria-label="Introduction">
      <div className={styles.media} data-hero-media>
        <Photo
          id={HERO_ID}
          alt="A wide view of a rock-strewn beach at sunset, the sky filled with red and orange cloud above a breaking sea."
          sizes="100vw"
          priority
          fill
          className={styles.photo}
        />
      </div>

      <div className={styles.scrim} aria-hidden="true" />

      <div className={styles.content}>
        <p className={styles.eyebrow} data-hero-meta>
          <span>{series[0].year}</span>
          <span aria-hidden="true">·</span>
          <span>Four photographs</span>
        </p>

        <h1 className={styles.title} data-hero-title>
          <span className={styles.line}>
            <span className={styles.lineInner} data-hero-line>
              {first}
            </span>
          </span>
          <span className={styles.line}>
            <span className={styles.lineInner} data-hero-line>
              {rest.join(' ')}
            </span>
          </span>
        </h1>

        <p className={styles.subtitle} data-hero-meta>
          {series[0].title}
        </p>
      </div>

      <div className={styles.foot} data-hero-meta>
        <span className="meta">Scroll</span>
        <span className={styles.scrollLine} aria-hidden="true" />
      </div>
    </section>
  )
}
