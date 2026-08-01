import { createContext, useContext, useEffect, useState, useCallback } from 'react'

const HeartsContext = createContext(null)
const STORAGE_KEY = 'museum-hidden-hearts-found'
const TOTAL_HEARTS = 5

export function HeartsProvider({ children }) {
  const [found, setFound] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      return raw ? JSON.parse(raw) : []
    } catch {
      return []
    }
  })
  const [unlocked, setUnlocked] = useState(false)
  const [justCompleted, setJustCompleted] = useState(false)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(found))
    } catch {
      /* ignore storage errors (private mode, etc.) */
    }
  }, [found])

  const collect = useCallback((id) => {
    setFound((prev) => {
      if (prev.includes(id)) return prev
      const next = [...prev, id]
      if (next.length >= TOTAL_HEARTS) {
        setJustCompleted(true)
      }
      return next
    })
  }, [])

  const dismissCompletion = useCallback(() => setJustCompleted(false), [])
  const openRoom = useCallback(() => setUnlocked(true), [])
  const closeRoom = useCallback(() => setUnlocked(false), [])

  const value = {
    found,
    total: TOTAL_HEARTS,
    collect,
    unlocked,
    openRoom,
    closeRoom,
    justCompleted,
    dismissCompletion,
  }

  return <HeartsContext.Provider value={value}>{children}</HeartsContext.Provider>
}

export function useHiddenHearts() {
  const ctx = useContext(HeartsContext)
  if (!ctx) throw new Error('useHiddenHearts must be used within a HeartsProvider')
  return ctx
}
