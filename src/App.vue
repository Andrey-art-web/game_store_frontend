<script setup>
import { useOrderStore } from './stores/orderStore'
import { ref } from 'vue'
import axios from 'axios'
import MyButton from './components/MyButton.vue'

const orderResponse = ref(null)
const error = ref(null)
const loading = ref(false)
const orderStore = useOrderStore()

const createOrder = async () => {
  loading.value = true
  error.value = null
  orderResponse.value = null
  
  try {
    const response = await axios.post('http://127.0.0.1:8002/api/orders', {
      user_id: "player_123",
      items: [{ sku: "STEAM_50", quantity: 1 }]
    })
    orderResponse.value = response.data
    orderStore.addOrder(response.data)
  } catch (err) {
    error.value = 'Ошибка: ' + (err.response?.data?.detail || err.message)
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="hero-section">
    <div class="hero-content">
      <h1>ЛЕГЕНДЫ В<br>МАСШТАБЕ 1/43</h1>
      <p>Коллекционные модели с высочайшей детализацией.<br>Доставка по РФ.</p>
      
      <MyButton 
        text="СМОТРЕТЬ КАТАЛОГ" 
        :disabled="loading" 
        @click="createOrder" 
      />
    </div>
  </div>

  <div class="result-container">
    <div v-if="error" class="error">{{ error }}</div>
    <div v-if="orderResponse" class="success">
      <h3>Заказ успешно создан!</h3>
      <pre>{{ orderResponse }}</pre>
    </div>
  </div>

  <div class="orders-list" v-if="orderStore.orders.length > 0">
  <h3>История заказов (Pinia):</h3>
  <div v-for="order in orderStore.orders" :key="order.id" class="order-item">
    <p>ID: {{ order.id }} | Статус: {{ order.status }}</p>
  </div>
</div>
</template>

<style scoped>
.hero-section {
  background-image: url('/hero.png');
  background-size: cover;
  background-position: center right;
  background-repeat: no-repeat;
  height: 100vh;
  width: 100%;
  display: flex;
  align-items: center;
  padding-left: 10%;
  box-sizing: border-box;
}

.hero-content {
  max-width: 600px;
  z-index: 2;
}

.hero-content h1 {
  font-size: 56px;
  color: white;
  margin-bottom: 15px;
  line-height: 1.1;
  text-shadow: 2px 2px 4px rgba(0,0,0,0.7);
}

.hero-content p {
  font-size: 20px;
  color: #cccccc;
  margin-bottom: 30px;
  line-height: 1.5;
  text-shadow: 1px 1px 3px rgba(0,0,0,0.7);
}

.result-container {
  padding: 20px;
  background: #f9f9f9;
}
.error { color: red; background: #ffe6e6; padding: 10px; border-radius: 4px; margin-top: 10px; }
.success { background: #e6ffe6; padding: 10px; border-radius: 4px; margin-top: 10px; }
pre { background: #333; color: #fff; padding: 10px; border-radius: 4px; overflow-x: auto; }

.orders-list {
  padding: 20px;
  background: #fff;
}
.order-item {
  border-bottom: 1px solid #ccc;
  padding: 10px 0;
}
</style>