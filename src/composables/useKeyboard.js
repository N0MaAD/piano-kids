import { onMounted, onUnmounted } from 'vue'
import { keyToNote } from '../data/notes.js'

export function useKeyboard(onNoteOn, onNoteOff) {
  const pressedKeys = new Set()

  function handleKeyDown(e) {
    if (e.repeat) return
    const key = e.key.toLowerCase()
    if (keyToNote[key] && !pressedKeys.has(key)) {
      pressedKeys.add(key)
      onNoteOn(keyToNote[key].note)
    }
  }

  function handleKeyUp(e) {
    const key = e.key.toLowerCase()
    if (keyToNote[key]) {
      pressedKeys.delete(key)
      if (onNoteOff) onNoteOff(keyToNote[key].note)
    }
  }

  onMounted(() => {
    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('keyup', handleKeyUp)
  })

  onUnmounted(() => {
    window.removeEventListener('keydown', handleKeyDown)
    window.removeEventListener('keyup', handleKeyUp)
  })
}
