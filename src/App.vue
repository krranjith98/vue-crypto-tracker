<template>
  <div class="container">
    <div class="header">
      <div class="brand">
        <div class="logo"></div>
        <h1>Vue Crypto Tracker</h1>
      </div>
      <div style="font-size:12px;color:var(--muted)">Made with Vue 3 + Vite</div>
    </div>

    <div class="card">
      <SearchBar
        v-model="query"
        v-model:currency="currency"
        @refresh="refresh"
      />
      <div v-if="loading" style="padding:16px">Loading market data…</div>
      <div v-else-if="error" style="padding:16px;color:var(--danger)">{{ error }}</div>
      <CoinTable
        v-else
        :rows="coins"
        :page="page"
        :perPage="perPage"
        :currency="currency"
        @next="nextPage"
        @prev="prevPage"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue'
import { fetchMarkets } from './services/api'
import SearchBar from './components/SearchBar.vue'
import CoinTable from './components/CoinTable.vue'

const coins = ref([])
const page = ref(1)
const perPage = ref(50)
const currency = ref('inr')
const query = ref('')
const loading = ref(false)
const error = ref('')

async function getData() {
  loading.value = true
  error.value = ''
  try {
    const data = await fetchMarkets({
      page: page.value,
      perPage: perPage.value,
      currency: currency.value,
      query: query.value
    })
    coins.value = data
  } catch (e) {
    error.value = 'Failed to load data. Please try again.'
  } finally {
    loading.value = false
  }
}

function refresh () {
  getData()
}

function nextPage () {
  page.value += 1
  getData()
}

function prevPage () {
  if (page.value > 1) {
    page.value -= 1
    getData()
  }
}

watch([currency, query], () => {
  page.value = 1
  getData()
})

onMounted(getData)
</script>
