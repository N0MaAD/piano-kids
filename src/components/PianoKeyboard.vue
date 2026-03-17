<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import PianoKey from './PianoKey.vue'
import { notes, whiteNotes, blackNotes } from '../data/notes.js'

const props = defineProps({
  activeNotes: { type: Object, default: () => ({}) },
  expectedNote: { type: String, default: null },
  wrongNote: { type: String, default: null },
  highlightedNote: { type: String, default: null },
})

const emit = defineEmits(['note-on', 'note-off'])

// Positions for black keys relative to white key positions
// Black keys sit between specific white keys
// White keys: Do(0) Ré(1) Mi(2) Fa(3) Sol(4) La(5) Si(6) Do+(7)
// Do# between Do-Ré, Ré# between Ré-Mi, Fa# between Fa-Sol, Sol# between Sol-La, La# between La-Si
const blackKeyPositions = {
  'C#4': 0, // between Do and Ré
  'D#4': 1, // between Ré and Mi
  'F#4': 3, // between Fa and Sol
  'G#4': 4, // between Sol and La
  'A#4': 5, // between La and Si
}

function getBlackKeyStyle(note) {
  const whiteIndex = blackKeyPositions[note.note]
  // Each white key is 74px (70px + 2*2px margin). Black key is 42px, centered on the gap
  const left = (whiteIndex + 1) * 74 - 21
  return { left: `${left}px` }
}

// Melody highlight from playback
const melodyHighlight = ref(null)

function onMelodyHighlight(e) {
  melodyHighlight.value = e.detail.note
}

onMounted(() => {
  window.addEventListener('melody-highlight', onMelodyHighlight)
})

onUnmounted(() => {
  window.removeEventListener('melody-highlight', onMelodyHighlight)
})

function isHighlighted(noteStr) {
  return melodyHighlight.value === noteStr || props.highlightedNote === noteStr
}
</script>

<template>
  <div class="keyboard-container">
    <div class="keyboard">
      <!-- White keys -->
      <PianoKey
        v-for="note in whiteNotes"
        :key="note.note"
        :note-data="note"
        :is-active="!!activeNotes[note.note]"
        :is-pulsing="expectedNote === note.note"
        :is-wrong="wrongNote === note.note"
        :is-highlighted="isHighlighted(note.note)"
        @note-on="emit('note-on', $event)"
        @note-off="emit('note-off', $event)"
      />
      <!-- Black keys -->
      <PianoKey
        v-for="note in blackNotes"
        :key="note.note"
        :note-data="note"
        :is-active="!!activeNotes[note.note]"
        :is-pulsing="expectedNote === note.note"
        :is-wrong="wrongNote === note.note"
        :is-highlighted="isHighlighted(note.note)"
        :style="getBlackKeyStyle(note)"
        @note-on="emit('note-on', $event)"
        @note-off="emit('note-off', $event)"
      />
    </div>
  </div>
</template>

<style scoped>
.keyboard-container {
  overflow-x: auto;
  padding: 16px 0;
  display: flex;
  justify-content: center;
}

.keyboard {
  position: relative;
  display: flex;
  padding-top: 0;
}

@media (max-width: 640px) {
  .keyboard-container {
    justify-content: flex-start;
    padding: 16px;
  }
}
</style>
