import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'
import fs from 'fs'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    // Plugin to serve pre-built widget.js in development mode
    {
      name: 'serve-widget-js',
      configureServer(server) {
        server.middlewares.use('/widget.js', (_req, res) => {
          const widgetPath = resolve(__dirname, 'dist/widget.js')
          
          // Check if widget.js exists in dist asynchronously
          fs.promises.stat(widgetPath)
            .then(() => {
              res.setHeader('Content-Type', 'application/javascript')
              res.setHeader('Cache-Control', 'no-cache')
              return fs.promises.readFile(widgetPath, 'utf-8')
            })
            .then((content) => {
              res.end(content)
            })
            .catch((err) => {
              res.statusCode = 404
              res.end('Widget not built yet. Run: npm run build\nError: ' + err.message)
            })
        })
      }
    }
  ],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        widget: resolve(__dirname, 'src/widget.ts')
      },
      output: {
        entryFileNames: (chunkInfo) => {
          // Output widget.js to root of dist instead of assets/
          return chunkInfo.name === 'widget' ? 'widget.js' : 'assets/[name]-[hash].js'
        }
      }
    }
  }
})
