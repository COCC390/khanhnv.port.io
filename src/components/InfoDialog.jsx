import { useLayoutEffect, useRef } from 'react'
import ExternalLinks from './ExternalLinks.jsx'

export default function InfoDialog({ content, title = content?.title, children, onClose }) {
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
          <h2 id="popup-title">{title}</h2>
          <form method="dialog">
            <button className="dialog-close" type="submit" ref={closeButtonRef}>Close</button>
          </form>
        </header>
        {content && (
          <>
            {content.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <ExternalLinks links={content.links} />
          </>
        )}
        {children}
      </div>
    </dialog>
  )
}
