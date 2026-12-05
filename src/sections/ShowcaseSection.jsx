import { useEffect, useRef } from 'react'
import ExternalLinks from '../components/ExternalLinks.jsx'
import { getContentAssetURL } from '../data/publicContent.js'
import { observeImageReadiness } from '../data/startupAssets.js'

export default function ShowcaseSection({ showcase, showcases, onReady }) {
  const projectsRef = useRef(null)

  useEffect(() => {
    if (!onReady) return

    const images = [...(projectsRef.current?.querySelectorAll('img') ?? [])]
      .filter((image) => image.getBoundingClientRect().top < window.innerHeight)

    return observeImageReadiness(images, onReady)
  }, [onReady, showcase.id])

  return (
    <>
      <nav className="showcase-nav" aria-label="Showcase pages">
        {showcases.map(({ id, title }) => (
          <a key={id} href={`#showcase/${id}`} aria-current={id === showcase.id ? 'page' : undefined}>
            {title}
          </a>
        ))}
      </nav>
      {showcase.projects.length > 0 ? (
        <ul className="project-list" ref={projectsRef}>
          {showcase.projects.map((project) => {
            const imageURL = getContentAssetURL(project.image)

            return (
              <li className="project-card" key={project.id}>
                <article>
                  {imageURL && (
                    <img src={imageURL} alt={project.imageAlt ?? ''} loading="lazy" />
                  )}
                  <h2>{project.title}</h2>
                  <p>{project.summary}</p>
                  <ExternalLinks links={project.links ?? []} />
                </article>
              </li>
            )
          })}
        </ul>
      ) : (
        <p className="empty-state">No projects published yet.</p>
      )}
    </>
  )
}
