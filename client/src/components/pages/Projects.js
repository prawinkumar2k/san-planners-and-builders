import React from 'react'
import { Link } from 'react-router-dom'
import { PROJECTS } from '../../content/site'
import useApi from '../../hooks/useApi'
import { mediaUrl } from '../../api'

const Card = ({ category: [slug, title, path, , description] }) => {
  const { data } = useApi(`/api/projects/${slug}`)
  const cover = data?.[0]

  return (
    <li>
      <Link className='sp-project-card' to={path}>
        {cover ? <img src={mediaUrl(cover.thumb || cover.img)} alt='' loading='lazy' /> : <span className='sp-project-blank' />}
        <span className='sp-project-text'>
          <strong>{title}</strong>
          <span>{description}</span>
          {data && <em>{data.length} photos</em>}
        </span>
      </Link>
    </li>
  )
}

const Projects = () => (
  <div className='sp-wrap'>
    <p className='sp-lead text-center'>A selection of our work in blueprints, DTCP layouts, interior and exterior design, 2D drawings and FMB.</p>
    <ul className='sp-projects'>
      {PROJECTS.map((category) => <Card key={category[0]} category={category} />)}
    </ul>
  </div>
)

export default Projects
