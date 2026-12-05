const contentDirectory = new URL(`${import.meta.env.BASE_URL}content/`, window.location.origin)

export function getContentAssetURL(path) {
  if (typeof path !== 'string' || !path.trim()) return null

  try {
    const url = new URL(path, contentDirectory)
    return url.origin === contentDirectory.origin && url.pathname.startsWith(contentDirectory.pathname)
      ? url.href
      : null
  } catch {
    return null
  }
}

const isText = (value) => typeof value === 'string'
const isTextList = (value) => Array.isArray(value) && value.every(isText)
const isLinkList = (value) => Array.isArray(value) && value.every((link) => (
  isText(link?.label) && isText(link.url)
))

function isPopup(popup) {
  return isText(popup?.title) && isTextList(popup.paragraphs) && isLinkList(popup.links)
}

function isShowcase(showcase) {
  return isText(showcase?.id) && /^[a-z0-9-]+$/.test(showcase.id) && isText(showcase.title) &&
    Array.isArray(showcase.projects) && showcase.projects.every((project) => (
      isText(project?.id) && isText(project.title) && isText(project.summary) &&
      (project.links === undefined || isLinkList(project.links))
    ))
}

export async function loadPortfolioContent(signal) {
  const response = await fetch(new URL('portfolio.json', contentDirectory), {
    cache: 'no-cache',
    signal,
  })

  if (!response.ok) throw new Error('Could not load portfolio.json')

  const content = await response.json()
  const { profile, showcases } = content

  if (!isText(profile?.name) || !isText(profile.introduction?.greeting) ||
      !isTextList(profile.introduction.lines) || !isPopup(profile.about) ||
      !isPopup(profile.contact) || !Array.isArray(showcases) || !showcases.length ||
      !showcases.every(isShowcase)) {
    throw new Error('Invalid portfolio.json')
  }

  return content
}
