// Editing on the website itself: a signed in admin taps any text or picture and changes it.
import React, { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { applyEdits, copy, findEdits } from '../content/edits'
import { ORIGINAL, SECTIONS, sectionData } from '../content/registry'
import { get, send } from './api'
import { Field, IMAGE, at, hidden, label, withValue } from './TextEditor'
import './admin.css'

const norm = (text) => String(text ?? '').replace(/\s+/g, ' ').trim()
const SHARED = ['contact', 'figures', 'photos']

// Every editable value of the website, with where it lives
function leaves() {
  const out = []
  const walk = (section, value, path, key) => {
    if (hidden(section, key, value)) return
    if (typeof value === 'object' && value !== null) {
      for (const [k, v] of Object.entries(value)) walk(section, v, [...path, Array.isArray(value) ? Number(k) : k], k)
    } else out.push({ section, path, value })
  }
  SECTIONS.filter(({ id }) => id !== 'seo').forEach((section) => walk(section, sectionData[section.id], [section.id], section.id))
  return out
}

// The text shown under the pointer, from the smallest piece to the whole line
function textsAt(x, y, target) {
  const texts = []
  const heading = target.closest('h1[aria-label]')
  if (heading) return [heading.getAttribute('aria-label')]
  const node = document.caretRangeFromPoint?.(x, y)?.startContainer
  if (node?.nodeType === Node.TEXT_NODE && target.contains(node)) texts.push(node.textContent)
  for (let el = target, i = 0; el && i < 3; el = el.parentElement, i += 1) {
    if (el.textContent.length < 2000) texts.push(el.textContent)
  }
  if (target.placeholder) texts.push(target.placeholder)
  return texts.map(norm).filter(Boolean)
}

function fieldsAt(event, tamil) {
  const { target, clientX: x, clientY: y } = event
  const all = leaves()
  const preferred = (found) => {
    const own = found.filter(({ section }) => SHARED.includes(section.id) || Boolean(section.tamil) === tamil)
    return own.length ? own : found
  }

  let found = []
  for (const text of textsAt(x, y, target)) {
    const shorter = text.replace(/\.$/, '')
    const number = /^(\d+)\+?$/.exec(text)?.[1]
    found = preferred(all.filter(({ value }) => (typeof value === 'number' ? String(value) === number : norm(value) === text || norm(value) === shorter)))
    if (found.length) break
  }

  // A phone, email or web link also has its address to change
  const href = target.closest('a')?.getAttribute('href') || ''
  const address = /^(?:tel:|mailto:|https:\/\/wa\.me\/)([^?]+)/.exec(href)?.[1] || (/^https:/.test(href) ? href : '')
  if (address) found = [...found, ...all.filter((leaf) => leaf.value === address && !found.includes(leaf))]
  if (found.length) return found

  // No text here, so look for a picture underneath
  const image = document.elementsFromPoint(x, y).find((el) => el.tagName === 'IMG' && !el.closest('.curtain'))
  const src = image?.getAttribute('src')
  return src ? all.filter(({ value }) => typeof value === 'string' && IMAGE.test(value) && src.endsWith(value)).slice(0, 1) : []
}

const Dialog = ({ fields, control, onClose }) => {
  const [values, setValues] = useState(() => copy(sectionData))
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const box = useRef(null)
  const changed = fields.some(({ path, value }) => at(values, path) !== value)

  useEffect(() => { box.current.focus() }, [])

  const change = (path, value) => setValues((now) => withValue(now, path, value))

  const save = async () => {
    setBusy(true)
    try {
      // Start from what the server has now, so changes made elsewhere are kept
      const next = copy(ORIGINAL)
      applyEdits(next, await get('/api/content'))
      let result = next
      for (const { path, value } of fields) if (at(values, path) !== value) result = withValue(result, path, at(values, path))
      await send('/content', 'PUT', findEdits(ORIGINAL, result))
      sessionStorage.setItem('san_scroll', String(window.scrollY))
      window.location.reload()
    } catch (err) {
      setError(`Not saved: ${err.message}`)
      setBusy(false)
    }
  }

  return (
    <div className='ad-shade' onKeyDown={(e) => e.key === 'Escape' && onClose()}>
      <div className='ad-dialog' role='dialog' aria-modal='true' aria-label='Change this' tabIndex='-1' ref={box}>
        {fields.length > 1 && <p className='small'>Change the box you want. Each one is used in a different place.</p>}
        {fields.map(({ section, path }) => (
          <Field key={path.join('.')} path={path} value={at(values, path)} original={at(ORIGINAL, path)} onChange={change} title={`${section.title}${section.tamil ? ' (Tamil)' : ''}: ${label(path.slice(1))}`} />
        ))}
        {error && <p className='text-danger' role='alert'>{error}</p>}
        <div className='ad-actions'>
          <button type='button' className='btn btn-primary' onClick={save} disabled={!changed || busy}>{busy ? 'Saving…' : 'Save'}</button>
          <button type='button' className='btn btn-outline-secondary' onClick={onClose}>Cancel</button>
          {control && <button type='button' className='btn btn-link' onClick={() => { onClose(); control() }}>Just press it (do not edit)</button>}
        </div>
      </div>
    </div>
  )
}

const PageEditor = ({ onExit }) => {
  const { i18n } = useTranslation()
  const tamil = i18n.language === 'ta'
  const [ready, setReady] = useState(false)
  const [on, setOn] = useState(true)
  const [open, setOpen] = useState(null)
  const through = useRef(false)

  useEffect(() => {
    get('/api/admin/session').then(({ signedIn }) => (signedIn ? setReady(true) : onExit())).catch(() => {})
    // Back to where you were after saving
    const y = Number(sessionStorage.getItem('san_scroll'))
    sessionStorage.removeItem('san_scroll')
    if (y) setTimeout(() => window.scrollTo(0, y), 900)
  }, [onExit])

  useEffect(() => {
    if (!ready || !on || open) return
    const click = (event) => {
      if (through.current || event.target.closest('[data-edit-ui], .offcanvas, .sp-lightbox')) return
      const fields = fieldsAt(event, tamil)
      if (!fields.length) return
      event.preventDefault()
      event.stopPropagation()
      const pressable = event.target.closest('a, button, summary, label')
      setOpen({
        fields,
        control: pressable && (() => { through.current = true; pressable.click(); through.current = false }),
      })
    }
    document.addEventListener('click', click, true)
    document.body.classList.add('ad-editing')
    return () => {
      document.removeEventListener('click', click, true)
      document.body.classList.remove('ad-editing')
    }
  }, [ready, on, open, tamil])

  if (!ready) return null

  return (
    <div data-edit-ui=''>
      <div className='ad-bar'>
        <button type='button' className={`btn btn-sm ${on ? 'btn-warning' : 'btn-light'}`} aria-pressed={on} onClick={() => setOn(!on)}>{on ? 'Editing: ON' : 'Editing: OFF'}</button>
        <Link className='btn btn-sm btn-light' to='/admin'>Photos and more</Link>
        <button type='button' className='btn btn-sm btn-light' onClick={onExit}>Close</button>
        {on && <span>Tap any text or picture to change it</span>}
      </div>
      {open && <Dialog fields={open.fields} control={open.control} onClose={() => setOpen(null)} />}
    </div>
  )
}

export default PageEditor
