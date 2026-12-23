import { useEffect, useRef, useState } from 'react'
import { draftScope } from './draftScope'

interface StoredDraft<T> {
  data: T
  savedAt: string
}

const PREFIX = 'contractos:draft:'

function read<T>(key: string): StoredDraft<T> | null {
  try {
    const raw = localStorage.getItem(PREFIX + key)
    if (!raw) return null
    const parsed = JSON.parse(raw) as StoredDraft<T>
    return parsed && typeof parsed.savedAt === 'string' && 'data' in parsed ? parsed : null
  } catch {
    return null
  }
}

function write<T>(key: string, data: T): string | null {
  const savedAt = new Date().toISOString()
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify({ data, savedAt } satisfies StoredDraft<T>))
    return savedAt
  } catch {
    return null
  }
}

function remove(key: string) {
  try {
    localStorage.removeItem(PREFIX + key)
  } catch {
    // storage unavailable
  }
}

/** True when at least one value has been filled in, so an untouched form is never saved. */
export function hasContent(values: unknown): boolean {
  if (typeof values === 'string') return values.trim() !== ''
  if (typeof values === 'number') return true
  if (typeof values === 'boolean') return values
  if (Array.isArray(values)) return values.some(hasContent)
  if (values && typeof values === 'object') return Object.values(values).some(hasContent)
  return false
}

export interface FieldDraft<T> {
  /** A draft left from an earlier visit, waiting for the user to restore or discard it. */
  pending: { savedAt: string } | null
  /** When the current form was last written to this device. */
  savedAt: string | null
  /** Returns the saved values and stops offering them. */
  restore: () => T | null
  /** Writes the draft at once. False when there is nothing to keep or storage refused it. */
  saveNow: () => boolean
  /** Throws the saved draft away. */
  discard: () => void
  /** Call after a successful save: removes the draft and stops autosaving. */
  clear: () => void
}

/**
 * Keeps a half-filled form on this device (localStorage) so a dropped connection or a closed tab
 * does not lose it. Nothing is written while an old draft is waiting for a decision.
 */
export function useFieldDraft<T>(name: string, values: T, delayMs = 600): FieldDraft<T> {
  const [key] = useState(() => draftScope(localStorage.getItem('accessToken')) + name)
  const [stored, setStored] = useState<StoredDraft<T> | null>(() => read<T>(key))
  const [savedAt, setSavedAt] = useState<string | null>(null)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const stopped = useRef(false)
  const serialized = JSON.stringify(values)

  useEffect(() => {
    if (stored || stopped.current || !hasContent(values)) return
    timer.current = setTimeout(() => {
      const at = write(key, JSON.parse(serialized) as T)
      if (at) setSavedAt(at)
    }, delayMs)
    return () => clearTimeout(timer.current)
    // `values` is read through `serialized`.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [serialized, stored, key, delayMs])

  function saveNow() {
    if (stored || !hasContent(values)) return false
    const at = write(key, values)
    if (at) setSavedAt(at)
    return at !== null
  }

  function restore() {
    const data = stored?.data ?? null
    setStored(null)
    return data
  }

  function discard() {
    remove(key)
    setStored(null)
    setSavedAt(null)
  }

  function clear() {
    stopped.current = true
    clearTimeout(timer.current)
    discard()
  }

  return { pending: stored ? { savedAt: stored.savedAt } : null, savedAt, restore, saveNow, discard, clear }
}
