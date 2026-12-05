import { cv } from '../data/cv.js'
import { profile } from '../data/profile.js'

export default function CVSection() {
  return (
    <div className="cv">
      <p className="cv__name">{profile.name}</p>
      {cv.summary && <p>{cv.summary}</p>}
      {cv.sections.map(({ title, entries }) => (
        <section className="cv__section" key={title}>
          <h2>{title}</h2>
          {entries.map(({ title: entryTitle, detail, description }) => (
            <article key={`${entryTitle}-${detail}`}>
              <h3>{entryTitle}</h3>
              {detail && <p>{detail}</p>}
              {description && <p>{description}</p>}
            </article>
          ))}
        </section>
      ))}
    </div>
  )
}
