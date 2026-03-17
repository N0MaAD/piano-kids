import { ref, computed } from 'vue'
import { melodies } from '../data/melodies.js'

export function useMelodies(playNoteFn) {
  const currentMelody = ref(null)
  const currentStep = ref(0)
  const wrongCount = ref(0)
  const totalAttempts = ref(0)
  const isComplete = ref(false)
  const isPlaying = ref(false)
  const feedbackMessage = ref('')
  const feedbackType = ref('') // 'success' | 'error' | ''

  const encouragements = ['Super !', 'Bravo !', 'Continue !', 'Génial !', 'Très bien !']

  const progress = computed(() => {
    if (!currentMelody.value) return 0
    return Math.round((currentStep.value / currentMelody.value.notes.length) * 100)
  })

  const expectedNote = computed(() => {
    if (!currentMelody.value || isComplete.value) return null
    return currentMelody.value.notes[currentStep.value] || null
  })

  const starRating = computed(() => {
    if (totalAttempts.value === 0) return 5
    const ratio = 1 - wrongCount.value / totalAttempts.value
    if (ratio >= 0.95) return 5
    if (ratio >= 0.8) return 4
    if (ratio >= 0.6) return 3
    if (ratio >= 0.4) return 2
    return 1
  })

  function selectMelody(melodyId) {
    currentMelody.value = melodies.find(m => m.id === melodyId) || null
    resetMelody()
  }

  function resetMelody() {
    currentStep.value = 0
    wrongCount.value = 0
    totalAttempts.value = 0
    isComplete.value = false
    feedbackMessage.value = ''
    feedbackType.value = ''
  }

  function checkNote(playedNote) {
    if (!currentMelody.value || isComplete.value || isPlaying.value) return null

    totalAttempts.value++
    const expected = expectedNote.value

    if (playedNote === expected) {
      const msg = encouragements[Math.floor(Math.random() * encouragements.length)]
      feedbackMessage.value = msg
      feedbackType.value = 'success'
      currentStep.value++

      if (currentStep.value >= currentMelody.value.notes.length) {
        isComplete.value = true
        feedbackMessage.value = 'Bravo, c\'est parfait !'
        feedbackType.value = 'complete'
      }
      return true
    } else {
      wrongCount.value++
      feedbackMessage.value = 'Essaie la touche qui brille !'
      feedbackType.value = 'error'
      return false
    }
  }

  async function playFullMelody() {
    if (!currentMelody.value || isPlaying.value) return
    isPlaying.value = true

    for (let i = 0; i < currentMelody.value.notes.length; i++) {
      if (!isPlaying.value) break
      const note = currentMelody.value.notes[i]
      playNoteFn(note)
      // Emit event for highlighting
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('melody-highlight', { detail: { note } }))
      }
      await new Promise(r => setTimeout(r, 400))
    }
    // Clear highlight
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('melody-highlight', { detail: { note: null } }))
    }
    isPlaying.value = false
  }

  function stopPlayback() {
    isPlaying.value = false
  }

  return {
    melodies,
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
  }
}
