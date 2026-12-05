import { useEffect, useRef } from 'react'
import duskSceneBase from '../assets/dusk-scene-base.png'
import khanhCharacter from '../assets/khanh-character.png'
import { mountGrassMotion } from './grassMotion.js'
import { observeImageReadiness } from '../data/startupAssets.js'
import './HeroScene.css'

const smokeDelays = [0, -1.2, -2.4, -3.6]

const mothFlights = [
  {
    path: 'M 206 488 C 199 477 239 449 264 458 S 270 487 287 474 S 291 438 274 435',
    duration: 8.7,
    delay: -1.3,
  },
  {
    path: 'M 320 471 C 300 471 285 433 278 443 S 294 457 262 483 S 215 500 201 481',
    duration: 11.4,
    delay: -5.1,
  },
  {
    path: 'M 238 443 C 228 455 251 474 275 478 S 273 455 296 461 S 316 446 311 434',
    duration: 9.6,
    delay: -6.4,
  },
  {
    path: 'M 322 459 C 339 453 334 432 312 429 S 288 453 309 462 S 337 469 348 454',
    duration: 10.7,
    delay: -2.7,
  },
]

const headlamps = [
  { x: 298.7, y: 447.1, rx: 6, ry: 9 },
  { x: 307.3, y: 448.5, rx: 6.6, ry: 9.5 },
  { x: 360.8, y: 458.6, rx: 8.8, ry: 10 },
  { x: 375.7, y: 460.7, rx: 9, ry: 10.6 },
]

function SceneDetails() {
  return (
    <svg className="scene-details" viewBox="0 0 960 600" focusable="false">
      <defs>
        <radialGradient id="shoe-shadow">
          <stop stopColor="#15140f" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#15140f" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="headlamp-halo">
          <stop stopColor="#fff6b9" stopOpacity="0.89" />
          <stop offset="44%" stopColor="#ffdc70" stopOpacity="0.68" />
          <stop offset="100%" stopColor="#ffc15c" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="headlamp-dim">
          <stop stopColor="#69502c" stopOpacity="0.56" />
          <stop offset="100%" stopColor="#69502c" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="headlight-spill">
          <stop stopColor="#ffcf69" stopOpacity="0.33" />
          <stop offset="46%" stopColor="#f9bb48" stopOpacity="0.19" />
          <stop offset="100%" stopColor="#f6ab33" stopOpacity="0" />
        </radialGradient>
        <ellipse
          id="headlight-beam"
          cx="211"
          cy="512"
          rx="158"
          ry="41"
          transform="rotate(-16 211 512)"
          fill="url(#headlight-spill)"
        />
        <radialGradient id="taillamp-halo">
          <stop stopColor="#ff694e" stopOpacity="0.58" />
          <stop offset="48%" stopColor="#ff432b" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#ff3425" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="taillamp-lens">
          <stop stopColor="#c42c24" />
          <stop offset="100%" stopColor="#ff7e5d" />
        </linearGradient>
        <radialGradient id="taillight-spill" fx="18%" fy="62%">
          <stop stopColor="#ff613a" stopOpacity="0.43" />
          <stop offset="37%" stopColor="#f64a2e" stopOpacity="0.27" />
          <stop offset="74%" stopColor="#e23827" stopOpacity="0.09" />
          <stop offset="100%" stopColor="#e23827" stopOpacity="0" />
        </radialGradient>
        <linearGradient
          id="smoke-taper"
          x1="0"
          x2="0"
          y1="0"
          y2="-21"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#e1cbb4" stopOpacity="0.86" />
          <stop offset="58%" stopColor="#d0c4bb" stopOpacity="0.69" />
          <stop offset="100%" stopColor="#c6bcc4" stopOpacity="0" />
        </linearGradient>
      </defs>

      <use href="#headlight-beam" opacity="0.27" />
      <g fill="url(#headlamp-dim)">
        {headlamps.map(({ x, y, rx, ry }) => (
          <ellipse key={x} cx={x} cy={y} rx={rx * 0.78} ry={ry * 0.88} />
        ))}
      </g>
      <g className="scene-headlights scene-motion">
        <use href="#headlight-beam" opacity="0.75" />
        {headlamps.map(({ x, y, rx, ry }) => (
          <ellipse key={x} cx={x} cy={y} rx={rx} ry={ry} fill="url(#headlamp-halo)" />
        ))}
      </g>
      <g className="scene-taillights">
        <ellipse
          cx="737"
          cy="451"
          rx="66"
          ry="21"
          transform="rotate(-7 737 451)"
          fill="url(#taillight-spill)"
        />
        <ellipse cx="670" cy="425" rx="7" ry="11" fill="url(#taillamp-halo)" />
        <path
          d="M668.5 419.4 670.4 418.8 670.6 424.6 668.8 425.2Z
             M668.9 426.6 670.7 426 670.9 430.8 669.1 431.4Z"
          fill="url(#taillamp-lens)"
        />
      </g>
      <g fill="url(#shoe-shadow)">
        <ellipse cx="468" cy="518" rx="28" ry="8" />
        <ellipse cx="464" cy="516" rx="13" ry="3.5" />
        <ellipse cx="477" cy="514" rx="10" ry="3" />
      </g>
      <g className="scene-character scene-motion">
        <image href={khanhCharacter} x="390" y="336" width="122" height="194" />
        <g className="scene-smoke" transform="translate(467 375)" fill="none">
          {smokeDelays.map((delay) => (
            <path
              key={delay}
              className="scene-wisp scene-motion"
              d="M0 0 C-2 -4 3 -7 2 -10 S-2 -16 2 -21"
              style={{ '--smoke-delay': `${delay}s` }}
            />
          ))}
        </g>
      </g>
      {mothFlights.map(({ path, duration, delay }) => (
        <g
          className="scene-moth scene-motion"
          key={path}
          style={{
            '--moth-path': `path('${path}')`,
            '--moth-duration': `${duration}s`,
            '--moth-delay': `${delay}s`,
          }}
        >
          <path
            className="scene-moth__wings scene-motion"
            d="M1 0 -0.4 -2.4 -2.4 -2.1 -2.1 -0.7 Z M1 0 -0.9 1.9 -2.8 1.5 -2.2 0.6 Z"
            fill="#edd2a5"
          />
          <path d="M-1.6 0 1 0" stroke="#a38761" strokeWidth="0.8" strokeLinecap="round" />
        </g>
      ))}
    </svg>
  )
}

export default function HeroScene({ isPaused, onReady }) {
  const backdropRef = useRef(null)
  const windCanvasRef = useRef(null)
  const windRef = useRef(null)

  useEffect(() => {
    const wind = mountGrassMotion(windCanvasRef.current, backdropRef.current)
    windRef.current = wind
    return () => wind.dispose()
  }, [])

  useEffect(() => {
    windRef.current.setPaused(isPaused)
  }, [isPaused])

  useEffect(() => {
    if (!onReady) return

    const character = new Image()
    character.src = khanhCharacter
    return observeImageReadiness([backdropRef.current, character], onReady)
  }, [onReady])

  return (
    <div className="hero__scene" aria-hidden="true" data-paused={isPaused ? '' : undefined}>
      <img
        className="scene-backdrop"
        ref={backdropRef}
        src={duskSceneBase}
        alt=""
        fetchPriority="high"
      />
      <canvas className="scene-wind" ref={windCanvasRef} width="1280" height="800" hidden />
      <SceneDetails />
    </div>
  )
}
