import React from 'react'
import { useTranslation } from 'react-i18next'
import { UI_TA } from '../../locales/taMisc'
import { UI_EN } from '../../locales/uiEn'

const ApiStatus = ({ loading, error }) => {
  const { i18n } = useTranslation()
  const isTa = i18n.language === 'ta'
  const ui = isTa ? UI_TA : UI_EN

  if (error) {
    return <p className='text-center text-danger fs-5 my-4'>{ui.loadError}</p>
  }
  if (loading) {
    return (
      <div className='text-center my-4'>
        <div className='spinner-border text-primary' role='status'>
          <span className='visually-hidden'>{ui.loading}</span>
        </div>
      </div>
    )
  }
  return null
}

export default ApiStatus
