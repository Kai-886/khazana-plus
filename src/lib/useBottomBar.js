import { useEffect } from 'react'

/**
 * Marks the document while a fixed bottom bar is on screen so the footer can
 * reserve space for it instead of being covered at the end of the page.
 */
export function useBottomBar(active) {
  useEffect(() => {
    if (!active) return undefined
    document.body.classList.add('has-bottom-bar')
    return () => document.body.classList.remove('has-bottom-bar')
  }, [active])
}
