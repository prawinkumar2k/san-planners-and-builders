import React from 'react'
import { useTranslation } from 'react-i18next'
import useApi from '../../hooks/useApi'
import { mediaUrl } from '../../api'
import { UI_TA } from '../../locales/taMisc'
import { UI_EN } from '../../locales/uiEn'

const VideoSection = () => {
  const { i18n } = useTranslation()
  const isTa = i18n.language === 'ta'
  const ui = isTa ? UI_TA : UI_EN
  const { data } = useApi('/api/videos')
  if (!data?.length) return null

  return (
    <section className='container my-5'>
      <h2 className='fs-1 fw-bolder text-primary text-center mb-4'>{ui.videoHeading}</h2>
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
