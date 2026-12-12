import { photographer } from '../data/photographs'
import styles from './Contact.module.css'

export function Contact() {
  return (
    <section className={styles.contact} id="contact" aria-labelledby="contact-title">
      <p className={`${styles.label} meta`}>05 — Contact</p>

      <h2 className={styles.title} id="contact-title" data-heading>
        Say hello
      </h2>

      <div className={styles.channels}>
        <a
          className={styles.channel}
          href={photographer.instagram.url}
          target="_blank"
          rel="noreferrer noopener"
        >
          <span className={`${styles.channelLabel} meta`}>Instagram</span>
          <span className={styles.channelValue}>@{photographer.instagram.handle}</span>
          <span className={styles.channelArrow} aria-hidden="true">
            ↗
          </span>
        </a>

        <div className={styles.channel} aria-disabled="true">
          <span className={`${styles.channelLabel} meta`}>Email</span>
          <span className={styles.channelValue}>To be added</span>
          <span className={`${styles.placeholder} meta`}>Not published yet</span>
        </div>
      </div>

      <p className={styles.foot}>
        {photographer.institution} · {photographer.course}
      </p>
    </section>
  )
}
