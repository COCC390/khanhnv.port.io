import ExternalLinks from '../components/ExternalLinks.jsx'
import { getContentAssetURL } from '../data/publicContent.js'

export default function ShowcaseSection({ showcase, showcases }) {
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
        <ul className="project-list">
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
