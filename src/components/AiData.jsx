import { useState } from 'react'
import Flashcards from './Flashcards'
import SqlSimulator from './SqlSimulator'
import { interviewCards, practiceCards } from '../data/aiDataCards'
import aiDataSql from '../data/aiDataSql'

const views = [
  { id: 'interview', label: `Interview cards (${interviewCards.length})` },
  { id: 'practice', label: `Practice cases (${practiceCards.length})` },
  { id: 'sql', label: `SQL lab (${aiDataSql.challenges.length})` },
]

export default function AiData() {
  const [view, setView] = useState(() => {
    const saved = localStorage.getItem('ai_data_view')
    return views.some(item => item.id === saved) ? saved : 'interview'
  })

  function chooseView(id) {
    setView(id)
    localStorage.setItem('ai_data_view', id)
  }

  return (
    <section aria-labelledby="ai-data-title" className="mx-auto max-w-4xl">
      <header className="px-4 pb-4">
        <h2 id="ai-data-title" className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">AI and Data</h2>
        <nav aria-label="AI and Data study modes" className="mt-4 flex flex-wrap gap-2">
          {views.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              onClick={() => chooseView(id)}
              aria-pressed={view === id}
              className={`min-h-11 cursor-pointer rounded-lg border px-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400 ${
                view === id
                  ? 'border-indigo-500 bg-indigo-600 text-white'
                  : 'border-gray-700 bg-gray-800 text-gray-300 hover:bg-gray-700'
              }`}
            >
              {label}
            </button>
          ))}
        </nav>
        <p className="mt-3 text-sm text-gray-300">
          {view === 'interview' && 'Past interview topics. Answer out loud before revealing the example.'}
          {view === 'practice' && 'New practice cases. Explain your approach, then check it against the answer.'}
          {view === 'sql' && 'Run your answers against a sample employee database.'}
        </p>
      </header>
      {view === 'sql' ? (
        <SqlSimulator dataset={aiDataSql} />
      ) : (
        <Flashcards
          key={view}
          data={view === 'interview' ? interviewCards : practiceCards}
          storagePrefix={`fc_ai_data_${view}`}
          showPriorityFilter={false}
        />
      )}
    </section>
  )
}
