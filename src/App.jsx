import { useCallback, useEffect, useRef, useState } from 'react'
import { loadPortfolioContent } from './data/publicContent.js'
import useBackgroundMusic from './data/useBackgroundMusic.js'
import CVSection from './sections/CVSection.jsx'
import HeroSection from './sections/HeroSection.jsx'
import ShowcaseSection from './sections/ShowcaseSection.jsx'

function getCurrentPage(showcases) {
  const hash = window.location.hash

  if (hash === '#cv') return 'cv'

  return showcases.find(({ id }) => hash === `#showcase/${id}`)?.id ?? 'home'
}

function Portfolio({ profile, showcases, cv }) {
  const { audioProps, settings: musicSettings } = useBackgroundMusic()
  const [page, setPage] = useState(() => getCurrentPage(showcases))
  const [phase, setPhase] = useState('loading')
  const [readyPage, setReadyPage] = useState(null)
  const mainRef = useRef(null)
  const previousPage = useRef(page)
  const showcase = showcases.find(({ id }) => id === page)
  const title = showcase?.title ?? (page === 'cv' ? 'CV' : 'Portfolio')
  const isStarting = phase === 'loading'
  const markPageReady = useCallback(() => setReadyPage(page), [page])
  const onReady = isStarting ? markPageReady : undefined

  useEffect(() => {
    function handleHashChange() {
      const nextPage = getCurrentPage(showcases)
      setPage(nextPage)

      if (nextPage !== 'home') {
        setPhase((current) => current === 'opening' ? 'ready' : current)
      }
    }

    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [showcases])

  useEffect(() => {
    if (!isStarting || readyPage !== page) return

    let isCurrent = true
    let frame
    document.fonts.load('10px "Press Start 2P"').catch(() => {}).then(() => {
      if (!isCurrent) return

      frame = requestAnimationFrame(() => {
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        setPhase(page === 'home' && !reducedMotion ? 'opening' : 'ready')
      })
    })

    return () => {
      isCurrent = false
      cancelAnimationFrame(frame)
    }
  }, [isStarting, page, readyPage])

  useEffect(() => {
    document.title = `${profile.name} | ${title}`

    if (previousPage.current !== page) {
      window.scrollTo(0, 0)
      mainRef.current.focus({ preventScroll: true })
      previousPage.current = page
    }
  }, [page, title])

  return (
    <>
      <audio {...audioProps} />
      {page === 'home' ? (
        <HeroSection
          mainRef={mainRef}
          profile={profile}
          firstShowcase={showcases[0]}
          isStarting={isStarting}
          isOpening={phase === 'opening'}
          onReady={onReady}
          onOpeningEnd={() => setPhase('ready')}
          musicSettings={musicSettings}
        />
      ) : (
        <main
          className="content-page"
          ref={mainRef}
          tabIndex={-1}
          aria-labelledby="page-title"
          inert={isStarting}
          data-startup-ready={isStarting ? undefined : ''}
        >
          <a className="home-link" href="#home">← Home</a>
          <h1 id="page-title">{title}</h1>
          {showcase ? (
            <ShowcaseSection showcase={showcase} showcases={showcases} onReady={onReady} />
          ) : (
            <CVSection name={profile.name} file={cv?.file} onReady={onReady} />
          )}
        </main>
      )}
    </>
  )
}

export default function App() {
  const [content, setContent] = useState(null)
  const [hasError, setHasError] = useState(false)

  useEffect(() => {
    const controller = new AbortController()

    loadPortfolioContent(controller.signal).then((data) => {
      if (!controller.signal.aborted) setContent(data)
    }).catch(() => {
      if (!controller.signal.aborted) setHasError(true)
    })

    return () => controller.abort()
  }, [])

  if (content) {
    return <Portfolio profile={content.profile} showcases={content.showcases} cv={content.cv} />
  }

  if (hasError) {
    return (
      <main className="content-page" data-startup-ready="">
        <p role="status">Portfolio content is unavailable.</p>
      </main>
    )
  }

  return null
}
