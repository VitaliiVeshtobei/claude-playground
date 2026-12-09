const API_URL = 'https://rickandmortyapi.com/api/character'

export interface CharacterPlace {
  name: string
  url: string
}

export interface Character {
  id: number
  name: string
  status: string
  species: string
  type: string
  gender: string
  origin: CharacterPlace
  location: CharacterPlace
  image: string
  // URLs of the episodes the character appears in.
  episode: string[]
  url: string
  // ISO date when the character was added to the API.
  created: string
}

export interface CharacterSearchResult {
  // Up to 20 characters: the first page of results.
  characters: Character[]
  // All matches on the server, across all pages.
  total: number
}

interface CharacterPage {
  info: { count: number }
  results: Character[]
}

// The first page of /character holds up to 20 characters.
// A non-empty name filters by name on the server.
export async function fetchCharacters(
  signal: AbortSignal,
  name = '',
): Promise<CharacterSearchResult> {
  const trimmedName = name.trim()
  const url = trimmedName
    ? `${API_URL}?${new URLSearchParams({ name: trimmedName })}`
    : API_URL
  const response = await fetch(url, { signal })
  // The API answers 404 with {"error":"There is nothing here"} when no
  // character matches the name filter. Any other 404 is a real error.
  if (response.status === 404 && trimmedName && (await isNothingFound(response))) {
    return { characters: [], total: 0 }
  }
  if (!response.ok) {
    // statusText is empty over HTTP/2, so add it only when present.
    const statusText = response.statusText ? ` ${response.statusText}` : ''
    throw new Error(`Request failed: ${response.status}${statusText}`)
  }
  const json = (await response.json()) as Partial<CharacterPage> | null
  if (!Array.isArray(json?.results)) {
    throw new Error('Unexpected response: no results list')
  }
  const count = json.info?.count
  return {
    characters: json.results,
    total: typeof count === 'number' ? count : json.results.length,
  }
}

const NOTHING_FOUND = 'There is nothing here'

// Reads a clone, so the original body stays readable for error handling.
async function isNothingFound(response: Response): Promise<boolean> {
  try {
    const body = (await response.clone().json()) as { error?: unknown } | null
    return body?.error === NOTHING_FOUND
  } catch {
    return false
  }
}
