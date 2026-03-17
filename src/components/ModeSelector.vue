<script setup>
defineProps({
  mode: { type: String, required: true },
})

const emit = defineEmits(['update:mode'])
</script>

<template>
  <div class="mode-selector">
    <button
      class="mode-btn"
      :class="{ active: mode === 'free' }"
      @click="emit('update:mode', 'free')"
    >
      Joue libre
    </button>
    <button
      class="mode-btn"
      :class="{ active: mode === 'learn' }"
      @click="emit('update:mode', 'learn')"
    >
      Apprends
    </button>
  </div>
</template>

<style scoped>
.mode-selector {
  display: flex;
  gap: 8px;
  justify-content: center;
  margin: 16px 0;
}

.mode-btn {
  padding: 12px 28px;
  border: 2px solid #ddd;
  border-radius: 24px;
  background: #fff;
  font-size: 18px;
  font-weight: 700;
  color: #2C2C2A;
  cursor: pointer;
  transition: all 0.2s;
  font-family: inherit;
}

.mode-btn.active {
  background: #5B9BD5;
  color: #fff;
  border-color: #5B9BD5;
}

.mode-btn:not(.active):hover {
  border-color: #5B9BD5;
}
</style>
