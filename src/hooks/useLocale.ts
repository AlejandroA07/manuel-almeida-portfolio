import { useEffect, useState } from 'react'
import { SITE_LOCALE, type SiteLocale } from '../types/site'

const LOCALE_KEY = 'portfolio-locale-v1'

function getInitialLocale(): SiteLocale {
  const savedLocale = localStorage.getItem(LOCALE_KEY)

  if (savedLocale === SITE_LOCALE.EN || savedLocale === SITE_LOCALE.SV) {
    return savedLocale
  }

  return navigator.language.toLowerCase().startsWith('sv')
    ? SITE_LOCALE.SV
    : SITE_LOCALE.EN
}

export function useLocale() {
  const [locale, setLocale] = useState<SiteLocale>(getInitialLocale)

  useEffect(() => {
    localStorage.setItem(LOCALE_KEY, locale)
  }, [locale])

  function toggleLocale() {
    setLocale((currentLocale) =>
      currentLocale === SITE_LOCALE.EN ? SITE_LOCALE.SV : SITE_LOCALE.EN,
    )
  }

  return {
    locale,
    toggleLocale,
  }
}
