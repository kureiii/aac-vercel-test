import { useState } from 'react'

type Tile = { label: string; emoji: string; color: string }

const TILES: Tile[] = [
  { label: 'I', emoji: '🙋', color: '#FDE68A' },
  { label: 'want', emoji: '👉', color: '#BBF7D0' },
  { label: 'eat', emoji: '🍽️', color: '#BBF7D0' },
  { label: 'drink', emoji: '🥤', color: '#BBF7D0' },
  { label: 'play', emoji: '🧸', color: '#BBF7D0' },
  { label: 'more', emoji: '➕', color: '#BFDBFE' },
  { label: 'yes', emoji: '👍', color: '#BFDBFE' },
  { label: 'no', emoji: '👎', color: '#FECACA' },
  { label: 'help', emoji: '🆘', color: '#FECACA' },
  { label: 'happy', emoji: '😊', color: '#E9D5FF' },
  { label: 'sad', emoji: '😢', color: '#E9D5FF' },
  { label: 'bathroom', emoji: '🚻', color: '#FED7AA' },
]

function speak(text: string) {
  if (!('speechSynthesis' in window)) return
  window.speechSynthesis.cancel()
  const u = new SpeechSynthesisUtterance(text)
  u.rate = 0.9
  window.speechSynthesis.speak(u)
}

export default function App() {
  const [sentence, setSentence] = useState<string[]>([])

  const tap = (t: Tile) => {
    speak(t.label)
    setSentence((s) => [...s, t.label])
  }

  return (
    <main className="app">
      <header className="bar">
        <div className="strip" aria-live="polite">
          {sentence.length ? sentence.join(' ') : <span className="hint">Tap the pictures to build a sentence</span>}
        </div>
        <button className="ctl speak" onClick={() => speak(sentence.join(' '))} disabled={!sentence.length}>🔊 Speak</button>
        <button className="ctl" onClick={() => setSentence((s) => s.slice(0, -1))} disabled={!sentence.length}>⌫</button>
        <button className="ctl" onClick={() => setSentence([])} disabled={!sentence.length}>Clear</button>
      </header>

      <section className="grid">
        {TILES.map((t) => (
          <button key={t.label} className="tile" style={{ background: t.color }} onClick={() => tap(t)}>
            <span className="emoji" aria-hidden>{t.emoji}</span>
            <span className="label">{t.label}</span>
          </button>
        ))}
      </section>

      <footer className="foot">AAC test app · deployed on Vercel</footer>
    </main>
  )
}
