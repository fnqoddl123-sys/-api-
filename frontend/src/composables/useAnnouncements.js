import { ref, watch } from 'vue'
import { fetchAnnouncements } from '../services/announcementService'

export function useAnnouncements(pageUnit = 20) {
  const items = ref([])
  const totalCount = ref(0)
  const pageIndex = ref(1)
  const loading = ref(false)
  const error = ref(null)

  async function load() {
    loading.value = true
    error.value = null
    try {
      const result = await fetchAnnouncements({ pageIndex: pageIndex.value, pageUnit })
      items.value = result.items
      totalCount.value = result.totalCount
    } catch (err) {
      error.value = err.response?.data?.message || '공고 목록을 불러오는 데 실패했습니다.'
    } finally {
      loading.value = false
    }
  }

  const totalPages = ref(0)

  watch([pageIndex, totalCount], () => {
    totalPages.value = Math.ceil(totalCount.value / pageUnit)
  })

  function prevPage() {
    if (pageIndex.value > 1) pageIndex.value--
  }

  function nextPage() {
    if (pageIndex.value < totalPages.value) pageIndex.value++
  }

  watch(pageIndex, load, { immediate: true })

  return { items, totalCount, pageIndex, totalPages, loading, error, load, prevPage, nextPage }
}
