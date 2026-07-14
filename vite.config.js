import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  // Placed tailwindcss() before react() for correct compilation order in Tailwind CSS v4
  plugins: [tailwindcss(), react()],
})
