<script setup>
const props = defineProps({
  text: {
    type: String,
    default: 'Нажми меня'
  },
  disabled: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['click'])

const handleClick = () => {
  if (!props.disabled) {
    emit('click')
  }
}
</script>

<template>
  <button 
    class="my-btn" 
    :disabled="disabled" 
    @click="handleClick"
  >
    {{ text }}
  </button>
</template>

<style scoped>
.my-btn {
  width: 250px;
  height: 50px;
  background-color: #42B883;
  color: #FFFFFF;
  border-radius: 8px;
  border: none;
  font-family: 'Inter', sans-serif;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  transition: background-color 0.3s ease;

  
  /* Добавляем эти две строки */
  white-space: nowrap; 
  padding: 0 10px;
}

.my-btn:hover {
  background-color: #35495e;
}

.my-btn:disabled {
  background-color: #cccccc;
  cursor: not-allowed;
}

</style>