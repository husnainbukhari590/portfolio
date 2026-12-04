import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import type { Plugin } from 'vite'

/**
 * Fills %SITE_URL% in index.html (canonical + Open Graph URLs).
 * On Netlify, `URL` is the site's primary URL. Set VITE_SITE_URL to override (e.g. for a custom domain).
 * If neither exists the tags fall back to root-relative paths.
 */
function siteUrl(): Plugin {
  const url = (process.env.VITE_SITE_URL || process.env.URL || '').replace(/\/$/, '')
  return {
    name: 'site-url',
    transformIndexHtml: (html) => html.replaceAll('%SITE_URL%', url),
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), siteUrl()],
  base: '/',
})
