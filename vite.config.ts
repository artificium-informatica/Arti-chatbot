import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        widget: resolve(__dirname, 'src/widget.ts')
      },
      output: {
        entryFileNames: (chunkInfo) => {
          return chunkInfo.name === 'widget' ? 'widget.js' : 'assets/[name]-[hash].js'
        }
      }
    }
  },
  // Serve widget.js as an alias to src/widget.ts in dev mode
  resolve: {
    alias: {
      '/widget.js': resolve(__dirname, 'src/widget.ts')
    }
  }
})