import React from 'react'
import useApi from '../../hooks/useApi'
import { mediaUrl } from '../../api'

const VideoSection = () => {
  const { data } = useApi('/api/videos')
  if (!data?.length) return null

  return (
    <section className='container my-5'>
      <h2 className='fs-1 fw-bolder text-primary text-center mb-4'>See our work in action</h2>
      <div className='video-grid'>
        {data.map((video) => (
          <figure key={video.src} data-fx=''>
            <video src={mediaUrl(video.src)} controls preload='metadata' playsInline />
            <figcaption>{video.title}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}

export default VideoSection
