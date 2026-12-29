import React, { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { PROJECTS } from '../../content/site'
import ProjectGallery from '../blocks/Gallery/ProjectGallery'

const Projects = () => {
  const { hash } = useLocation()
  const { t } = useTranslation()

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
        <p className='sp-lead text-center'>{t('projectsPage.lead')}</p>
        <nav className='sp-chips' aria-label='Jump to a category'>
          {PROJECTS.map(([id, title, path]) => (
            <Link key={id} to={path}>{t(`projectsPage.${id}.0`, { defaultValue: title })}</Link>
          ))}
        </nav>
      </div>
      {PROJECTS.map(([id, title, , , description]) => {
        const label = t(`projectsPage.${id}.0`, { defaultValue: title })
        const desc = t(`projectsPage.${id}.1`, { defaultValue: description })
        return (
          <section className='sv' id={id} key={id} aria-labelledby={`${id}-title`}>
            <div className='sp-wrap'>
              <h2 id={`${id}-title`}>{label}</h2>
              <p>{desc}</p>
              <ProjectGallery category={id} label={label} />
              <p className='text-end mt-3 mb-0'><Link to='/projects#all-projects'>{t('projectsPage.back')} <i className='bi bi-arrow-up' aria-hidden='true'></i></Link></p>
            </div>
          </section>
        )
      })}
      <p className='text-center mt-4'><Link className='btn btn-primary rounded-pill px-4' to='/contact'>{t('projectsPage.discuss')}</Link></p>
    </div>
  )
}

export default Projects
