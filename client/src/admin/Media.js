import React, { useCallback, useEffect, useState } from 'react'
import { get, resize, send, src } from './api'

const CATEGORIES = [
  ['exterior', 'Exterior Design'], ['interior', 'Interior Design'], ['2d', '2D (Vastu Plan)'], ['blueprint', 'Blueprint'],
  ['dtcp', 'DTCP (not shown on the website yet)'], ['fmb', 'FMB (not shown on the website yet)'],
]

const useList = (path) => {
  const [list, setList] = useState([])
  const [message, setMessage] = useState('')
  const load = useCallback(() => get(path).then(setList).catch(() => setList([])), [path])
  useEffect(() => { setList([]); setMessage(''); load() }, [load])
  return { list, load, message, setMessage }
}

export const Photos = () => {
  const [category, setCategory] = useState('exterior')
  const { list, load, message, setMessage } = useList(`/api/projects/${category}`)
  const [busy, setBusy] = useState(false)

  const add = async (e) => {
    const files = [...e.target.files]
    e.target.value = ''
    setBusy(true)
    let done = 0
    try {
      for (const file of files) {
        setMessage(`Adding photo ${done + 1} of ${files.length}…`)
        const { name } = await send(`/photos/${category}`, 'POST', await resize(file, 2200), 'image/jpeg')
        await send(`/photos/${category}?small=${encodeURIComponent(name)}`, 'POST', await resize(file, 900), 'image/jpeg')
        done += 1
      }
      setMessage(`${done} photo(s) added.`)
    } catch (err) {
      setMessage(`${done} photo(s) added. Then it stopped: ${err.message}`)
    }
    setBusy(false)
    load()
  }

  const remove = async (name) => {
    if (!window.confirm('Remove this photo from the website?')) return
    try {
      await send(`/photos/${category}/${name}`, 'DELETE')
      setMessage('Photo removed. A copy is kept on the server.')
    } catch (err) {
      setMessage(err.message)
    }
    load()
  }

  return (
    <>
      <label htmlFor='ad-category'>Gallery</label>
      <select id='ad-category' className='form-select mb-3' value={category} onChange={(e) => setCategory(e.target.value)} disabled={busy}>
        {CATEGORIES.map(([id, name]) => <option key={id} value={id}>{name}</option>)}
      </select>
      <p className='alert alert-warning'>Before you upload a drawing, check it: cover client names, phone numbers, addresses and survey numbers. Everyone can see these photos.</p>
      <label htmlFor='ad-photos'>Add photos (you can choose many)</label>
      <input id='ad-photos' type='file' accept='image/jpeg,image/png,image/webp' multiple className='form-control mb-2' onChange={add} disabled={busy} />
      <p role='status'>{message}</p>
      <ul className='ad-grid'>
        {list.map((photo) => {
          const name = decodeURIComponent(photo.img.split('/').pop())
          return (
            <li key={photo.img}>
              <img src={src(photo.thumb || photo.img)} alt={photo.title} loading='lazy' />
              <button type='button' className='btn btn-outline-danger btn-sm' onClick={() => remove(name)} disabled={busy}>Remove {name}</button>
            </li>
          )
        })}
      </ul>
    </>
  )
}

export const Videos = () => {
  const { list, load, message, setMessage } = useList('/api/videos')
  const [title, setTitle] = useState('')
  const [busy, setBusy] = useState(false)

  const add = async (e) => {
    const file = e.target.files[0]
    e.target.value = ''
    if (!file) return
    setBusy(true)
    setMessage('Uploading…')
    try {
      await send(`/videos?title=${encodeURIComponent(title || file.name.replace(/\.[^.]+$/, ''))}`, 'POST', file, 'video/mp4')
      setTitle('')
      setMessage('Video added.')
    } catch (err) {
      setMessage(err.message)
    }
    setBusy(false)
    load()
  }

  const remove = async (name) => {
    if (!window.confirm('Remove this video from the website?')) return
    try {
      await send(`/videos/${encodeURIComponent(name)}`, 'DELETE')
      setMessage('Video removed. A copy is kept on the server.')
    } catch (err) {
      setMessage(err.message)
    }
    load()
  }

  return (
    <>
      <p>Videos appear on the home page. MP4 files up to 60 MB.</p>
      <label htmlFor='ad-title'>Video title</label>
      <input id='ad-title' className='form-control mb-2' value={title} maxLength='80' onChange={(e) => setTitle(e.target.value)} />
      <label htmlFor='ad-video'>Choose the video</label>
      <input id='ad-video' type='file' accept='video/mp4' className='form-control mb-2' onChange={add} disabled={busy} />
      <p role='status'>{message}</p>
      <ul className='ad-grid'>
        {list.map((video) => {
          const name = decodeURIComponent(video.src.split('/').pop())
          return (
            <li key={video.src}>
              <video src={src(video.src)} controls preload='metadata' />
              <button type='button' className='btn btn-outline-danger btn-sm' onClick={() => remove(name)}>Remove {video.title}</button>
            </li>
          )
        })}
      </ul>
    </>
  )
}
