import { photographer } from '../data/photographs'
import styles from './About.module.css'

export function About() {
  return (
    <section className={styles.about} id="about" aria-labelledby="about-title">
      <div className={styles.inner}>
        <p className={`${styles.label} meta`}>04 — About</p>

        <h2 className={styles.title} id="about-title" data-heading>
          Making pictures of weather, water and the way light falls.
        </h2>

        <div className={styles.body}>
          <p>
            {photographer.displayName} works in landscape, seascape and travel photography. He studies at the Faculty
            of Applied and Creative Arts, Universiti Malaysia Sarawak, where this series was made for GKU1033 Digital
            Photography &amp; Social Media Imaging.
          </p>
          <p>
            The photographs here were taken on two phones, in available light, at the hours when a place changes
            colour — before sunrise, at sunset, and in the flat daylight of a moving train.
          </p>

          <aside className={styles.note} aria-label="Missing biography">
            <p className={`${styles.noteLabel} meta`}>To be added</p>
            <p className={styles.noteText}>
              A longer statement, equipment list and exhibition history are not available yet; this space is reserved
              for them rather than filled with invented biography.
            </p>
          </aside>
        </div>
      </div>
    </section>
  )
}
