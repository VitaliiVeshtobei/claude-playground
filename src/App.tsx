import { useEffect, useState } from 'react'
import { fetchCharacters, type Character } from './api/rickAndMorty'
import { CharacterCard } from './components/CharacterCard'

type State =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'success'; characters: Character[] }

function App() {
  const [state, setState] = useState<State>({ status: 'loading' })

  useEffect(() => {
    const controller = new AbortController()
    fetchCharacters(controller.signal)
      .then((characters) => setState({ status: 'success', characters }))
      .catch((error: unknown) => {
        if (controller.signal.aborted) return
        const message = error instanceof Error ? error.message : String(error)
        setState({ status: 'error', message })
      })
    return () => controller.abort()
  }, [])

  return (
    <main className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="mb-6 text-3xl font-semibold text-gray-900">
        Characters — Rick and Morty
      </h1>

      {state.status === 'loading' && (
        <div role="status" className="flex items-center gap-3 text-gray-600">
          <span className="size-6 animate-spin rounded-full border-4 border-gray-300 border-t-gray-700" />
          Loading characters…
        </div>
      )}

      {state.status === 'error' && (
        <p role="alert" className="text-red-700">
          Could not load characters. {state.message}
        </p>
      )}

      {state.status === 'success' && (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {state.characters.map((character) => (
            <CharacterCard key={character.id} character={character} />
          ))}
        </div>
      )}
    </main>
  )
}

export default App
