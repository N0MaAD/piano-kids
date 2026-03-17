<script setup>
const props = defineProps({
  noteData: { type: Object, required: true },
  isActive: { type: Boolean, default: false },
  isPulsing: { type: Boolean, default: false },
  isWrong: { type: Boolean, default: false },
  isHighlighted: { type: Boolean, default: false },
})

const emit = defineEmits(['note-on', 'note-off'])

function handleStart(e) {
  e.preventDefault()
  emit('note-on', props.noteData.note)
}

function handleEnd(e) {
  e.preventDefault()
  emit('note-off', props.noteData.note)
}
</script>

<template>
  <button
    class="piano-key"
    :class="[
      noteData.type,
      { active: isActive, pulsing: isPulsing, wrong: isWrong, highlighted: isHighlighted },
    ]"
    :style="noteData.type === 'white' ? { '--key-color': noteData.color } : { '--accent-color': noteData.color }"
    @mousedown="handleStart"
    @mouseup="handleEnd"
    @mouseleave="handleEnd"
    @touchstart="handleStart"
    @touchend="handleEnd"
    @touchcancel="handleEnd"
  >
    <span class="note-name">{{ noteData.label || noteData.name }}</span>
    <span v-if="noteData.type === 'white'" class="key-hint">{{ noteData.key.toUpperCase() }}</span>
  </button>
</template>

<style scoped>
.piano-key {
  border: none;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-end;
  padding-bottom: 12px;
  font-family: inherit;
  transition: transform 0.05s, box-shadow 0.05s, filter 0.05s;
  -webkit-tap-highlight-color: transparent;
  user-select: none;
  touch-action: manipulation;
}

.piano-key.white {
  background: var(--key-color);
  width: 70px;
  min-width: 70px;
  height: 180px;
  border-radius: 0 0 12px 12px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15), inset 0 -4px 6px rgba(0, 0, 0, 0.1);
  z-index: 1;
  margin: 0 2px;
}

.piano-key.black {
  background: #2A2A2A;
  width: 42px;
  height: 110px;
  border-radius: 0 0 8px 8px;
  box-shadow: 0 3px 6px rgba(0, 0, 0, 0.3), inset 0 -3px 4px rgba(0, 0, 0, 0.2);
  z-index: 2;
  position: absolute;
  top: 0;
}

.piano-key.active {
  transform: translateY(3px);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.15);
}

.piano-key.pulsing {
  animation: pulse 0.8s ease-in-out infinite alternate;
}

.piano-key.wrong {
  animation: flash-wrong 0.3s ease;
}

.piano-key.highlighted {
  filter: brightness(1.3);
  transform: translateY(3px);
}

.note-name {
  font-size: 22px;
  font-weight: 800;
  color: #fff;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
}

.piano-key.black .note-name {
  font-size: 12px;
  font-weight: 700;
}

.key-hint {
  font-size: 13px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.7);
  margin-top: 4px;
}

@keyframes pulse {
  from {
    transform: scale(1);
    filter: brightness(1);
  }
  to {
    transform: scale(1.08);
    filter: brightness(1.25);
  }
}

@keyframes flash-wrong {
  0%, 100% { filter: brightness(1); }
  50% { filter: brightness(0.6) saturate(0) hue-rotate(0deg); background-color: #e74c3c; }
}

@media (max-width: 640px) {
  .piano-key.white {
    width: 48px;
    min-width: 48px;
    height: 140px;
  }
  .piano-key.black {
    width: 32px;
    height: 85px;
  }
  .note-name {
    font-size: 16px;
  }
}
</style>
