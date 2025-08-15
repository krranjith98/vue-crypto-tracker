<template>
  <div class="controls">
    <input
      v-model="search"
      type="text"
      placeholder="Search by coin or symbol… (e.g., bitcoin, eth)"
      @input="onInput"
      aria-label="Search"
    />
    <select v-model="currency" @change="$emit('update:currency', currency)" aria-label="Currency">
      <option value="inr">INR ₹</option>
      <option value="usd">USD $</option>
      <option value="eur">EUR €</option>
    </select>
    <button @click="$emit('refresh')" aria-label="Refresh">Refresh</button>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps({
  modelValue: String,
  currency: {
    type: String,
    default: 'inr'
  }
})
const emit = defineEmits(['update:modelValue', 'update:currency', 'refresh'])

const search = ref(props.modelValue || '')
const currency = ref(props.currency)

let timer = null
function onInput () {
  clearTimeout(timer)
  timer = setTimeout(() => {
    emit('update:modelValue', search.value)
  }, 300) // debounce
}
</script>
