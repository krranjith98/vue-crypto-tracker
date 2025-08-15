import axios from 'axios'

const client = axios.create({
  baseURL: 'https://api.coingecko.com/api/v3',
  timeout: 15000,
})

export async function fetchMarkets({ page = 1, perPage = 50, currency = 'inr', sparkline = false, priceChange = '1h,24h,7d', query = '' } = {}) {
  const params = {
    vs_currency: currency,
    order: 'market_cap_desc',
    per_page: perPage,
    page,
    sparkline,
    price_change_percentage: priceChange
  }

  const { data } = await client.get('/coins/markets', { params })

  // Optional client-side filter for search query
  const q = (query || '').trim().toLowerCase()
  return q ? data.filter(coin => (coin.name + ' ' + coin.symbol).toLowerCase().includes(q)) : data
}
