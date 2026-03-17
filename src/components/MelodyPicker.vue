<script setup>
import { melodies } from '../data/melodies.js'

defineProps({
  currentMelodyId: { type: String, default: null },
})

const emit = defineEmits(['select'])
</script>

<template>
  <div class="melody-picker">
    <h2 class="picker-title">Choisis une comptine</h2>
    <div class="melody-list">
      <button
        v-for="melody in melodies"
        :key="melody.id"
        class="melody-btn"
        :class="{ active: currentMelodyId === melody.id }"
        @click="emit('select', melody.id)"
      >
        {{ melody.title }}
      </button>
    </div>
  </div>
</template>

<style scoped>
.melody-picker {
  text-align: center;
  margin: 12px 0;
}

.picker-title {
  font-size: 22px;
  font-weight: 700;
  color: #2C2C2A;
  margin: 0 0 12px;
}

.melody-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  justify-content: center;
}

.melody-btn {
  padding: 10px 20px;
  border: 2px solid #E8DCC8;
  border-radius: 16px;
  background: #FFF8EC;
  font-size: 16px;
  font-weight: 600;
  color: #2C2C2A;
  cursor: pointer;
  transition: all 0.2s;
  font-family: inherit;
}

.melody-btn.active {
  background: #F39C12;
  color: #fff;
  border-color: #F39C12;
}

.melody-btn:not(.active):hover {
  border-color: #F39C12;
}
</style>
