import { ref } from 'vue'
import en from './en.json'
import fr from './fr.json'

const messages = { en, fr }
const storedLocale = typeof window === 'undefined' ? null : window.localStorage.getItem('litee-locale')

export const locale = ref(storedLocale === 'en' ? 'en' : 'fr')

export function setLocale(value) {
  if (value !== 'fr' && value !== 'en') {
    throw new Error(`Unsupported locale: ${value}`)
  }

  locale.value = value
  window.localStorage.setItem('litee-locale', value)
}

export function t(key) {
  return messages[locale.value][key]
}
