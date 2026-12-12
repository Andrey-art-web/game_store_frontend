import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useOrderStore = defineStore('orders', () => {
  const orders = ref([])

  const addOrder = (orderData) => {
    orders.value.unshift(orderData)
  }

  return { orders, addOrder }
})