import { useState } from 'react'
import DialogueBox from '../components/DialogueBox.jsx'
import HeroScene from '../components/HeroScene.jsx'
import InfoDialog from '../components/InfoDialog.jsx'
import Navigation from '../components/Navigation.jsx'

export default function HeroSection({ mainRef, profile, firstShowcase }) {
  const [activePopup, setActivePopup] = useState(null)

  return (
    <main className="hero" ref={mainRef} tabIndex={-1} aria-labelledby="home-title">
      <div className="hero__stage">
        <HeroScene isPaused={activePopup !== null} />
        <DialogueBox introduction={profile.introduction} />
      </div>
      <Navigation showcaseID={firstShowcase.id} onOpenPopup={setActivePopup} />
      {activePopup && (
        <InfoDialog content={profile[activePopup]} onClose={() => setActivePopup(null)} />
      )}
    </main>
  )
}
