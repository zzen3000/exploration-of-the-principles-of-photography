import { photographer, series } from '../data/photographs'
import styles from './Footer.module.css'

const YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p className={styles.mark}>{photographer.displayName}</p>

        <p className={`${styles.colophon} meta`}>
          {series[0].title} · {YEAR}
        </p>

        <p className={`${styles.build} meta`}>
          React · GSAP · Three.js — photographs © {photographer.displayName}
        </p>

        <a className={`${styles.top} meta`} href="#top">
          Back to top ↑
        </a>
      </div>
    </footer>
  )
}
