import { photographs, photographer, series } from '../data/photographs'
import styles from './Statement.module.css'

const facts = [
  { label: 'Photographer', value: photographer.name },
  { label: 'Discipline', value: photographer.discipline },
  { label: 'Programme', value: 'GKU1033 Digital Photography & Social Media Imaging' },
  { label: 'Institution', value: 'UNIMAS · Faculty of Applied and Creative Arts' },
  { label: 'Series', value: `${series[0].title}, ${series[0].year}` },
  { label: 'Frames', value: `${photographs.length} photographs, iPhone 14 & iPhone XS Max` },
]

export function Statement() {
  return (
    <section className={styles.statement} aria-labelledby="statement-title">
      <div className={styles.inner}>
        <p className={`${styles.label} meta`}>Exhibition note</p>

        <h2 className={styles.title} id="statement-title" data-heading>
          Four photographs,
          <br />
          four principles,
          <br />
          <em>one</em> idea each.
        </h2>

        <div className={styles.copy} data-reveal-group>
          <p>
            Each frame here answers a single question. Harmony asks whether the parts agree. Variety asks whether
            they differ enough to hold attention. Contrast asks what light does to shade. Emphasis asks where the
            eye lands first.
          </p>
          <p>
            The four were made at first light, at dusk, at low tide and through the window of a moving train — with a
            phone, in the ordinary course of being somewhere.
          </p>
        </div>

        <dl className={styles.facts}>
          {facts.map((fact) => (
            <div className={styles.fact} key={fact.label}>
              <dt className="meta">{fact.label}</dt>
              <dd className={styles.value}>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
