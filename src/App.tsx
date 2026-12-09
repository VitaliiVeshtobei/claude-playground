import { useEffect, useState } from 'react'
import { fetchCharacters, type Character } from './api/rickAndMorty'
import { CharacterCard } from './components/CharacterCard'
import { CharacterModal } from './components/CharacterModal'
import { ThemeToggle } from './components/ThemeToggle'

const SEARCH_DELAY_MS = 300

// Result of the last finished request, with the inputs it was made for.
type Result = { query: string; attempt: number } & (
  | { status: 'error'; message: string }
  | { status: 'success'; characters: Character[]; total: number }
)

function App() {
  const [result, setResult] = useState<Result | null>(null)
  const [query, setQuery] = useState('')
  const [debouncedQuery, setDebouncedQuery] = useState('')
  // Bumped by the Retry button to run the same request again.
  const [attempt, setAttempt] = useState(0)
  // The character shown in the details dialog.
  const [selected, setSelected] = useState<Character | null>(null)

  useEffect(() => {
    // Trim here so that edge spaces do not start a new request.
    const timer = setTimeout(
      () => setDebouncedQuery(query.trim()),
      SEARCH_DELAY_MS,
    )
    return () => clearTimeout(timer)
  }, [query])

  useEffect(() => {
    const controller = new AbortController()
    fetchCharacters(controller.signal, debouncedQuery)
      .then(({ characters, total }) =>
        setResult({
          status: 'success',
          characters,
          total,
          query: debouncedQuery,
          attempt,
        }),
      )
      .catch((error: unknown) => {
        if (controller.signal.aborted) return
        const message = error instanceof Error ? error.message : String(error)
        setResult({ status: 'error', message, query: debouncedQuery, attempt })
      })
    return () => controller.abort()
  }, [debouncedQuery, attempt])

  // Loading until a result for the current query and attempt arrives.
  const isLoading =
    !result || result.query !== debouncedQuery || result.attempt !== attempt
  // While a new search loads, keep the previous cards on screen.
  const shown = result?.status === 'success' ? result : null

  return (
    <main className="mx-auto max-w-7xl px-4 py-8">
      <div className="mb-6 flex items-center justify-between gap-4">
        <h1 className="text-3xl font-semibold text-gray-900 dark:text-gray-100">
          Characters — Rick and Morty
        </h1>
        <ThemeToggle />
      </div>

      <input
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        aria-label="Search by name"
        placeholder="Search by name…"
        className="mb-4 w-full max-w-md rounded-lg border border-gray-300 bg-white px-4 py-2 text-gray-900 focus:border-gray-500 focus:outline-none dark:border-gray-600 dark:bg-gray-900 dark:text-gray-100 dark:placeholder:text-gray-500 dark:focus:border-gray-400"
      />

      {isLoading && (
        <div role="status" className="mb-4 flex items-center gap-3 text-gray-600 dark:text-gray-300">
          <span className="size-6 animate-spin rounded-full border-4 border-gray-300 border-t-gray-700 dark:border-gray-600 dark:border-t-gray-200" />
          Loading characters…
        </div>
      )}

      {!isLoading && result.status === 'error' && (
        <div role="alert" className="flex items-center gap-4 text-red-700 dark:text-red-400">
          <p>Could not load characters. {result.message}</p>
          <button
            type="button"
            onClick={() => setAttempt((value) => value + 1)}
            className="rounded-lg border border-red-300 px-3 py-1 hover:bg-red-50 dark:border-red-800 dark:hover:bg-red-950"
          >
            Retry
          </button>
        </div>
      )}

      {shown && shown.characters.length === 0 && !isLoading && (
        <p className="text-gray-600 dark:text-gray-300">
          {shown.query
            ? `No characters found for "${shown.query}".`
            : 'No characters found.'}
        </p>
      )}

      {shown && shown.characters.length > 0 && (
        <div className={isLoading ? 'opacity-50 transition-opacity' : undefined}>
          {shown.total > shown.characters.length && (
            <p className="mb-4 text-sm text-gray-600 dark:text-gray-400">
              Showing {shown.characters.length} of {shown.total} characters.
            </p>
          )}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {shown.characters.map((character) => (
              <CharacterCard
                key={character.id}
                character={character}
                onSelect={setSelected}
              />
            ))}
          </div>
        </div>
      )}

      {selected && (
        <CharacterModal
          character={selected}
          onClose={() => setSelected(null)}
        />
      )}
    </main>
  )
}

export default App
