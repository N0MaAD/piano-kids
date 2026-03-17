import { ref } from 'vue'
import * as Tone from 'tone'

const audioStarted = ref(false)
let synth = null

export function usePiano() {
  async function startAudio() {
    await Tone.start()
    synth = new Tone.Synth({
      oscillator: { type: 'triangle' },
      envelope: {
        attack: 0.02,
        decay: 0.3,
        sustain: 0.2,
        release: 0.8,
      },
      volume: -8,
    }).toDestination()
    audioStarted.value = true
  }

  function playNote(noteStr, velocity = 0.7) {
    if (!synth || !audioStarted.value) return
    synth.volume.value = -8 + (velocity - 0.7) * 12
    synth.triggerAttackRelease(noteStr, '8n')
  }

  return { audioStarted, startAudio, playNote }
}
