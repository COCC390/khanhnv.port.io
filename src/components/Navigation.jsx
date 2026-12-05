import { showcases } from '../data/projects.js'

const menuItems = [
  { label: 'Portfolio / Showcase', href: `#showcase/${showcases[0].id}` },
  { label: 'CV', href: '#cv' },
  { label: 'About me', popup: 'about' },
  { label: 'Contact', popup: 'contact' },
]

export default function Navigation({ onOpenPopup }) {
  return (
    <nav className="hero-menu" aria-label="Portfolio menu">
      <ul>
        {menuItems.map(({ label, href, popup }, index) => {
          const contents = (
            <>
              <span className="menu-item__index" aria-hidden="true">0{index + 1}</span>
              <span>{label}</span>
              <span className="menu-item__cursor" aria-hidden="true" />
            </>
          )

          return (
            <li key={label}>
              {href ? (
                <a className="menu-item" href={href}>
                  {contents}
                </a>
              ) : (
                <button
                  className="menu-item"
                  type="button"
                  aria-haspopup="dialog"
                  onClick={() => onOpenPopup(popup)}
                >
                  {contents}
                </button>
              )}
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
