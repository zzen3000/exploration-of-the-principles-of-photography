import { useState } from 'react'
import { About } from './components/About'
import { Contact } from './components/Contact'
import { ContactSheet } from './components/ContactSheet'
import { Cursor } from './components/Cursor'
import { Footer } from './components/Footer'
import { Gallery } from './components/Gallery'
import { Hero } from './components/Hero'
import { SeriesStrip } from './components/SeriesStrip'
import { Statement } from './components/Statement'
import { TopRail } from './components/TopRail'
import { Viewer } from './components/Viewer'
import { useRevealMotion } from './hooks/useRevealMotion'

type ViewerState = { id: string; ids: string[] }

function App() {
  const [viewer, setViewer] = useState<ViewerState | null>(null)
  useRevealMotion()

  return (
    <>
      <div
        className="shell"
        data-modal={viewer ? 'true' : undefined}
        aria-hidden={viewer ? true : undefined}
        inert={viewer ? true : undefined}
      >
        <a className="skip-link" href="#photographs">
          Skip to the photographs
        </a>

        <TopRail />

        <main id="main">
          <Hero />
          <Statement />
          <SeriesStrip />
          <Gallery onOpen={(id, ids) => setViewer({ id, ids })} />
          <ContactSheet />
          <About />
          <Contact />
        </main>

        <Footer />
        <Cursor />
      </div>

      {viewer ? (
        <Viewer
          openId={viewer.id}
          ids={viewer.ids}
          onClose={() => setViewer(null)}
          onChange={(id) => setViewer((current) => (current ? { ...current, id } : current))}
        />
      ) : null}
    </>
  )
}

export default App
