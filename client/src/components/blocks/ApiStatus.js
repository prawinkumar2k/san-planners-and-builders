import React from 'react'
import { useTranslation } from 'react-i18next'
import { UI_TA } from '../../locales/taMisc'

const ApiStatus = ({ loading, error }) => {
  const { i18n } = useTranslation()
  const isTa = i18n.language === 'ta'

  if (error) {
    return <p className='text-center text-danger fs-5 my-4'>{isTa ? UI_TA.loadError : 'Could not load this content. Please refresh the page.'}</p>
  }
  if (loading) {
    return (
      <div className='text-center my-4'>
        <div className='spinner-border text-primary' role='status'>
          <span className='visually-hidden'>{isTa ? UI_TA.loading : 'Loading...'}</span>
        </div>
      </div>
    )
  }
  return null
}

export default ApiStatus
