<template>
  <div>
    <header class="app-header">
      <h1>기업마당 지원사업 공고</h1>
      <p>중소벤처기업부 기업마당 공식 공고 목록</p>
    </header>
    <main>
      <AnnouncementList />
    </main>
  </div>
</template>

<script setup>
import AnnouncementList from './components/AnnouncementList.vue'
</script>

<style>
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
body {
  font-family: 'Pretendard', 'Apple SD Gothic Neo', sans-serif;
  background: #f8fafc;
  color: #1e293b;
}
.app-header {
  background: #2563eb;
  color: #fff;
  padding: 2rem 1rem;
  text-align: center;
}
.app-header h1 {
  font-size: 1.6rem;
  font-weight: 700;
  margin-bottom: 0.4rem;
}
.app-header p {
  font-size: 0.9rem;
  opacity: 0.85;
}
</style>
