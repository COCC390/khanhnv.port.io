import ExternalLinks from '../components/ExternalLinks.jsx'
import { showcases } from '../data/projects.js'

export default function ShowcaseSection({ showcase }) {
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
          {showcase.projects.map((project) => (
            <li className="project-card" key={project.id}>
              <article>
                {project.image && (
                  <img src={project.image} alt={project.imageAlt ?? ''} loading="lazy" />
                )}
                <h2>{project.title}</h2>
                <p>{project.summary}</p>
                <ExternalLinks links={project.links ?? []} />
              </article>
            </li>
          ))}
        </ul>
      ) : (
        <p className="empty-state">No projects published yet.</p>
      )}
    </>
  )
}
