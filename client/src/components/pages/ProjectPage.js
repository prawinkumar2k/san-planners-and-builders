import React from 'react'
import { Link } from 'react-router-dom'
import { PROJECTS } from '../../content/site'
import ProjectGallery from '../blocks/Gallery/ProjectGallery'

const ProjectPage = ({ category }) => {
  const [slug, name, , , description] = PROJECTS.find(([id]) => id === category)

  return (
    <div className='sp-wrap'>
      <p className='sp-lead text-center'>{description} Select a photo to view it large.</p>
      <nav className='sp-chips' aria-label='Project categories'>
        {PROJECTS.map(([id, title, path]) => <Link key={id} to={path} aria-current={id === slug ? 'page' : undefined}>{title}</Link>)}
      </nav>
      <ProjectGallery category={slug} label={name} />
      <p className='text-center mt-4'><Link className='btn btn-primary rounded-pill px-4' to='/contact'>Discuss your project</Link></p>
    </div>
  )
}

export default ProjectPage
