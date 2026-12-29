import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  build: {
    // O segundo build (SSR) só serve para gerar o HTML; não precisa copiar as imagens
    copyPublicDir: !isSsrBuild,
  },
}))
