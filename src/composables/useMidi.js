import { ref, onMounted, onUnmounted } from 'vue'
import { midiToNote } from '../data/notes.js'

export function useMidi(onNoteOn) {
  const midiConnected = ref(false)
  const midiSupported = ref(true)
  let midiAccess = null

  function handleMidiMessage(event) {
    const [status, noteNumber, velocity] = event.data
    const command = status & 0xf0

    // noteOn with velocity > 0
    if (command === 0x90 && velocity > 0) {
      const noteData = midiToNote[noteNumber]
      if (noteData) {
        const normalizedVelocity = velocity / 127
        onNoteOn(noteData.note, normalizedVelocity)
      }
    }
  }

  function connectInputs() {
    if (!midiAccess) return
    let hasInput = false
    for (const input of midiAccess.inputs.values()) {
      input.onmidimessage = handleMidiMessage
      hasInput = true
    }
    midiConnected.value = hasInput
  }

  async function init() {
    if (!navigator.requestMIDIAccess) {
      midiSupported.value = false
      return
    }
    try {
      midiAccess = await navigator.requestMIDIAccess()
      connectInputs()
      midiAccess.onstatechange = () => {
        connectInputs()
      }
    } catch {
      midiSupported.value = false
    }
  }

  onMounted(init)

  onUnmounted(() => {
    if (midiAccess) {
      for (const input of midiAccess.inputs.values()) {
        input.onmidimessage = null
      }
    }
  })

  return { midiConnected, midiSupported }
}
