import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { spotifyMock } from './mock/spotify-mock'

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [react(), mode === 'mock' && spotifyMock()],
}))
