import InfoDialog from './InfoDialog.jsx'

export default function SettingsDialog({ music, onClose }) {
  const { hasTracks, isEnabled, message, toggle } = music

  return (
    <InfoDialog title="Settings" onClose={onClose}>
      <button
        className="music-switch"
        type="button"
        role="switch"
        aria-checked={isEnabled}
        disabled={!hasTracks && !isEnabled}
        onClick={toggle}
      >
        <span>Background music</span>
        <span className="music-switch__state" aria-hidden="true">
          {isEnabled ? 'On' : 'Off'}
        </span>
      </button>
      {!hasTracks && <p>No background music has been added yet.</p>}
      {message && <p role="status">{message}</p>}
    </InfoDialog>
  )
}
