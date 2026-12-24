import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'node:url'

function nonBlockingCssPlugin() {
  return {
    name: 'non-blocking-css',
    enforce: 'post',
    transformIndexHtml(html) {
      const noscriptLinks = []
      const transformed = html.replace(
        /<link rel="stylesheet"([^>]*href="\/assets\/[^"]+\.css"[^>]*)>/gi,
        (match, attrs) => {
          noscriptLinks.push(match)
          return `<link rel="preload" as="style" data-hq-css${attrs} onload="this.onload=null;this.rel='stylesheet'">`
        }
      )
      if (!noscriptLinks.length) return transformed
      return transformed.replace('</body>', `<noscript>${noscriptLinks.join('')}</noscript>\n  </body>`)
    }
  }
}

export default defineConfig({
  plugins: [vue(), nonBlockingCssPlugin()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },
  server: {
    port: 3000
  },
  build: {
    emptyOutDir: false,
    rollupOptions: {
      output: {
        manualChunks: {
          'vue-vendor': ['vue', 'vue-router', '@vueuse/head']
        }
      }
    }
  }
})
