import { useEffect, useRef, useState } from 'react'
import { profile } from './data/profile.js'
import { showcases } from './data/projects.js'
import CVSection from './sections/CVSection.jsx'
import HeroSection from './sections/HeroSection.jsx'
import ShowcaseSection from './sections/ShowcaseSection.jsx'

function getCurrentPage() {
  const hash = window.location.hash

  if (hash === '#cv') return 'cv'

  return showcases.find(({ id }) => hash === `#showcase/${id}`)?.id ?? 'home'
}

export default function App() {
  const [page, setPage] = useState(getCurrentPage)
  const mainRef = useRef(null)
  const previousPage = useRef(page)
  const showcase = showcases.find(({ id }) => id === page)
  const title = showcase?.title ?? (page === 'cv' ? 'CV' : 'Portfolio')

  useEffect(() => {
    function handleHashChange() {
      setPage(getCurrentPage())
    }

    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  useEffect(() => {
    document.title = `${profile.name} | ${title}`

    if (previousPage.current !== page) {
      window.scrollTo(0, 0)
      mainRef.current.focus({ preventScroll: true })
      previousPage.current = page
    }
  }, [page, title])

  if (page === 'home') {
    return <HeroSection mainRef={mainRef} />
  }

  return (
    <main className="content-page" ref={mainRef} tabIndex={-1} aria-labelledby="page-title">
      <a className="home-link" href="#home">← Home</a>
      <h1 id="page-title">{title}</h1>
      {showcase ? <ShowcaseSection showcase={showcase} /> : <CVSection />}
    </main>
  )
}
