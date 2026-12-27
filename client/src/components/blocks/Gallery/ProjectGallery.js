import React, { useMemo } from 'react'
import Gallery from './Gallery'
import ApiStatus from '../ApiStatus'
import useApi from '../../../hooks/useApi'
import { mediaUrl } from '../../../api'

const ProjectGallery = ({ category }) => {
  const { data, loading, error } = useApi(`/api/projects/${category}`)
  const images = useMemo(() => data?.map((item) => ({ ...item, img: mediaUrl(item.img) })), [data])

  if (!images) return <ApiStatus loading={loading} error={error} />

  return <Gallery Images={images} />
}

export default ProjectGallery
