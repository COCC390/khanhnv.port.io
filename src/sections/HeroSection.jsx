import { useState } from 'react'
import DialogueBox from '../components/DialogueBox.jsx'
import HeroScene from '../components/HeroScene.jsx'
import InfoDialog from '../components/InfoDialog.jsx'
import Navigation from '../components/Navigation.jsx'
import SettingsDialog from '../components/SettingsDialog.jsx'

export default function HeroSection({
  mainRef, profile, firstShowcase, isStarting, isOpening, onReady, onOpeningEnd, musicSettings,
}) {
  const [activePopup, setActivePopup] = useState(null)
  const closePopup = () => setActivePopup(null)

  function handleOpeningEnd(event) {
    if (event.animationName === 'hero-tilt-down') onOpeningEnd()
  }

  return (
    <main
      className="hero"
      ref={mainRef}
      tabIndex={-1}
      aria-labelledby="home-title"
      inert={isStarting}
      data-startup-ready={isStarting ? undefined : ''}
      data-opening={isOpening ? '' : undefined}
      onAnimationEnd={handleOpeningEnd}
    >
      <div className="hero__stage">
        <HeroScene isPaused={isStarting || activePopup !== null} onReady={onReady} />
        <DialogueBox introduction={profile.introduction} />
      </div>
      <Navigation showcaseID={firstShowcase.id} onOpenPopup={setActivePopup} />
      {activePopup === 'settings' ? (
        <SettingsDialog music={musicSettings} onClose={closePopup} />
      ) : activePopup && (
        <InfoDialog content={profile[activePopup]} onClose={closePopup} />
      )}
    </main>
  )
}
