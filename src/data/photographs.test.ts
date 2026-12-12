import { describe, expect, it } from 'vitest'
import { categories, photographs, photographer, series } from './photographs'
import { images } from './images.generated'

const luminance = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
  const channel = (value: number) =>
    value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b)
}

describe('photographs', () => {
  it('holds the four supplied frames in order', () => {
    expect(photographs).toHaveLength(4)
    expect(photographs.map((photo) => photo.index)).toEqual(['01', '02', '03', '04'])
  })

  it('uses unique ids that match the generated image manifest', () => {
    const ids = photographs.map((photo) => photo.id)
    expect(new Set(ids).size).toBe(ids.length)

    for (const id of ids) {
      expect(images[id]).toBeDefined()
      expect(images[id].width).toBeGreaterThan(0)
      expect(images[id].widths.length).toBe(4)
    }
  })

  it('gives every frame a title, alt text and a supplied description', () => {
    for (const photo of photographs) {
      expect(photo.title.trim().length).toBeGreaterThan(2)
      expect(photo.alt.trim().length).toBeGreaterThan(30)
      expect(photo.description.trim().length).toBeGreaterThan(120)
      expect(photo.description).toContain('This photograph demonstrates the principle')
    }
  })

  it('covers all four principles once', () => {
    expect(photographs.map((photo) => photo.principle)).toEqual([
      'Harmony',
      'Variety',
      'Contrast',
      'Emphasis',
    ])
  })

  it('offers a filter for every category in use', () => {
    const used = new Set(photographs.map((photo) => photo.category))
    for (const category of used) {
      expect(categories).toContain(category)
    }
    expect(categories[0]).toBe('All')
  })

  it('keeps EXIF values present for the metadata strip', () => {
    for (const photo of photographs) {
      expect(photo.exif.camera).toContain('iPhone')
      expect(photo.exif.aperture).toMatch(/^f\/\d/)
      expect(photo.exif.shutter).toMatch(/s$/)
      expect(photo.exif.iso).toBeGreaterThan(0)
    }
  })
})

describe('series and photographer', () => {
  it('lists every photograph in the single series', () => {
    expect(series).toHaveLength(1)
    expect(series[0].photographIds).toEqual(photographs.map((photo) => photo.id))
  })

  it('keeps the contact channels honest', () => {
    expect(photographer.instagram.url).toContain('instagram.com')
    expect(photographer.name).toContain('Syazmi')
  })
})

describe('image placeholders', () => {
  it('are dark enough to sit behind a dark page', () => {
    for (const photo of photographs) {
      const placeholder = images[photo.id].placeholder
      expect(placeholder).toMatch(/^#[0-9a-f]{6}$/)
      expect(luminance(placeholder)).toBeLessThan(0.12)
    }
  })
})
