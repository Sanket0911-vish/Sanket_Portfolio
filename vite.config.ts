import react from '@vitejs/plugin-react'
import { defineConfig, type Connect, type Plugin } from 'vite'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/

const RESUME_PATH = '/Sanket_Padule_Resume_2026.pdf'

const resumeHeaders = {
  'Content-Security-Policy': 'sandbox',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'no-referrer',
}

function secureResumePdf(): Plugin {
  const attachHeaders = (server: { middlewares: Connect.Server }) => {
    server.middlewares.use((req, res, next) => {
      if (req.url?.split('?')[0] === RESUME_PATH) {
        for (const [key, value] of Object.entries(resumeHeaders)) {
          res.setHeader(key, value)
        }
      }
      next()
    })
  }

  return {
    name: 'secure-resume-pdf',
    configureServer: attachHeaders,
    configurePreviewServer: attachHeaders,
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), secureResumePdf()],
})
