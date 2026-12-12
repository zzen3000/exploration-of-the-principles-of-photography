import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { Hero } from './components/Hero'
import { Photo } from './components/Photo'
import { photographer, series } from './data/photographs'
import { images } from './data/images.generated'

describe('Hero', () => {
  const html = renderToStaticMarkup(<Hero />)

  it('renders the photographer name as the single page heading', () => {
    const headings = html.match(/<h1/g) ?? []
    expect(headings).toHaveLength(1)

    for (const part of photographer.displayName.split(' ')) {
      expect(html).toContain(part)
    }
  })

  it('names the series and shows an accessible scroll cue', () => {
    expect(html).toContain(series[0].title)
    expect(html).toContain('Scroll')
  })
})

describe('Photo', () => {
  const html = renderToStaticMarkup(
    <Photo id="harmony" alt="A low sun reflected on wet sand." sizes="100vw" priority />,
  )

  it('offers avif, webp and jpeg sources', () => {
    expect(html).toContain('type="image/avif"')
    expect(html).toContain('type="image/webp"')
    expect(html).toContain('.jpg')
  })

  it('reserves space with intrinsic dimensions and loads eagerly when prioritised', () => {
    expect(html).toContain(`width="${images.harmony.width}"`)
    expect(html).toContain(`height="${images.harmony.height}"`)
    expect(html).toContain('loading="eager"')
    expect(html).toMatch(/fetchpriority="high"/i)
  })

  it('carries the alt text through', () => {
    expect(html).toContain('alt="A low sun reflected on wet sand."')
  })
})
