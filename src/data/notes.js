export const notes = [
  { name: 'Do', note: 'C4', frequency: 261.63, color: '#E74C3C', key: 'q', midi: 60, type: 'white' },
  { name: 'Do#', note: 'C#4', frequency: 277.18, color: '#3A3A3A', key: 'z', midi: 61, type: 'black' },
  { name: 'Ré', note: 'D4', frequency: 293.66, color: '#F39C12', key: 'd', midi: 62, type: 'white' },
  { name: 'Ré#', note: 'D#4', frequency: 311.13, color: '#3A3A3A', key: 'e', midi: 63, type: 'black' },
  { name: 'Mi', note: 'E4', frequency: 329.63, color: '#2ECC71', key: 'f', midi: 64, type: 'white' },
  { name: 'Fa', note: 'F4', frequency: 349.23, color: '#1ABC9C', key: 'g', midi: 65, type: 'white' },
  { name: 'Fa#', note: 'F#4', frequency: 369.99, color: '#3A3A3A', key: 't', midi: 66, type: 'black' },
  { name: 'Sol', note: 'G4', frequency: 392.0, color: '#3498DB', key: 'h', midi: 67, type: 'white' },
  { name: 'Sol#', note: 'G#4', frequency: 415.3, color: '#3A3A3A', key: 'y', midi: 68, type: 'black' },
  { name: 'La', note: 'A4', frequency: 440.0, color: '#9B59B6', key: 'j', midi: 69, type: 'white' },
  { name: 'La#', note: 'A#4', frequency: 466.16, color: '#3A3A3A', key: 'u', midi: 70, type: 'black' },
  { name: 'Si', note: 'B4', frequency: 493.88, color: '#E91E8C', key: 'k', midi: 71, type: 'white' },
  { name: 'Do', note: 'C5', frequency: 523.25, color: '#FF6F61', key: 'l', midi: 72, type: 'white', label: 'Do+' },
]

export const whiteNotes = notes.filter(n => n.type === 'white')
export const blackNotes = notes.filter(n => n.type === 'black')

// Map keyboard key to note
export const keyToNote = Object.fromEntries(notes.map(n => [n.key, n]))

// Map MIDI number to note
export const midiToNote = Object.fromEntries(notes.map(n => [n.midi, n]))
