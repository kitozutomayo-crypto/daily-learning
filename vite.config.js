import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        // Cache the auth client independently of lessons and daily content.
        manualChunks(id) {
          if (id.includes('/src/data/')) return 'lessons'
          if (id.includes('/node_modules/@codemirror/') || id.includes('/node_modules/@lezer/'))
            return 'editor'
          if (id.includes('/node_modules/@supabase/')) return 'supabase'
        },
      },
    },
  },
})
