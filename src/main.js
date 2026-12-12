import { createApp } from 'vue'
import App from './App.vue'
import './style.css'

// Keep bookmarks from the original single-page pilot working.
const section = location.hash.slice(1)
if (location.pathname === '/' && ['about', 'history', 'mission', 'committee', 'festival', 'join'].includes(section)) {
  location.replace('/' + section + '/')
} else {
  createApp(App).mount('#app')
}
