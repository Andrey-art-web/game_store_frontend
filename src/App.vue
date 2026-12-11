<script setup>
import { ref } from 'vue'
import axios from 'axios'
// 1. Импортируем наш новый компонент кнопки
import MyButton from './components/MyButton.vue'

const orderResponse = ref(null)
const error = ref(null)
const loading = ref(false)

const createOrder = async () => {
  loading.value = true
  error.value = null
  orderResponse.value = null
  
  try {
    const response = await axios.post('http://127.0.0.1:8002/api/orders', {
      user_id: "player_123",
      items: [
        { sku: "STEAM_50", quantity: 1 }
      ]
    })
    orderResponse.value = response.data
  } catch (err) {
    error.value = 'Ошибка: ' + (err.response?.data?.detail || err.message)
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="container">
    <h1>Game Store (Vue + FastAPI)</h1>
    <p>Нажми кнопку, чтобы отправить запрос на твой Python-сервер.</p>
    
    <!-- 2. Используем наш компонент вместо обычной кнопки -->
    <MyButton 
      text="Создать тестовый заказ" 
      :disabled="loading" 
      @click="createOrder" 
    />

    <div v-if="error" class="error">{{ error }}</div>

    <div v-if="orderResponse" class="success">
      <h3>Заказ успешно создан!</h3>
      <pre>{{ orderResponse }}</pre>
    </div>
  </div>
</template>

<style scoped>
.container { padding: 20px; font-family: sans-serif; max-width: 600px; }
.error { color: red; margin-top: 15px; background: #ffe6e6; padding: 10px; border-radius: 4px; }
.success { margin-top: 15px; background: #e6ffe6; padding: 10px; border-radius: 4px; }
pre { background: #333; color: #fff; padding: 10px; border-radius: 4px; overflow-x: auto; }
/* Обрати внимание: стили для кнопки мы убрали отсюда, так как они теперь живут внутри MyButton.vue */
</style>