import { describe, expect, it } from 'vitest'
import { asset, dimensions, fallbackSrc, srcSet } from './images'
import { images } from '../data/images.generated'

describe('asset', () => {
  it('prefixes the base path exactly once', () => {
    expect(asset('images/harmony/480.jpg')).toBe('/images/harmony/480.jpg')
    expect(asset('/images/harmony/480.jpg')).toBe('/images/harmony/480.jpg')
  })
})

describe('srcSet', () => {
  it('lists one candidate per generated width, with pixel widths', () => {
    const source = srcSet('harmony', 'avif')
    const candidates = source.split(', ')
    expect(candidates).toHaveLength(images.harmony.widths.length)
    expect(candidates[0]).toMatch(/^\/images\/harmony\/480\.avif \d+w$/)
  })

  it('reports the rendered width, not the long edge, for portrait frames', () => {
    const ratio = images.harmony.ratio
    const [first] = srcSet('harmony', 'webp').split(', ')
    const width = Number(first.split(' ')[1].replace('w', ''))
    expect(width).toBe(Math.round(ratio * images.harmony.widths[0]))
    expect(width).toBeLessThan(images.harmony.widths[0])
  })

  it('uses the full width for landscape frames', () => {
    const [first] = srcSet('variety', 'jpg').split(', ')
    const width = Number(first.split(' ')[1].replace('w', ''))
    expect(width).toBe(images.variety.widths[0])
  })
})

describe('fallbackSrc and dimensions', () => {
  it('points at the largest jpeg', () => {
    expect(fallbackSrc('contrast')).toMatch(/^\/images\/contrast\/2400\.jpg$/)
  })

  it('returns intrinsic dimensions for width and height attributes', () => {
    const { width, height } = dimensions('variety')
    expect(width).toBeGreaterThan(height)
    expect(width).toBe(images.variety.width)
  })
})
