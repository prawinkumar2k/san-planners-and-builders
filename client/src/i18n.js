import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import en from './locales/en.json'
import ta from './locales/ta.json'

const STORAGE_KEY = 'san_lang'

function getInitialLanguage() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (saved === 'ta' || saved === 'en') return saved
  } catch {
    // ignore storage errors (private mode / prerender)
  }
  return 'en'
}

const initialLng = getInitialLanguage()

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    ta: { translation: ta },
  },
  lng: initialLng,
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
})

if (typeof document !== 'undefined') {
  document.documentElement.lang = initialLng
}

export function setSiteLanguage(lng) {
  const next = lng === 'ta' ? 'ta' : 'en'
  i18n.changeLanguage(next)
  try {
    window.localStorage.setItem(STORAGE_KEY, next)
  } catch {
    // ignore storage errors
  }
  if (typeof document !== 'undefined') {
    document.documentElement.lang = next
  }
}

export default i18n
