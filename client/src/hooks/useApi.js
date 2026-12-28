import { useEffect, useState } from 'react'
import { apiRequest } from '../api'

// Responses are kept for the life of the page so navigating back does not refetch.
const cache = new Map()

export default function useApi(path) {
  const [state, setState] = useState({ path, data: cache.get(path), error: null })

  useEffect(() => {
    let active = true
    if (cache.has(path)) {
      setState({ path, data: cache.get(path), error: null })
      return
    }
    setState({ path, data: undefined, error: null })
    apiRequest(path)
      .then((data) => {
        cache.set(path, data)
        if (active) setState({ path, data, error: null })
      })
      .catch((error) => {
        console.log(`Failed to load ${path}:`, error)
        if (active) setState({ path, data: undefined, error })
      })
    return () => { active = false }
  }, [path])

  const current = state.path === path ? state : { data: cache.get(path), error: null }
  return { data: current.data, error: current.error, loading: !current.data && !current.error }
}
