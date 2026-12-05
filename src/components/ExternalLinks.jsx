function getLinkURL(value) {
  if (typeof value !== 'string') return null

  try {
    const URLObject = new URL(value)
    if (URLObject.protocol === 'https:' && !URLObject.username && !URLObject.password) {
      return URLObject.href
    }

    if (URLObject.protocol === 'mailto:' && /^[^@\s]+@[^@\s]+$/.test(URLObject.pathname)) {
      return URLObject.href
    }
  } catch {
    return null
  }

  return null
}

export default function ExternalLinks({ links }) {
  const validLinks = links
    .map(({ label, url }) => ({ label, href: getLinkURL(url) }))
    .filter(({ label, href }) => label && href)

  if (validLinks.length === 0) return null

  return (
    <ul className="external-links">
      {validLinks.map(({ label, href }) => (
        <li key={href}><a href={href}>{label}</a></li>
      ))}
    </ul>
  )
}
