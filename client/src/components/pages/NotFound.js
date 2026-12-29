import React from 'react'
import { useTranslation } from 'react-i18next'
import Svg from '../../assets/404.svg'
import { useNavigate } from 'react-router-dom'

const NotFound = () => {
  const navigatePage = useNavigate()
  const { t } = useTranslation()

  return (
    <div className='sp-wrap text-center'>
      <img className='my-5 img-fluid mx-auto d-block' style={{ maxWidth: 'min(420px, 100%)' }} src={Svg} alt='Page not found' />
      <h1>{t('notFound.title')}</h1>
      <p className='mx-auto'>{t('notFound.desc')}</p>
      <button className='btn btn-primary rounded-pill px-4' onClick={() => navigatePage('/')}>{t('notFound.cta')}</button>
    </div>
  )
}

export default NotFound
