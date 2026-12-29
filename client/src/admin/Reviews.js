import React, { useEffect, useState } from 'react'
import { get, send } from './api'

const BLANK = { name: '', project: '', title: '', message: '', authenticityVerified: false, publishConsent: false }
const TEXT = [['name', 'Client name'], ['project', 'Project type'], ['title', 'Short heading'], ['message', 'What the client said']]
const CHECKS = [['authenticityVerified', 'We checked that this client really said this'], ['publishConsent', 'The client allowed us to publish it']]

const Reviews = ({ onDirty }) => {
  const [list, setList] = useState(null)
  const [dirty, setDirty] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => { get('/api/admin/testimonials').then(setList).catch((err) => setMessage(err.message)) }, [])
  useEffect(() => { onDirty(dirty) }, [dirty, onDirty])

  if (!list) return <p role='status'>{message || 'Loading…'}</p>

  const change = (next) => {
    setList(next)
    setDirty(true)
    setMessage('')
  }
  const set = (i, key, value) => change(list.map((review, n) => (n === i ? { ...review, [key]: value } : review)))

  const save = async () => {
    try {
      await send('/testimonials', 'PUT', list)
      setDirty(false)
      setMessage('Saved.')
    } catch (err) {
      setMessage(`Not saved: ${err.message}`)
    }
  }

  return (
    <>
      <p>A review is shown only when both boxes are ticked. Never write a review on a client's behalf.</p>
      {list.map((review, i) => (
        <fieldset key={i} className='ad-item'>
          <legend className='fs-6'>{review.name || 'New review'}</legend>
          {TEXT.map(([key, title]) => (
            <label key={key} className='d-block mb-2'>{title}
              {key === 'message'
                ? <textarea className='form-control' rows='3' value={review[key] || ''} onChange={(e) => set(i, key, e.target.value)} />
                : <input className='form-control' value={review[key] || ''} onChange={(e) => set(i, key, e.target.value)} />}
            </label>
          ))}
          {CHECKS.map(([key, title]) => (
            <label key={key} className='d-block'><input type='checkbox' checked={review[key] === true} onChange={(e) => set(i, key, e.target.checked)} /> {title}</label>
          ))}
          <button type='button' className='btn btn-outline-danger btn-sm mt-2' onClick={() => window.confirm('Delete this review?') && change(list.filter((_, n) => n !== i))}>Delete review</button>
        </fieldset>
      ))}
      <button type='button' className='btn btn-outline-primary btn-sm' onClick={() => change([...list, { ...BLANK }])}>Add a review</button>
      <div className='ad-save'>
        <span role='status'>{message || (dirty ? 'You have changes that are not saved.' : '')}</span>
        <button type='button' className='btn btn-primary' onClick={save} disabled={!dirty}>Save reviews</button>
      </div>
    </>
  )
}

export default Reviews
