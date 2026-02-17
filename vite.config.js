import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/editorial-digital-cr/', // El nombre de su repositorio en GitHub entre barras
})

