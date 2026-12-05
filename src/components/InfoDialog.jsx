import { useLayoutEffect, useRef } from 'react'
import ExternalLinks from './ExternalLinks.jsx'

export default function InfoDialog({ content, onClose }) {
  const dialogRef = useRef(null)
  const closeButtonRef = useRef(null)

  useLayoutEffect(() => {
    const dialog = dialogRef.current

    if (!dialog.open) {
      dialog.showModal()
      closeButtonRef.current.focus()
    }
  }, [])

  function handleBackdropClick(event) {
    if (event.target === event.currentTarget) dialogRef.current.close()
  }

  return (
    <dialog
      className="info-dialog"
      aria-labelledby="popup-title"
      ref={dialogRef}
      onClose={onClose}
      onClick={handleBackdropClick}
    >
      <div className="info-dialog__content">
        <header className="info-dialog__header">
          <h2 id="popup-title">{content.title}</h2>
          <form method="dialog">
            <button className="dialog-close" type="submit" ref={closeButtonRef}>Close</button>
          </form>
        </header>
        {content.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        <ExternalLinks links={content.links} />
      </div>
    </dialog>
  )
}
