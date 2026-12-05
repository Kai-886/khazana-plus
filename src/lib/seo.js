import { useEffect } from 'react'

/**
 * Per-route metadata for the SPA. Keeps the document title and the meta
 * description in sync with what the visitor is actually looking at.
 */
export function usePageMeta(title, description) {
  useEffect(() => {
    if (title) document.title = title

    if (description) {
      let tag = document.querySelector('meta[name="description"]')
      if (!tag) {
        tag = document.createElement('meta')
        tag.setAttribute('name', 'description')
        document.head.appendChild(tag)
      }
      tag.setAttribute('content', description)
    }
  }, [title, description])
}
