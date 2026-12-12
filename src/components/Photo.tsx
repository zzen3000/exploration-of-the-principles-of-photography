import { dimensions, fallbackSrc, placeholder, srcSet } from '../lib/images'
import styles from './Photo.module.css'

type PhotoProps = {
  id: string
  alt: string
  sizes: string
  priority?: boolean
  fill?: boolean
  className?: string
}

export function Photo({ id, alt, sizes, priority = false, fill = false, className }: PhotoProps) {
  const { width, height } = dimensions(id)

  return (
    <div
      className={[styles.frame, className].filter(Boolean).join(' ')}
      style={
        fill
          ? { backgroundColor: placeholder(id) }
          : { backgroundColor: placeholder(id), aspectRatio: `${width} / ${height}` }
      }
    >
      <picture>
        <source type="image/avif" srcSet={srcSet(id, 'avif')} sizes={sizes} />
        <source type="image/webp" srcSet={srcSet(id, 'webp')} sizes={sizes} />
        <img
          className={styles.image}
          src={fallbackSrc(id)}
          srcSet={srcSet(id, 'jpg')}
          sizes={sizes}
          alt={alt}
          width={width}
          height={height}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          fetchPriority={priority ? 'high' : 'auto'}
        />
      </picture>
    </div>
  )
}
