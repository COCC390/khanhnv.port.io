import { existsSync, readdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { defineConfig, normalizePath } from 'vite'
import react from '@vitejs/plugin-react'

function backgroundMusicPlaylist() {
  const moduleID = 'virtual:background-music'
  const resolvedModuleID = '\0' + moduleID
  const audioExtension = /\.(?:mp3|m4a|aac|wav|ogg|oga|opus|flac)$/i
  let soundDirectory

  return {
    name: 'background-music-playlist',
    configResolved(config) {
      soundDirectory = join(config.publicDir, 'content', 'sound')
    },
    resolveId(id) {
      if (id === moduleID) return resolvedModuleID
    },
    load(id) {
      if (id !== resolvedModuleID) return

      const entries = existsSync(soundDirectory)
        ? readdirSync(soundDirectory, { withFileTypes: true })
        : []
      const tracks = entries
        .filter((entry) => (
          entry.isFile() && !entry.name.startsWith('.') && audioExtension.test(entry.name)
        ))
        .map((entry) => entry.name)
        .sort()
        .map((name) => `sound/${encodeURIComponent(name)}`)

      return `export default ${JSON.stringify(tracks)}`
    },
    hotUpdate({ type, file, modules }) {
      if (type === 'update' || !audioExtension.test(file) ||
          normalizePath(dirname(file)) !== normalizePath(soundDirectory)) return

      const playlist = this.environment.moduleGraph.getModuleById(resolvedModuleID)
      if (playlist) return [...modules, playlist]
    },
  }
}

export default defineConfig({
  plugins: [react(), backgroundMusicPlaylist()],
  base: '/khanhnv.port.io/',
})
