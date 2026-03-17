<script setup>
defineProps({
  message: { type: String, default: '' },
  type: { type: String, default: '' },
  progress: { type: Number, default: 0 },
  isPlaying: { type: Boolean, default: false },
})

const emit = defineEmits(['listen', 'restart'])
</script>

<template>
  <div class="learn-feedback">
    <!-- Progress bar -->
    <div class="progress-bar-container">
      <div class="progress-bar" :style="{ width: progress + '%' }"></div>
      <span class="progress-label">{{ progress }}%</span>
    </div>

    <!-- Feedback message -->
    <div
      v-if="message"
      class="feedback-message"
      :class="type"
    >
      {{ message }}
    </div>

    <!-- Action buttons -->
    <div class="learn-actions">
      <button class="action-btn listen" @click="emit('listen')" :disabled="isPlaying">
        {{ isPlaying ? 'Écoute...' : 'Écouter la mélodie' }}
      </button>
      <button class="action-btn restart" @click="emit('restart')">
        Recommencer
      </button>
    </div>
  </div>
</template>

<style scoped>
.learn-feedback {
  text-align: center;
  margin: 12px 0;
}

.progress-bar-container {
  width: 100%;
  max-width: 400px;
  height: 24px;
  background: #EDE6D6;
  border-radius: 12px;
  margin: 0 auto 12px;
  position: relative;
  overflow: hidden;
}

.progress-bar {
  height: 100%;
  background: linear-gradient(90deg, #2ECC71, #27AE60);
  border-radius: 12px;
  transition: width 0.3s ease;
}

.progress-label {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  font-size: 13px;
  font-weight: 700;
  color: #2C2C2A;
}

.feedback-message {
  font-size: 26px;
  font-weight: 800;
  margin: 8px 0;
  min-height: 40px;
  transition: all 0.2s;
}

.feedback-message.success,
.feedback-message.complete {
  color: #2ECC71;
}

.feedback-message.error {
  color: #E67E22;
}

.learn-actions {
  display: flex;
  gap: 10px;
  justify-content: center;
  margin-top: 10px;
}

.action-btn {
  padding: 10px 22px;
  border: none;
  border-radius: 16px;
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s;
  font-family: inherit;
}

.action-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.action-btn.listen {
  background: #5B9BD5;
  color: #fff;
}

.action-btn.restart {
  background: #EDE6D6;
  color: #2C2C2A;
}
</style>
