import { useEffect, useState } from 'react'
import { journalApi } from '../services/api'
import { journalPosts as fallbackPosts } from '../data/journal'

/**
 * Loads journal posts from the API with a graceful local fallback.
 * Returns { posts, status: 'loading'|'ready'|'error', usingFallback }.
 */
export function useJournal() {
  const [state, setState] = useState({ posts: [], status: 'loading', usingFallback: false })

  useEffect(() => {
    let active = true
    journalApi
      .list()
      .then((data) => {
        if (!active) return
        const posts = Array.isArray(data?.posts) ? data.posts : data
        setState({ posts, status: 'ready', usingFallback: false })
      })
      .catch(() => {
        if (!active) return
        // API unavailable — fall back to bundled content so the UI still works.
        setState({ posts: fallbackPosts, status: 'ready', usingFallback: true })
      })
    return () => {
      active = false
    }
  }, [])

  return state
}

/** Single-post loader for the journal detail page. */
export function useJournalPost(slug) {
  // Track which slug each result belongs to; a mismatch means we're still
  // loading the new slug (avoids a synchronous reset-setState inside the effect).
  const [state, setState] = useState({ post: null, status: 'ready', slug: null })

  useEffect(() => {
    let active = true
    journalApi
      .get(slug)
      .then((data) => {
        if (!active) return
        setState({ post: data?.post || data, status: 'ready', slug })
      })
      .catch(() => {
        if (!active) return
        const local = fallbackPosts.find((p) => p.slug === slug)
        setState({ post: local || null, status: local ? 'ready' : 'error', slug })
      })
    return () => {
      active = false
    }
  }, [slug])

  // While the resolved slug doesn't match the requested one, report loading.
  if (state.slug !== slug) return { post: null, status: 'loading' }
  return { post: state.post, status: state.status }
}
