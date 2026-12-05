const vertexSource = `
  attribute vec2 position;
  varying vec2 sceneUV;

  void main() {
    gl_Position = vec4(position, 0.0, 1.0);
    sceneUV = vec2(position.x + 1.0, 1.0 - position.y) * 0.5;
  }
`

const fragmentSource = `
  #ifdef GL_FRAGMENT_PRECISION_HIGH
    precision highp float;
  #else
    precision mediump float;
  #endif

  uniform sampler2D artwork;
  uniform float cropWidth;
  uniform float seconds;
  varying vec2 sceneUV;

  void main() {
    vec2 scenePoint = sceneUV * vec2(960.0, 600.0);
    float x = scenePoint.x;
    float y = scenePoint.y;

    // Keep the horizon and car stationary, then feather into the grass around them.
    float field = smoothstep(337.0, 394.0, y);
    float carWidth = smoothstep(254.0, 283.0, x) * (1.0 - smoothstep(675.0, 707.0, x));
    float carHeight = smoothstep(339.0, 364.0, y) * (1.0 - smoothstep(504.0, 525.0, y));
    float depth = smoothstep(345.0, 590.0, y);
    float grass = field * (1.0 - carWidth * carHeight);
    float sway = mix(0.3, 2.7, depth) * grass;

    // Two traveling waves vary the direction and strength without a loop reset.
    float wind = 0.72 * sin(seconds * 1.13 - x * 0.024 + y * 0.051)
               + 0.28 * sin(seconds * 1.61 - x * 0.071 - y * 0.083);
    float bend = 0.73 + 0.27 * sin(y * 0.34 - x * 0.14);
    vec2 offset = vec2(wind * bend, wind * 0.13) * sway;
    vec2 sampleUV = (scenePoint + offset) / vec2(960.0, 600.0);
    sampleUV.x = (sampleUV.x - 0.5) * cropWidth + 0.5;

    vec4 color = texture2D(artwork, sampleUV);
    // Transparent pixels must carry no color when the canvas is composited over the artwork.
    gl_FragColor = vec4(color.rgb * grass, grass);
  }
`

function compileShader(gl, type, source) {
  const shader = gl.createShader(type)
  gl.shaderSource(shader, source)
  gl.compileShader(shader)

  if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return shader

  gl.deleteShader(shader)
  return null
}

function createRenderer(canvas, image) {
  const gl = canvas.getContext('webgl', {
    alpha: true,
    premultipliedAlpha: true,
    antialias: false,
    depth: false,
  })
  if (!gl) return null

  const vertex = compileShader(gl, gl.VERTEX_SHADER, vertexSource)
  const fragment = compileShader(gl, gl.FRAGMENT_SHADER, fragmentSource)

  if (!vertex || !fragment) {
    gl.deleteShader(vertex)
    gl.deleteShader(fragment)
    return null
  }

  const program = gl.createProgram()
  gl.attachShader(program, vertex)
  gl.attachShader(program, fragment)
  gl.linkProgram(program)
  gl.deleteShader(vertex)
  gl.deleteShader(fragment)

  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program)
    return null
  }

  gl.useProgram(program)
  const quad = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, quad)
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW)
  const position = gl.getAttribLocation(program, 'position')
  gl.enableVertexAttribArray(position)
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0)

  const texture = gl.createTexture()
  gl.bindTexture(gl.TEXTURE_2D, texture)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)

  function dispose() {
    gl.deleteTexture(texture)
    gl.deleteBuffer(quad)
    gl.deleteProgram(program)
  }

  try {
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image)
  } catch {
    dispose()
    return null
  }

  const clock = gl.getUniformLocation(program, 'seconds')
  const artworkAspect = image.naturalWidth / image.naturalHeight
  gl.uniform1f(gl.getUniformLocation(program, 'cropWidth'), (960 / 600) / artworkAspect)
  gl.uniform1i(gl.getUniformLocation(program, 'artwork'), 0)
  gl.viewport(0, 0, canvas.width, canvas.height)

  function draw(seconds) {
    gl.uniform1f(clock, seconds)
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
  }

  draw(0)
  if (gl.getError() !== gl.NO_ERROR || gl.isContextLost()) {
    dispose()
    return null
  }

  return { draw, dispose }
}

export function mountGrassMotion(canvas, image) {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
  let renderer
  let contextLost = false
  let isPaused = false
  let frame = 0
  let previousTime = null
  let seconds = 0

  function drawFrame(now) {
    if (previousTime !== null) seconds += Math.min(now - previousTime, 50) / 1000
    previousTime = now
    renderer.draw(seconds)
    frame = requestAnimationFrame(drawFrame)
  }

  function sync() {
    cancelAnimationFrame(frame)
    previousTime = null

    // Image dimensions can be known while the PNG is still downloading.
    if (reducedMotion.matches || contextLost || !image.complete || !image.naturalWidth) {
      canvas.hidden = true
      return
    }

    if (renderer === undefined) renderer = createRenderer(canvas, image)
    if (!renderer) {
      canvas.hidden = true
      return
    }

    renderer.draw(seconds)
    canvas.hidden = false

    if (!isPaused && !document.hidden) frame = requestAnimationFrame(drawFrame)
  }

  function handleContextLost(event) {
    event.preventDefault()
    contextLost = true
    renderer = undefined
    sync()
  }

  function handleContextRestored() {
    contextLost = false
    sync()
  }

  image.addEventListener('load', sync)
  reducedMotion.addEventListener('change', sync)
  document.addEventListener('visibilitychange', sync)
  canvas.addEventListener('webglcontextlost', handleContextLost)
  canvas.addEventListener('webglcontextrestored', handleContextRestored)
  sync()

  return {
    setPaused(paused) {
      if (paused === isPaused) return
      isPaused = paused
      sync()
    },
    dispose() {
      cancelAnimationFrame(frame)
      image.removeEventListener('load', sync)
      reducedMotion.removeEventListener('change', sync)
      document.removeEventListener('visibilitychange', sync)
      canvas.removeEventListener('webglcontextlost', handleContextLost)
      canvas.removeEventListener('webglcontextrestored', handleContextRestored)
      renderer?.dispose()
      canvas.hidden = true
    },
  }
}
