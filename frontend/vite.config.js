import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

function rootApiProxyPlugin() {
  return {
    name: 'root-api-proxy',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const accept = req.headers.accept || ''
        if (req.method === 'GET' && req.url === '/' && !accept.includes('text/html')) {
          try {
            const upstream = await fetch('http://localhost:3000/', {
              headers: {
                Accept: accept || 'application/json',
              },
            })
            const body = await upstream.text()
            res.statusCode = upstream.status
            const contentType = upstream.headers.get('content-type')
            if (contentType) {
              res.setHeader('Content-Type', contentType)
            }
            res.end(body)
            return
          } catch {
            res.statusCode = 502
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({ error: 'Backend server unreachable on http://localhost:3000' }))
            return
          }
        }
        next()
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), rootApiProxyPlugin()],
  server: {
    port: 5173,
    proxy: {
      '/api': 'http://localhost:3000',
      '/health': 'http://localhost:3000',
      '/secret': 'http://localhost:3000',
    },
  },
})
