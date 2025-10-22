import React from 'react'
import { predictStress, trainModel } from '../lib/api.js'

const EXAMPLES = [
  "Exams are near and I feel overwhelmed with deadlines.",
  "I had a peaceful walk and felt relaxed after a long day.",
  "My manager keeps pushing unrealistic targets, I’m anxious.",
  "I enjoyed reading a book and felt calm before sleep."
]

export default function StressForm({ onResult }) {
  const [text, setText] = React.useState('')
  const [loading, setLoading] = React.useState(false)
  const [training, setTraining] = React.useState(false)
  const len = text.trim().length
  const canPredict = len >= 5

  async function handlePredict() {
    try {
      setLoading(true)
      const data = await predictStress(text.trim())
      onResult?.(data)
    } catch (e) {
      alert(e.message || 'Prediction failed')
    } finally {
      setLoading(false)
    }
  }

  async function handleTrain() {
    try {
      setTraining(true)
      const data = await trainModel()
      const f1 = data?.metrics?.f1
      alert(`Model trained. F1=${typeof f1 === 'number' ? f1.toFixed(3) : 'n/a'}`)
    } catch (e) {
      alert(e.message || 'Training failed')
    } finally {
      setTraining(false)
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold">Write your thoughts</h2>
        <button onClick={handleTrain} disabled={training} className="btn btn-outline">
          {training ? 'Training…' : 'Train model'}
        </button>
      </div>

      <textarea
        value={text}
        onChange={e => setText(e.target.value)}
        rows={6}
        placeholder="E.g., I felt overwhelmed by exams and barely slept…"
        className="input"
      />

      <div className="mt-2 flex items-center justify-between text-xs text-slate-500">
        <span>{len} characters</span>
        <span>Min 5 to analyze</span>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <button onClick={handlePredict} disabled={!canPredict || loading} className="btn btn-primary">
          {loading ? 'Analyzing…' : 'Analyze Stress'}
        </button>
        <button onClick={() => setText('')} className="btn btn-outline">Clear</button>
        <div className="ml-auto flex gap-2">
          {EXAMPLES.map((ex, i) => (
            <button
              key={i}
              onClick={() => setText(ex)}
              className="btn btn-outline text-xs"
              title="Use example"
            >
              Example {i+1}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
