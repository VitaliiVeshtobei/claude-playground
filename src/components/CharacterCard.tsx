import type { Character } from '../api/rickAndMorty'

interface CharacterCardProps {
  character: Character
  onSelect: (character: Character) => void
}

export function CharacterCard({ character, onSelect }: CharacterCardProps) {
  return (
    <article className="relative overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm transition-shadow focus-within:ring-2 focus-within:ring-gray-500 hover:shadow-md dark:border-gray-700 dark:bg-gray-800 dark:focus-within:ring-gray-400">
      <img
        src={character.image}
        alt=""
        loading="lazy"
        className="aspect-square w-full bg-gray-100 object-cover dark:bg-gray-700"
      />
      <h2 className="line-clamp-2 p-3 text-base font-medium text-gray-900 dark:text-gray-100">
        {/* The ::after overlay stretches the button over the whole card. */}
        <button
          type="button"
          onClick={() => onSelect(character)}
          aria-label={`Show details for ${character.name}`}
          className="text-left after:absolute after:inset-0 after:content-[''] focus:outline-none"
        >
          {character.name}
        </button>
      </h2>
    </article>
  )
}
