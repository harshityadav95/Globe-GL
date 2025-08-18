import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

// Use root '/' during dev; '/Globe-GL/' only for production builds (GitHub Pages)
export default defineConfig(({ mode }) => ({
  base: mode === 'production' ? '/Globe-GL/' : '/',
  plugins: [react()]
}))
