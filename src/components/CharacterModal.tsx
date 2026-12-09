import { useEffect, useId, useRef, type ReactNode } from 'react'
import type { Character, CharacterPlace } from '../api/rickAndMorty'

const EMPTY = '—'

interface CharacterModalProps {
  character: Character
  onClose: () => void
}

// Shows EMPTY instead of missing or blank values.
function display(value: string | null | undefined): string {
  const text = value?.trim()
  return text ? text : EMPTY
}

function formatDate(value: string | null | undefined): string {
  if (!value) return EMPTY
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return EMPTY
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

// The episode number is the last part of its URL: .../episode/12 → "12".
function episodeLabel(url: string): string {
  return url.split('/').filter(Boolean).pop() ?? url
}

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="text-blue-700 underline hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300"
    >
      {children}
    </a>
  )
}

function Place({ place }: { place: CharacterPlace | null | undefined }) {
  const name = display(place?.name)
  const url = place?.url?.trim()
  return url ? <ExternalLink href={url}>{name}</ExternalLink> : <>{name}</>
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[7rem_1fr] gap-2 py-2">
      <dt className="font-medium text-gray-600 dark:text-gray-400">{label}</dt>
      <dd className="break-words text-gray-900 dark:text-gray-100">{children}</dd>
    </div>
  )
}

export function CharacterModal({ character, onClose }: CharacterModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  const episodes = character.episode ?? []
  const apiUrl = character.url?.trim()

  useEffect(() => {
    const dialog = dialogRef.current
    // StrictMode runs effects twice in dev: open only once.
    if (dialog && !dialog.open) dialog.showModal()
  }, [])

  return (
    // Escape and the × button both close the dialog and fire `close`.
    <dialog
      ref={dialogRef}
      onClose={onClose}
      aria-labelledby={titleId}
      className="m-auto max-h-[90vh] w-[calc(100%-2rem)] max-w-lg overflow-y-auto rounded-lg bg-white p-0 shadow-xl backdrop:bg-black/60 dark:bg-gray-800"
    >
      <div className="relative">
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label="Close"
          className="absolute top-3 right-3 flex size-9 items-center justify-center rounded-full bg-white/90 text-gray-700 hover:bg-white focus:ring-2 focus:ring-gray-500 focus:outline-none dark:bg-gray-900/90 dark:text-gray-200 dark:hover:bg-gray-900"
        >
          {/* An SVG cross is symmetric, unlike the × glyph, whose position depends on the font. */}
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="size-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          >
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>

        <img
          src={character.image}
          alt=""
          className="aspect-square w-full bg-gray-100 object-cover dark:bg-gray-700"
        />

        <div className="p-5">
          <h2
            id={titleId}
            className="mb-3 text-2xl font-semibold text-gray-900 dark:text-gray-100"
          >
            {display(character.name)}
          </h2>

          <dl className="divide-y divide-gray-200 text-sm dark:divide-gray-700">
            <Field label="Status">{display(character.status)}</Field>
            <Field label="Species">{display(character.species)}</Field>
            <Field label="Type">{display(character.type)}</Field>
            <Field label="Gender">{display(character.gender)}</Field>
            <Field label="Origin">
              <Place place={character.origin} />
            </Field>
            <Field label="Location">
              <Place place={character.location} />
            </Field>
            <Field label={`Episodes (${episodes.length})`}>
              {episodes.length === 0 ? (
                EMPTY
              ) : (
                <span className="flex flex-wrap gap-x-2 gap-y-1">
                  {episodes.map((url) => (
                    <ExternalLink key={url} href={url}>
                      {episodeLabel(url)}
                    </ExternalLink>
                  ))}
                </span>
              )}
            </Field>
            <Field label="API URL">
              {apiUrl ? <ExternalLink href={apiUrl}>{apiUrl}</ExternalLink> : EMPTY}
            </Field>
            <Field label="Created">{formatDate(character.created)}</Field>
          </dl>
        </div>
      </div>
    </dialog>
  )
}
