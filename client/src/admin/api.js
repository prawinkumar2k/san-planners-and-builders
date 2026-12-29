import { apiRequest, mediaUrl } from '../api'

// Every change carries the X-Admin header the server asks for
export const send = (path, method, body, type) => apiRequest(`/api/admin${path}`, {
  method,
  credentials: 'include',
  headers: { 'X-Admin': '1', ...(body === undefined ? {} : { 'Content-Type': type || 'application/json' }) },
  body: body === undefined || type ? body : JSON.stringify(body),
})
export const get = (path) => apiRequest(path, { credentials: 'include' })
export const src = (path) => (path.startsWith('/media/') ? mediaUrl(path) : path)

// Redraws a picture at web size. This also drops hidden data such as the phone's location.
export async function resize(file, longest, type = 'image/jpeg') {
  const image = await createImageBitmap(file, { imageOrientation: 'from-image' })
  const scale = Math.min(1, longest / Math.max(image.width, image.height))
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(image.width * scale)
  canvas.height = Math.round(image.height * scale)
  const draw = canvas.getContext('2d')
  if (type === 'image/jpeg') {
    draw.fillStyle = '#fff'
    draw.fillRect(0, 0, canvas.width, canvas.height)
  }
  draw.drawImage(image, 0, 0, canvas.width, canvas.height)
  image.close()
  return new Promise((done) => canvas.toBlob(done, type, 0.86))
}
