<template>
  <div class="list-wrapper">
    <div v-if="loading" class="state-box">
      <p>불러오는 중...</p>
    </div>

    <div v-else-if="error" class="state-box error">
      <p>{{ error }}</p>
      <button class="retry-btn" @click="load">다시 시도</button>
    </div>

    <template v-else>
      <p class="result-count">총 <strong>{{ totalCount.toLocaleString() }}</strong>건</p>

      <div class="grid">
        <AnnouncementCard
          v-for="item in items"
          :key="item.pblancId"
          :item="item"
        />
      </div>

      <div class="pagination">
        <button :disabled="pageIndex <= 1" @click="prevPage">이전</button>
        <span>{{ pageIndex }} / {{ totalPages || 1 }}</span>
        <button :disabled="pageIndex >= totalPages" @click="nextPage">다음</button>
      </div>
    </template>
  </div>
</template>

<script setup>
import AnnouncementCard from './AnnouncementCard.vue'
import { useAnnouncements } from '../composables/useAnnouncements'

const { items, totalCount, pageIndex, totalPages, loading, error, load, prevPage, nextPage } =
  useAnnouncements(20)
</script>

<style scoped>
.list-wrapper {
  max-width: 1100px;
  margin: 0 auto;
  padding: 1.5rem 1rem;
}
.state-box {
  text-align: center;
  padding: 3rem;
  color: #64748b;
}
.state-box.error {
  color: #dc2626;
}
.retry-btn {
  margin-top: 1rem;
  padding: 0.5rem 1.5rem;
  background: #2563eb;
  color: #fff;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.9rem;
}
.retry-btn:hover {
  background: #1d4ed8;
}
.result-count {
  font-size: 0.9rem;
  color: #64748b;
  margin-bottom: 1rem;
}
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1rem;
}
.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 1rem;
  margin-top: 2rem;
}
.pagination button {
  padding: 0.45rem 1.2rem;
  border: 1px solid #cbd5e1;
  border-radius: 6px;
  background: #fff;
  cursor: pointer;
  font-size: 0.9rem;
  color: #1e293b;
  transition: background 0.15s;
}
.pagination button:hover:not(:disabled) {
  background: #f1f5f9;
}
.pagination button:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
.pagination span {
  font-size: 0.9rem;
  color: #475569;
  min-width: 70px;
  text-align: center;
}
</style>
