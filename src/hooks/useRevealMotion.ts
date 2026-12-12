import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function useRevealMotion() {
  useEffect(() => {
    const media = gsap.matchMedia()

    media.add('(prefers-reduced-motion: no-preference)', () => {
      const hero = document.querySelector('[data-hero-title]')
      const heroLines = hero ? hero.querySelectorAll('[data-hero-line]') : []
      const heroMedia = document.querySelector('[data-hero-media] img')
      const meta = document.querySelectorAll('[data-hero-meta]')

      const intro = gsap.timeline({ defaults: { ease: 'power3.out' } })

      if (heroLines.length) {
        intro.from(heroLines, { yPercent: 118, duration: 1.15, stagger: 0.09 }, 0.15)
      }

      if (meta.length) {
        intro.from(meta, { autoAlpha: 0, y: 14, duration: 0.9, stagger: 0.1 }, 0.45)
      }

      if (heroMedia) {
        intro.from(heroMedia, { scale: 1.14, duration: 2.1, ease: 'power2.out' }, 0)
      }

      if (heroMedia) {
        gsap.to(heroMedia, {
          yPercent: 9,
          ease: 'none',
          scrollTrigger: {
            trigger: '[data-hero-media]',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        })
      }

      document.querySelectorAll('[data-chapter]').forEach((chapter) => {
        const frame = chapter.querySelector('[data-frame]')
        const caption = chapter.querySelectorAll('[data-caption] > *')

        if (frame) {
          gsap.from(frame, {
            clipPath: 'inset(0 0 100% 0)',
            duration: 1.15,
            ease: 'power3.out',
            scrollTrigger: { trigger: frame, start: 'top 86%' },
          })

          const image = frame.querySelector('img')
          if (image) {
            gsap.fromTo(
              image,
              { yPercent: -5 },
              {
                yPercent: 5,
                ease: 'none',
                scrollTrigger: { trigger: frame, start: 'top bottom', end: 'bottom top', scrub: true },
              },
            )
          }
        }

        if (caption.length) {
          gsap.from(caption, {
            autoAlpha: 0,
            y: 18,
            duration: 0.85,
            stagger: 0.07,
            ease: 'power2.out',
            scrollTrigger: { trigger: chapter, start: 'top 78%' },
          })
        }
      })

      document.querySelectorAll('[data-heading]').forEach((heading) => {
        gsap.from(heading, {
          autoAlpha: 0,
          y: 26,
          duration: 0.95,
          ease: 'power3.out',
          scrollTrigger: { trigger: heading, start: 'top 88%' },
        })
      })

      document.querySelectorAll('[data-reveal-group] > *').forEach((item, index) => {
        gsap.from(item, {
          autoAlpha: 0,
          y: 20,
          duration: 0.9,
          delay: index * 0.08,
          ease: 'power2.out',
          scrollTrigger: { trigger: item, start: 'top 90%' },
        })
      })
    })

    const refresh = () => ScrollTrigger.refresh()
    if (document.fonts) document.fonts.ready.then(refresh).catch(() => undefined)
    window.addEventListener('load', refresh)

    return () => {
      window.removeEventListener('load', refresh)
      media.revert()
    }
  }, [])
}
