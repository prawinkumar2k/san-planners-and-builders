import React, { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { get, send } from './api'
import { Photos, Videos } from './Media'
import Reviews from './Reviews'
import TextEditor from './TextEditor'
import './admin.css'

const TABS = [['text', 'Text and pictures'], ['photos', 'Project photos'], ['videos', 'Videos'], ['reviews', 'Client reviews']]

const Login = ({ session, onIn }) => {
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  if (!session.enabled) {
    return (
      <div className='alert alert-info'>
        The admin panel is switched off. On the server, open the file <code>server/.env</code>, add a line <code>ADMIN_PASSWORD=</code> followed by
        your own password of at least {session.minPassword} characters, then restart the server.
      </div>
    )
  }

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    try {
      await send('/login', 'POST', { password })
      onIn()
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <form onSubmit={submit}>
      <label htmlFor='ad-password'>Admin password</label>
      <input id='ad-password' type='password' className='form-control mb-3' autoComplete='current-password' value={password} onChange={(e) => setPassword(e.target.value)} required />
      {error && <p className='text-danger' role='alert'>{error}</p>}
      <button type='submit' className='btn btn-primary'>Sign in</button>
    </form>
  )
}

const Admin = () => {
  const [session, setSession] = useState(null)
  const [error, setError] = useState('')
  const [tab, setTab] = useState('text')
  const [dirty, setDirty] = useState(false)

  const load = useCallback(() => get('/api/admin/session').then((now) => {
    // Switches on editing on the website itself
    if (now.signedIn) localStorage.setItem('san_edit', '1')
    else localStorage.removeItem('san_edit')
    setSession(now)
  }).catch((err) => setError(err.message)), [])
  useEffect(() => { document.title = 'Admin | SAN Planners & Building Designs'; load() }, [load])

  useEffect(() => {
    if (!dirty) return
    const warn = (e) => { e.preventDefault(); e.returnValue = '' }
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [dirty])

  const leave = () => !dirty || window.confirm('Your changes are not saved. Leave them?')
  const open = (id) => {
    if (id === tab || !leave()) return
    setDirty(false)
    setTab(id)
  }
  const signOut = async () => {
    if (!leave()) return
    setDirty(false)
    await send('/logout', 'POST').catch(() => {})
    load()
  }

  return (
    <div className='sp-wrap ad'>
      {session?.signedIn && <p className='text-end'><button type='button' className='btn btn-outline-secondary btn-sm' onClick={signOut}>Sign out</button></p>}
      {!session ? <p role='status'>{error ? `The server did not answer: ${error}` : 'Loading…'}</p> : !session.signedIn ? <Login session={session} onIn={load} /> : (
        <>
          <div className='alert alert-primary text-center'>
            <p className='mb-2'>Change text and pictures on the website itself: open it and tap what you want to change.</p>
            <Link className='btn btn-primary rounded-pill px-4' to='/'>Edit on the website</Link>
          </div>
          <nav className='ad-tabs'>
            {TABS.map(([id, name]) => <button key={id} type='button' className={`btn btn-sm ${tab === id ? 'btn-primary' : 'btn-outline-primary'}`} aria-current={tab === id || undefined} onClick={() => open(id)}>{name}</button>)}
          </nav>
          {tab === 'text' && <TextEditor onDirty={setDirty} />}
          {tab === 'photos' && <Photos />}
          {tab === 'videos' && <Videos />}
          {tab === 'reviews' && <Reviews onDirty={setDirty} />}
        </>
      )}
    </div>
  )
}

export default Admin
