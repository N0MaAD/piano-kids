<script setup>
defineProps({
  connected: { type: Boolean, default: false },
  supported: { type: Boolean, default: true },
})
</script>

<template>
  <div class="midi-indicator">
    <template v-if="!supported">
      <span class="midi-badge unsupported">MIDI non supporté</span>
    </template>
    <template v-else-if="connected">
      <span class="midi-badge connected">🎹 Connecté</span>
    </template>
    <template v-else>
      <span class="midi-badge disconnected">MIDI non détecté</span>
    </template>
  </div>
</template>

<style scoped>
.midi-indicator {
  position: absolute;
  top: 12px;
  right: 16px;
}

.midi-badge {
  font-size: 13px;
  font-weight: 600;
  padding: 4px 12px;
  border-radius: 12px;
}

.midi-badge.connected {
  background: #d4edda;
  color: #1a7a3a;
}

.midi-badge.disconnected {
  background: #eee;
  color: #999;
}

.midi-badge.unsupported {
  background: #fff3cd;
  color: #856404;
}
</style>
