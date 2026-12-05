import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

const STORAGE_KEY = 'khazana.compare.v1'
const MAX_ITEMS = 4

const CompareContext = createContext(null)

function readStored() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed.slice(0, MAX_ITEMS) : []
  } catch {
    return []
  }
}

export function CompareProvider({ children }) {
  const [slugs, setSlugs] = useState(readStored)
  const [notice, setNotice] = useState('')

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(slugs))
    } catch {
      /* storage may be blocked in private modes — comparison still works in memory */
    }
  }, [slugs])

  useEffect(() => {
    if (!notice) return undefined
    const timer = setTimeout(() => setNotice(''), 3200)
    return () => clearTimeout(timer)
  }, [notice])

  const toggle = useCallback((slug) => {
    setSlugs((current) => {
      if (current.includes(slug)) return current.filter((item) => item !== slug)
      if (current.length >= MAX_ITEMS) {
        setNotice(`You can compare up to ${MAX_ITEMS} devices. Remove one to add another.`)
        return current
      }
      return [...current, slug]
    })
  }, [])

  const remove = useCallback((slug) => {
    setSlugs((current) => current.filter((item) => item !== slug))
  }, [])

  const clear = useCallback(() => setSlugs([]), [])

  const value = useMemo(
    () => ({
      slugs,
      count: slugs.length,
      max: MAX_ITEMS,
      has: (slug) => slugs.includes(slug),
      toggle,
      remove,
      clear,
      notice,
      dismissNotice: () => setNotice(''),
    }),
    [slugs, notice, toggle, remove, clear],
  )

  return <CompareContext.Provider value={value}>{children}</CompareContext.Provider>
}

export function useCompare() {
  const context = useContext(CompareContext)
  if (!context) throw new Error('useCompare must be used inside CompareProvider')
  return context
}
