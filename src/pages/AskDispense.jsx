import { useState } from 'react'
import api from '../api'

// Domande sulle dispense del corso: la risposta arriva dal workflow RAG di n8n,
// passando dal nostro backend Laravel.
export default function AskDispense() {
  const [question, setQuestion] = useState('')
  const [answer, setAnswer] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  async function handleSubmit(e) {
    e.preventDefault()
    setError(null)
    setAnswer(null)
    setLoading(true)
    try {
      const json = await api.post('/ai/dispense', { question })
      setAnswer(json.answer)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="card">
      <h1>Chiedi alle dispense</h1>
      <p>Fai una domanda sugli argomenti del corso: la risposta viene cercata nelle dispense.</p>

      <form onSubmit={handleSubmit} className="chat-form">
        <input
          type="text"
          value={question}
          maxLength={500}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Es. che differenza c'è tra PUT e PATCH?"
        />
        <button type="submit" disabled={loading || question.trim() === ''}>
          {loading ? 'Cerco…' : 'Chiedi'}
        </button>
      </form>

      {error && <p className="error">{error}</p>}
      {answer && <p className="msg assistant">{answer}</p>}
      {answer && <p className="hint">Risposta generata dalle dispense del corso: verifica sulle fonti indicate.</p>}
    </div>
  )
}
