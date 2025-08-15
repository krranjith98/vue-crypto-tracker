<template>
  <div class="table-wrap">
    <table>
      <thead>
        <tr>
          <th>#</th>
          <th @click="sortBy('name')" style="cursor:pointer">Coin ▲▼</th>
          <th>Price</th>
          <th>1h</th>
          <th>24h</th>
          <th>7d</th>
          <th @click="sortBy('market_cap')" style="cursor:pointer">Market Cap ▲▼</th>
          <th>Volume (24h)</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(c, idx) in sorted" :key="c.id">
          <td>{{ ((page - 1) * perPage) + idx + 1 }}</td>
          <td>
            <div style="display:flex;align-items:center;gap:10px">
              <img :src="c.image" :alt="c.name" width="22" height="22" style="border-radius:50%" loading="lazy">
              <div>
                <div style="font-weight:600">{{ c.name }}</div>
                <div style="color:var(--muted);font-size:12px">{{ c.symbol.toUpperCase() }}</div>
              </div>
            </div>
          </td>
          <td>{{ fmt(c.current_price) }}</td>
          <td><span :class="badgeClass(c.price_change_percentage_1h_in_currency)">{{ pct(c.price_change_percentage_1h_in_currency) }}</span></td>
          <td><span :class="badgeClass(c.price_change_percentage_24h_in_currency)">{{ pct(c.price_change_percentage_24h_in_currency) }}</span></td>
          <td><span :class="badgeClass(c.price_change_percentage_7d_in_currency)">{{ pct(c.price_change_percentage_7d_in_currency) }}</span></td>
          <td>{{ fmt(c.market_cap) }}</td>
          <td>{{ fmt(c.total_volume) }}</td>
        </tr>
      </tbody>
    </table>
  </div>
  <div style="display:flex;justify-content:space-between;align-items:center;margin-top:12px;gap:10px">
    <button :disabled="page===1" @click="$emit('prev')">Previous</button>
    <div style="color:var(--muted)">Page {{ page }}</div>
    <button @click="$emit('next')">Next</button>
  </div>
  <div class="footer-note">Source: CoinGecko public API • Prices for {{ currency.toUpperCase() }}</div>
</template>

<script setup>
import { computed, ref, watch } from 'vue'

const props = defineProps({
  rows: { type: Array, default: () => [] },
  page: { type: Number, default: 1 },
  perPage: { type: Number, default: 50 },
  currency: { type: String, default: 'inr' }
})

const sortKey = ref('market_cap')
const dir = ref('desc') // 'asc' | 'desc'

function sortBy(key) {
  if (sortKey.value === key) {
    dir.value = dir.value === 'asc' ? 'desc' : 'asc'
  } else {
    sortKey.value = key
    dir.value = key === 'name' ? 'asc' : 'desc'
  }
}

const sorted = computed(() => {
  const arr = [...props.rows]
  return arr.sort((a,b)=>{
    const x = a[sortKey.value]
    const y = b[sortKey.value]
    if (x == null) return 1
    if (y == null) return -1
    if (typeof x === 'string') {
      return dir.value === 'asc' ? x.localeCompare(y) : y.localeCompare(x)
    }
    return dir.value === 'asc' ? x - y : y - x
  })
})

function fmt (n) {
  if (n == null) return '-'
  // format with locale for readability
  try { return new Intl.NumberFormat(undefined, { maximumFractionDigits: 2 }).format(n) } catch { return n }
}

function pct (n) {
  if (n == null) return '-'
  return `${n.toFixed(2)}%`
}

function badgeClass (n) {
  return ['badge', n >= 0 ? 'positive' : 'negative']
}
</script>
