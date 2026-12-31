import { useEffect, useRef, useState } from 'react'
import ExternalLinks from '../components/ExternalLinks.jsx'
import { getContentAssetURL } from '../data/publicContent.js'
import { observeImageReadiness } from '../data/startupAssets.js'

export default function ShowcaseSection({ showcase, showcases, onReady }) {
  const projectsRef = useRef(null)
  const [development, setDevelopment] = useState('solo')
  const isUnity = showcase.id === 'unity'
  const projects = isUnity
    ? showcase.projects.filter((project) => (
      (project.development === 'team' ? 'team' : 'solo') === development
    ))
    : showcase.projects

  useEffect(() => {
    if (!onReady) return

    const images = [...(projectsRef.current?.querySelectorAll('img') ?? [])]
      .filter((image) => image.getBoundingClientRect().top < window.innerHeight)

    return observeImageReadiness(images, onReady)
  }, [onReady, showcase.id, development])

  return (
    <>
      <nav className="showcase-nav" aria-label="Showcase pages">
        {showcases.map(({ id, title }) => (
          <a key={id} href={`#showcase/${id}`} aria-current={id === showcase.id ? 'page' : undefined}>
            {title}
          </a>
        ))}
      </nav>
      {isUnity && (
        <div className="game-filter" role="group" aria-label="Development team size">
          {['solo', 'team'].map((group) => (
            <button
              key={group}
              type="button"
              aria-pressed={development === group}
              onClick={() => setDevelopment(group)}
            >
              {group === 'solo' ? 'Solo' : 'Team'}
            </button>
          ))}
        </div>
      )}
      {projects.length > 0 ? (
        <ul className="project-list" ref={projectsRef}>
          {projects.map((project) => {
            const iconURL = getContentAssetURL(project.icon)
            const contributions = Array.isArray(project.contributions)
              ? project.contributions.filter((text) => typeof text === 'string' && text.trim())
              : []
            const images = [
              { src: project.image, alt: project.imageAlt },
              ...(Array.isArray(project.images) ? project.images : []),
            ].map((image) => ({
              url: getContentAssetURL(image?.src),
              alt: typeof image?.alt === 'string' ? image.alt : '',
            })).filter(({ url }) => url)

            return (
              <li className="project-card" key={project.id}>
                <article>
                  <header className="project-card__header">
                    {iconURL && (
                      <img
                        className="project-card__icon"
                        src={iconURL}
                        alt=""
                        width="52"
                        height="52"
                        loading="lazy"
                      />
                    )}
                    <h2>{project.title}</h2>
                  </header>
                  <p>{project.summary}</p>
                  {contributions.length > 0 && (
                    <div className="project-card__contributions">
                      <h3>My Contributions</h3>
                      <ul>
                        {contributions.map((text, index) => (
                          <li key={`${index}-${text}`}>{text}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  <ExternalLinks links={project.links ?? []} />
                  {images.length > 0 && (
                    <ul className="project-card__gallery">
                      {images.map(({ url, alt }, index) => (
                        <li key={`${url}-${index}`}>
                          <img className="project-card__image" src={url} alt={alt} loading="lazy" />
                        </li>
                      ))}
                    </ul>
                  )}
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
