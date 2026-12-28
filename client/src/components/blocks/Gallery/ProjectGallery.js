import React, { useEffect, useRef, useState } from 'react'
import useApi from '../../../hooks/useApi'
import { mediaUrl } from '../../../api'
import ApiStatus from '../ApiStatus'

const ProjectGallery = ({ category, label }) => {
  const { data, loading, error } = useApi(`/api/projects/${category}`)
  const [index, setIndex] = useState(null)
  const dialog = useRef(null)
  const open = index !== null
  const count = data?.length || 0

  useEffect(() => { setIndex(null) }, [category])

  useEffect(() => {
    const box = dialog.current
    if (!box) return
    if (open && !box.open) box.showModal()
    if (!open && box.open) box.close()
    document.body.classList.toggle('overflow-hidden', open)
    return () => document.body.classList.remove('overflow-hidden')
  }, [open])

  if (loading) {
    return (
      <ul className='sp-gallery' role='status' aria-label='Loading photos'>
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <li key={i} className='sp-skeleton' />)}
      </ul>
    )
  }
  if (!data) return <ApiStatus error={error} />
  if (!count) return <p className='text-center'>Photos will be added soon.</p>

  const step = (by) => setIndex((i) => (i + by + count) % count)
  const caption = (i) => `${label} – photo ${i + 1} of ${count}`

  return (
    <>
      <ul className='sp-gallery'>
        {data.map((photo, i) => (
          <li key={photo.img}>
            <button type='button' onClick={() => setIndex(i)} aria-label={`Open ${caption(i)}`}>
              <img className='gallery-img' src={mediaUrl(photo.thumb || photo.img)} alt={caption(i)} loading='lazy' width='640' height='480' />
              <span className='sp-zoom' aria-hidden='true'><i className='bi bi-arrows-angle-expand'></i></span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        className='sp-lightbox'
        aria-label={`${label} photos`}
        onClose={() => setIndex(null)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') step(1)
          if (e.key === 'ArrowLeft') step(-1)
        }}
      >
        {open && data[index] && (
          <figure>
            <img src={mediaUrl(data[index].img)} alt={caption(index)} />
            <figcaption aria-live='polite'>{caption(index)}</figcaption>
          </figure>
        )}
        <div className='sp-lightbox-bar'>
          <button type='button' onClick={() => step(-1)} aria-label='Previous photo'><i className='bi bi-arrow-left' aria-hidden='true'></i></button>
          <button type='button' onClick={() => setIndex(null)}>Close</button>
          <button type='button' onClick={() => step(1)} aria-label='Next photo'><i className='bi bi-arrow-right' aria-hidden='true'></i></button>
        </div>
      </dialog>
    </>
  )
}

export default ProjectGallery
