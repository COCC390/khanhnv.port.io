import { useCallback, useEffect, useRef, useState } from 'react'
import trackPaths from 'virtual:background-music'
import { getContentAssetURL } from './publicContent.js'

const trackURLs = trackPaths.map(getContentAssetURL).filter(Boolean)
const musicPreferenceKey = 'khanhnv-portfolio:background-music'
const playbackError = 'Background music could not be played. Turn it off and back on to retry.'

function readMusicPreference() {
  try {
    return window.localStorage.getItem(musicPreferenceKey) === 'on'
  } catch {
    return false
  }
}

function saveMusicPreference(isEnabled) {
  try {
    window.localStorage.setItem(musicPreferenceKey, isEnabled ? 'on' : 'off')
  } catch {
    // The switch still works for this visit if storage is unavailable.
  }
}

export default function useBackgroundMusic() {
  const [isEnabled, setIsEnabled] = useState(readMusicPreference)
  const [message, setMessage] = useState('')
  const audioRef = useRef(null)
  const playback = useRef({ trackIndex: 0, attempt: 0, isEnabled, waitsForClick: false })

  const play = useCallback((trackIndex) => {
    const audio = audioRef.current
    const current = playback.current
    const attempt = ++current.attempt
    current.trackIndex = trackIndex
    current.waitsForClick = false
    setMessage('')

    const trackURL = trackURLs[trackIndex]
    if (audio.src !== trackURL || audio.error) audio.src = trackURL

    audio.play().catch((error) => {
      if (current.attempt !== attempt) return

      current.waitsForClick = error.name === 'NotAllowedError'
      setMessage(current.waitsForClick ? 'Click or tap the page to start playback.' : playbackError)
    })
  }, [])

  useEffect(() => {
    if (!trackURLs.length) return

    const audio = audioRef.current
    const current = playback.current
    function resumeOnClick(event) {
      if (event.isTrusted && current.isEnabled && current.waitsForClick) play(current.trackIndex)
    }

    window.addEventListener('click', resumeOnClick)
    if (current.isEnabled) play(current.trackIndex)

    return () => {
      current.attempt += 1
      audio.pause()
      window.removeEventListener('click', resumeOnClick)
    }
  }, [play])

  function toggle() {
    const current = playback.current
    const nextIsEnabled = !current.isEnabled
    if (nextIsEnabled && !trackURLs.length) return

    current.isEnabled = nextIsEnabled
    setIsEnabled(nextIsEnabled)
    saveMusicPreference(nextIsEnabled)

    if (nextIsEnabled) {
      play(current.trackIndex)
    } else {
      current.attempt += 1
      current.waitsForClick = false
      audioRef.current.pause()
      setMessage('')
    }
  }

  function handleEnded(event) {
    const current = playback.current
    if (current.isEnabled && event.currentTarget.ended && trackURLs.length > 1) {
      play((current.trackIndex + 1) % trackURLs.length)
    }
  }

  function handleError(event) {
    const current = playback.current
    if (!current.isEnabled || !event.currentTarget.error) return

    current.attempt += 1
    current.waitsForClick = false
    setMessage(playbackError)
  }

  return {
    audioProps: {
      ref: audioRef,
      loop: trackURLs.length === 1,
      preload: 'none',
      onEnded: handleEnded,
      onError: handleError,
    },
    settings: { hasTracks: trackURLs.length > 0, isEnabled, message, toggle },
  }
}
