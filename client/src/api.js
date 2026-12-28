const API_URL = (process.env.REACT_APP_API_URL || '').replace(/\/$/, '')

export const mediaUrl = (path) => `${API_URL}${path}`

export async function apiRequest(path, options) {
  const response = await fetch(`${API_URL}${path}`, options)
  const data = await response.json().catch(() => null)
  if (!response.ok || data === null) {
    throw new Error(data?.error || `Request failed (${response.status})`)
  }
  return data
}
