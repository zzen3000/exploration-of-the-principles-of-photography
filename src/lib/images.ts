import { images } from '../data/images.generated'

export const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`

export type Format = 'avif' | 'webp' | 'jpg'

const pixelWidth = (id: string, longEdge: number) => {
  const meta = images[id]
  return meta.ratio < 1 ? Math.round(meta.ratio * longEdge) : longEdge
}

export function srcSet(id: string, format: Format): string {
  return images[id].widths
    .map((edge) => `${asset(`images/${id}/${edge}.${format}`)} ${pixelWidth(id, edge)}w`)
    .join(', ')
}

export function fallbackSrc(id: string): string {
  const meta = images[id]
  const edge = meta.widths[meta.widths.length - 1]
  return asset(`images/${id}/${edge}.jpg`)
}

export function placeholder(id: string): string {
  return images[id].placeholder
}

export function dimensions(id: string) {
  return { width: images[id].width, height: images[id].height }
}
