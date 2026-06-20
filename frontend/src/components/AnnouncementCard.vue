<template>
  <div class="card" @click="openUrl" role="button" tabindex="0" @keydown.enter="openUrl">
    <div class="card-header">
      <span class="badge">{{ item.pldirSportRealmLclasCodeNm || '-' }}</span>
    </div>
    <h3 class="card-title">{{ item.pblancNm }}</h3>
    <p class="card-meta">{{ item.jrsdInsttNm }}</p>
    <p class="card-period">신청기간: {{ item.reqstBeginEndDe || '-' }}</p>
  </div>
</template>

<script setup>
const props = defineProps({
  item: {
    type: Object,
    required: true,
  },
})

function openUrl() {
  if (props.item.pblancUrl) {
    window.open(props.item.pblancUrl, '_blank', 'noopener,noreferrer')
  }
}
</script>

<style scoped>
.card {
  background: #fff;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  padding: 1.2rem 1.4rem;
  cursor: pointer;
  transition: box-shadow 0.2s, transform 0.15s;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
.card:hover {
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
  transform: translateY(-2px);
}
.card-header {
  display: flex;
  align-items: center;
}
.badge {
  background: #ebf4ff;
  color: #2563eb;
  font-size: 0.75rem;
  font-weight: 600;
  padding: 0.2rem 0.6rem;
  border-radius: 999px;
}
.card-title {
  font-size: 1rem;
  font-weight: 700;
  color: #1e293b;
  margin: 0;
  line-height: 1.4;
}
.card-meta {
  font-size: 0.85rem;
  color: #64748b;
  margin: 0;
}
.card-period {
  font-size: 0.8rem;
  color: #94a3b8;
  margin: 0;
}
</style>
