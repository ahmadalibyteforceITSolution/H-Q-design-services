import { createApp } from 'vue'
import { createHead } from '@vueuse/head'
import App from './App.vue'
import router from './router'
import './assets/main.css'

const app = createApp(App)
const head = createHead()

window.addEventListener('vite:preloadError', () => {
  const key = 'hq_chunk_reload'
  if (!sessionStorage.getItem(key)) {
    sessionStorage.setItem(key, '1')
    window.location.reload()
  }
})

app.use(router)
app.use(head)

const mountApp = () => {
  if (window.__hqMounted) return
  window.__hqMounted = true
  app.mount('#app')
}

const cssLink = document.querySelector('link[data-hq-css]')
if (cssLink && cssLink.rel !== 'stylesheet') {
  const finish = () => {
    cssLink.rel = 'stylesheet'
    mountApp()
  }
  cssLink.addEventListener('load', finish, { once: true })
  cssLink.addEventListener('error', mountApp, { once: true })
  setTimeout(mountApp, 1500)
} else {
  mountApp()
}
