const API_URL = 'https://rickandmortyapi.com/api/character'

export interface Character {
  id: number
  name: string
  image: string
}

interface CharacterPage {
  results: Character[]
}

// The first page of /character holds 20 characters.
export async function fetchCharacters(signal: AbortSignal): Promise<Character[]> {
  const response = await fetch(API_URL, { signal })
  if (!response.ok) {
    // statusText is empty over HTTP/2, so add it only when present.
    const statusText = response.statusText ? ` ${response.statusText}` : ''
    throw new Error(`Request failed: ${response.status}${statusText}`)
  }
  const json = (await response.json()) as Partial<CharacterPage> | null
  if (!Array.isArray(json?.results)) {
    throw new Error('Unexpected response: no results list')
  }
  return json.results
}
