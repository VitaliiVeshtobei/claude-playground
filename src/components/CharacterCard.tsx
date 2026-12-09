import type { Character } from '../api/rickAndMorty'

interface CharacterCardProps {
  character: Character
}

export function CharacterCard({ character }: CharacterCardProps) {
  return (
    <article className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-800">
      <img
        src={character.image}
        alt=""
        loading="lazy"
        className="aspect-square w-full bg-gray-100 object-cover dark:bg-gray-700"
      />
      <h2 className="line-clamp-2 p-3 text-base font-medium text-gray-900 dark:text-gray-100">
        {character.name}
      </h2>
    </article>
  )
}
