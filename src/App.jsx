import { useEffect, useRef, useState } from 'react'
import { loadPortfolioContent } from './data/publicContent.js'
import CVSection from './sections/CVSection.jsx'
import HeroSection from './sections/HeroSection.jsx'
import ShowcaseSection from './sections/ShowcaseSection.jsx'

function getCurrentPage(showcases) {
  const hash = window.location.hash

  if (hash === '#cv') return 'cv'

  return showcases.find(({ id }) => hash === `#showcase/${id}`)?.id ?? 'home'
}

function Portfolio({ profile, showcases, cv }) {
  const [page, setPage] = useState(() => getCurrentPage(showcases))
  const mainRef = useRef(null)
  const previousPage = useRef(page)
  const showcase = showcases.find(({ id }) => id === page)
  const title = showcase?.title ?? (page === 'cv' ? 'CV' : 'Portfolio')

  useEffect(() => {
    function handleHashChange() {
      setPage(getCurrentPage(showcases))
    }

    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [showcases])

  useEffect(() => {
    document.title = `${profile.name} | ${title}`

    if (previousPage.current !== page) {
      window.scrollTo(0, 0)
      mainRef.current.focus({ preventScroll: true })
      previousPage.current = page
    }
  }, [page, title])

  if (page === 'home') {
    return <HeroSection mainRef={mainRef} profile={profile} firstShowcase={showcases[0]} />
  }

  return (
    <main className="content-page" ref={mainRef} tabIndex={-1} aria-labelledby="page-title">
      <a className="home-link" href="#home">← Home</a>
      <h1 id="page-title">{title}</h1>
      {showcase ? (
        <ShowcaseSection showcase={showcase} showcases={showcases} />
      ) : (
        <CVSection name={profile.name} file={cv?.file} />
      )}
    </main>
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

  return (
    <main className="content-page">
      <p role="status">{hasError ? 'Portfolio content is unavailable.' : 'Loading portfolio…'}</p>
    </main>
  )
}
