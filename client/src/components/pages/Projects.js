import React, { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { PROJECTS } from '../../content/site'
import ProjectGallery from '../blocks/Gallery/ProjectGallery'

const Projects = () => {
  const { hash } = useLocation()

  // Galleries grow as their photos arrive, so keep the chosen one in view for a moment
  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1))
    if (!target || !('ResizeObserver' in window)) return
    const watcher = new ResizeObserver(() => target.scrollIntoView())
    watcher.observe(target.parentElement)
    const stop = () => watcher.disconnect()
    const timer = setTimeout(stop, 3000)
    // Never pull the page back once the visitor scrolls
    window.addEventListener('wheel', stop, { once: true, passive: true })
    window.addEventListener('touchstart', stop, { once: true, passive: true })
    return () => { stop(); clearTimeout(timer) }
  }, [hash])

  return (
    <div>
      <div className='sp-wrap text-center' id='all-projects'>
        <p className='sp-lead text-center'>A selection of our work in exterior design, interior design, 2D (Vastu Plan) drawings and building plan drawings. Select a photo to view it large.</p>
        <nav className='sp-chips' aria-label='Jump to a category'>
          {PROJECTS.map(([id, title, path]) => <Link key={id} to={path}>{title}</Link>)}
        </nav>
      </div>
      {PROJECTS.map(([id, title, , , description]) => (
        <section className='sv' id={id} key={id} aria-labelledby={`${id}-title`}>
          <div className='sp-wrap'>
            <h2 id={`${id}-title`}>{title}</h2>
            <p>{description}</p>
            <ProjectGallery category={id} label={title} />
            <p className='mt-3 mb-0'><Link to={`/contact?service=${encodeURIComponent(id === 'blueprint' ? 'Blueprint Approvals' : id === '2d' ? '2D Design (Vastu Plan)' : '3D Design')}`}>Ask about {title} work</Link> or read about <Link to={id === 'blueprint' ? '/services#blueprint-approvals' : id === '2d' ? '/services#design-2d' : '/services#design-3d'}>the service</Link>.</p>
            <p className='text-end mt-2 mb-0'><Link to='/projects#all-projects'>Back to the list <i className='bi bi-arrow-up' aria-hidden='true'></i></Link></p>
          </div>
        </section>
      ))}
      <p className='text-center mt-4'><Link className='btn btn-primary rounded-pill px-4' to='/contact'>Discuss your project</Link></p>
    </div>
  )
}

export default Projects
