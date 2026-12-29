import React from 'react'
import { useTranslation } from 'react-i18next'
import { setSiteLanguage } from '../../i18n'

const LangToggle = ({ className = '' }) => {
  const { i18n } = useTranslation()
  const isTa = i18n.language === 'ta'

  return (
    <div className={`sp-lang-toggle ${className}`} role='group' aria-label='Choose language'>
      <button
        type='button'
        className={!isTa ? 'is-active' : ''}
        onClick={() => setSiteLanguage('en')}
        aria-pressed={!isTa}
      >
        EN
      </button>
      <button
        type='button'
        className={isTa ? 'is-active' : ''}
        onClick={() => setSiteLanguage('ta')}
        aria-pressed={isTa}
      >
        தமிழ்
      </button>
    </div>
  )
}

export default LangToggle
