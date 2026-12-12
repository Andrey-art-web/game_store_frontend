import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia' // <--- 1. Импортируем Pinia
import App from './App.vue'

const app = createApp(App)
app.use(createPinia()) // <--- 2. Подключаем Pinia к приложению
app.mount('#app')