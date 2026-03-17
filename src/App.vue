<script setup>
import { ref, computed, watch } from 'vue'
import PianoKeyboard from './components/PianoKeyboard.vue'
import ModeSelector from './components/ModeSelector.vue'
import MelodyPicker from './components/MelodyPicker.vue'
import LearnFeedback from './components/LearnFeedback.vue'
import StarRating from './components/StarRating.vue'
import MidiIndicator from './components/MidiIndicator.vue'
import { usePiano } from './composables/usePiano.js'
import { useMelodies } from './composables/useMelodies.js'
import { useKeyboard } from './composables/useKeyboard.js'
import { useMidi } from './composables/useMidi.js'
import { notes } from './data/notes.js'

const { audioStarted, startAudio, playNote } = usePiano()

const mode = ref('free')
const activeNotes = ref({})
const displayNote = ref('')
const wrongNote = ref(null)
let displayTimeout = null
let wrongTimeout = null

const {
  melodies: melodyList,
  currentMelody,
  currentStep,
  progress,
  expectedNote,
  isComplete,
  isPlaying,
  feedbackMessage,
  feedbackType,
  starRating,
  selectMelody,
  resetMelody,
  checkNote,
  playFullMelody,
  stopPlayback,
} = useMelodies(playNote)

const currentMelodyId = computed(() => currentMelody.value?.id || null)

function handleNoteOn(noteStr, velocity = 0.7) {
  playNote(noteStr, velocity)
  activeNotes.value = { ...activeNotes.value, [noteStr]: true }

  // Show note name in free mode
  if (mode.value === 'free') {
    const nd = notes.find(n => n.note === noteStr)
    displayNote.value = nd ? (nd.label || nd.name) : noteStr
    clearTimeout(displayTimeout)
    displayTimeout = setTimeout(() => { displayNote.value = '' }, 1000)
  }

  // Check in learn mode
  if (mode.value === 'learn' && currentMelody.value && !isComplete.value) {
    const result = checkNote(noteStr)
    if (result === false) {
      wrongNote.value = noteStr
      clearTimeout(wrongTimeout)
      wrongTimeout = setTimeout(() => { wrongNote.value = null }, 300)
    }
  }
}

function handleNoteOff(noteStr) {
  const copy = { ...activeNotes.value }
  delete copy[noteStr]
  activeNotes.value = copy
}

// Keyboard input
useKeyboard(handleNoteOn, handleNoteOff)

// MIDI input
const { midiConnected, midiSupported } = useMidi(handleNoteOn)

// Reset melody when switching modes
watch(mode, () => {
  if (mode.value === 'free') {
    stopPlayback()
  }
})
</script>

<template>
  <!-- Welcome screen -->
  <div v-if="!audioStarted" class="welcome-screen" @click="startAudio" @touchstart.prevent="startAudio">
    <div class="welcome-content">
      <div class="welcome-icon">&#9835;</div>
      <h1 class="welcome-title">Mon Piano</h1>
      <p class="welcome-sub">Appuie pour jouer !</p>
    </div>
  </div>

  <!-- Main app -->
  <div v-else class="app">
    <MidiIndicator :connected="midiConnected" :supported="midiSupported" />

    <h1 class="app-title">Mon Piano</h1>

    <ModeSelector :mode="mode" @update:mode="mode = $event" />

    <!-- Free mode display -->
    <div v-if="mode === 'free'" class="note-display">
      <span v-if="displayNote" class="current-note">{{ displayNote }}</span>
    </div>

    <!-- Learn mode controls -->
    <template v-if="mode === 'learn'">
      <MelodyPicker :current-melody-id="currentMelodyId" @select="selectMelody" />

      <template v-if="currentMelody">
        <LearnFeedback
          :message="feedbackMessage"
          :type="feedbackType"
          :progress="progress"
          :is-playing="isPlaying"
          @listen="playFullMelody"
          @restart="resetMelody"
        />

        <StarRating v-if="isComplete" :rating="starRating" />
      </template>
    </template>

    <!-- Piano keyboard -->
    <PianoKeyboard
      :active-notes="activeNotes"
      :expected-note="mode === 'learn' && currentMelody && !isComplete ? expectedNote : null"
      :wrong-note="wrongNote"
      @note-on="handleNoteOn"
      @note-off="handleNoteOff"
    />
  </div>
</template>

<style scoped>
.welcome-screen {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  background: #FFFBF0;
}

.welcome-content {
  text-align: center;
}

.welcome-icon {
  font-size: 80px;
  margin-bottom: 16px;
  animation: bounce 1.5s ease-in-out infinite;
}

.welcome-title {
  font-size: 42px;
  font-weight: 800;
  color: #2C2C2A;
  margin: 0 0 12px;
}

.welcome-sub {
  font-size: 24px;
  font-weight: 600;
  color: #5B9BD5;
  margin: 0;
}

.app {
  max-width: 900px;
  margin: 0 auto;
  padding: 16px;
  position: relative;
}

.app-title {
  text-align: center;
  font-size: 32px;
  font-weight: 800;
  color: #2C2C2A;
  margin: 0 0 4px;
}

.note-display {
  text-align: center;
  min-height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.current-note {
  font-size: 48px;
  font-weight: 800;
  color: #3498DB;
  animation: pop-in 0.15s ease;
}

@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-12px); }
}

@keyframes pop-in {
  from { transform: scale(0.7); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
}
</style>
