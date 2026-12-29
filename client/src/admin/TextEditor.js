import React, { useEffect, useMemo, useState } from 'react'
import { copy, findEdits, applyEdits } from '../content/edits'
import { SECTIONS, sectionData } from '../content/registry'
import { get, resize, send, src } from './api'

const IMAGE = /^(\/static\/media\/|data:image\/|\/media\/)/
// Internal values that would break the site if typed over
const TECHNICAL = /^(bi-|#|\/(?!media\/|static\/))/

// The website's own text, before any change
const ORIGINAL = copy(sectionData)

const words = (key) => (typeof key === 'number' ? `${key + 1}` : String(key).replace(/^\//, '').replace(/[-_]/g, ' ').replace(/([a-z])([A-Z])/g, '$1 $2').toLowerCase())
const label = (path) => path.map(words).join(' › ')

const hidden = (section, key, value) =>
  section.hide?.includes(key) || typeof value === 'boolean' || (typeof value === 'string' && TECHNICAL.test(value))

const at = (root, path) => path.reduce((value, key) => value?.[key], root)
const withValue = (root, [key, ...rest], value) => {
  const next = Array.isArray(root) ? [...root] : { ...root }
  next[key] = rest.length ? withValue(root[key], rest, value) : value
  return next
}

const Field = ({ path, value, original, onChange, title }) => {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const id = `f-${path.join('-')}`
  const changed = value !== original

  const upload = async (e) => {
    const file = e.target.files[0]
    e.target.value = ''
    if (!file) return
    setBusy(true)
    setError('')
    try {
      const type = file.type === 'image/png' ? 'image/png' : 'image/jpeg'
      const saved = await send('/uploads', 'POST', await resize(file, 1920, type), type)
      onChange(path, saved.path)
    } catch (err) {
      setError(err.message)
    }
    setBusy(false)
  }

  return (
    <div className={`ad-field ${changed ? 'is-changed' : ''}`}>
      <label htmlFor={id}>{title}</label>
      {typeof value === 'number' ? (
        <input id={id} type='number' className='form-control' value={value} onChange={(e) => onChange(path, Number(e.target.value))} />
      ) : IMAGE.test(original ?? value) ? (
        <div className='ad-image'>
          <img src={src(value)} alt='' />
          <input id={id} type='file' accept='image/jpeg,image/png,image/webp' className='form-control' onChange={upload} disabled={busy} />
          {busy && <span role='status'>Uploading…</span>}
          {error && <span className='text-danger' role='alert'>{error}</span>}
        </div>
      ) : (
        <textarea id={id} className='form-control' rows={Math.min(8, Math.ceil((value.length + 1) / 80))} value={value} onChange={(e) => onChange(path, e.target.value)} />
      )}
      {changed && <button type='button' className='btn btn-link btn-sm p-0' onClick={() => onChange(path, original)}>Undo this change</button>}
    </div>
  )
}

const TextEditor = ({ onDirty }) => {
  const [draft, setDraft] = useState(null)
  const [saved, setSaved] = useState('[]')
  const [current, setCurrent] = useState(SECTIONS[0].id)
  const [query, setQuery] = useState('')
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    get('/api/content')
      .then((edits) => {
        const next = copy(ORIGINAL)
        applyEdits(next, edits)
        setDraft(next)
        setSaved(JSON.stringify(findEdits(ORIGINAL, next)))
      })
      .catch((err) => setMessage(err.message))
  }, [])

  const edits = useMemo(() => (draft ? findEdits(ORIGINAL, draft) : []), [draft])
  const dirty = Boolean(draft) && JSON.stringify(edits) !== saved

  useEffect(() => { onDirty(dirty) }, [dirty, onDirty])

  if (!draft) return <p role='status'>{message || 'Loading…'}</p>

  const change = (path, value) => {
    setMessage('')
    setDraft((now) => withValue(now, path, value))
  }

  const save = async () => {
    setBusy(true)
    try {
      await send('/content', 'PUT', edits)
      setSaved(JSON.stringify(edits))
      setMessage('Saved. Refresh the website to see it.')
    } catch (err) {
      setMessage(`Not saved: ${err.message}`)
    }
    setBusy(false)
  }

  const section = SECTIONS.find(({ id }) => id === current)

  const render = (value, path, key) => {
    if (hidden(section, key, value)) return null
    const original = at(ORIGINAL, path)
    if (typeof value !== 'object' || value === null) {
      return <Field key={path.join('.')} path={path} title={words(key)} value={value} original={original} onChange={change} />
    }
    const isList = Array.isArray(value)
    // A list sits inside an object. An array inside an array is one row with fixed columns.
    const growable = isList && !section.fixed && !path.some((part) => section.fixedKeys?.includes(part)) &&
      !(section.id === 'services' && path.length === 2) && !Array.isArray(at(draft, path.slice(0, -1)))
    const entries = Object.entries(value).map(([k, v]) => render(v, [...path, isList ? Number(k) : k], isList ? Number(k) : k))
    const name = isList ? words(key) : (value.name || words(key))
    return (
      <details key={path.join('.')} className='ad-group' open={path.length > 2 && isList}>
        <summary>{typeof key === 'number' && value.path ? words(value.path) : name}</summary>
        {growable ? value.map((item, i) => (
          <div key={i} className='ad-item'>
            {entries[i]}
            <button type='button' className='btn btn-outline-danger btn-sm' disabled={value.length === 1} onClick={() => change(path, value.filter((_, n) => n !== i))}>Remove item {i + 1}</button>
          </div>
        )) : entries}
        {growable && <button type='button' className='btn btn-outline-primary btn-sm' onClick={() => change(path, [...value, copy(value[value.length - 1])])}>Add one more (copies the last)</button>}
      </details>
    )
  }

  // Search looks in every section at once
  const matches = () => {
    const found = []
    const walk = (area, value, path, key) => {
      if (found.length >= 60 || hidden(area, key, value)) return
      if (typeof value === 'object' && value !== null) {
        for (const [k, v] of Object.entries(value)) walk(area, v, [...path, Array.isArray(value) ? Number(k) : k], k)
      } else if (String(value).toLowerCase().includes(query.trim().toLowerCase()) && !IMAGE.test(value)) {
        found.push(<Field key={path.join('.')} path={path} value={value} original={at(ORIGINAL, path)} onChange={change} title={`${area.title}${area.tamil ? ' (Tamil)' : ''}: ${label(path.slice(1))}`} />)
      }
    }
    SECTIONS.forEach((area) => walk(area, draft[area.id], [area.id], area.id))
    return found.length ? found : <p>No text found. Try fewer words.</p>
  }

  return (
    <>
      <label htmlFor='ad-search'>Find text: type a few words you see on the website</label>
      <input id='ad-search' type='search' className='form-control mb-3' value={query} onChange={(e) => setQuery(e.target.value)} />
      {!query.trim() && (
        <>
          <label htmlFor='ad-section'>Or choose a part of the website</label>
          <select id='ad-section' className='form-select mb-3' value={current} onChange={(e) => setCurrent(e.target.value)}>
            {['English', 'Tamil'].map((language) => (
              <optgroup key={language} label={language}>
                {SECTIONS.filter((s) => Boolean(s.tamil) === (language === 'Tamil')).map((s) => <option key={s.id} value={s.id}>{s.title}{s.tamil ? ' (Tamil)' : ''}</option>)}
              </optgroup>
            ))}
          </select>
        </>
      )}
      <div>
        {query.trim() ? matches() : Object.entries(draft[current]).map(([k, v]) => render(v, [current, Array.isArray(draft[current]) ? Number(k) : k], k))}
      </div>
      <div className='ad-save'>
        <span role='status'>{message || (dirty ? 'You have changes that are not saved.' : `${edits.length} change(s) from the original text are live.`)}</span>
        <button type='button' className='btn btn-primary' onClick={save} disabled={!dirty || busy}>{busy ? 'Saving…' : 'Save changes'}</button>
      </div>
    </>
  )
}

export default TextEditor
