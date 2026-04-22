import { useEffect, useState } from 'react'

const THEME = {
  DARK: 'dark',
  LIGHT: 'light',
} as const

export type Theme = (typeof THEME)[keyof typeof THEME]

const THEME_KEY = 'portfolio-theme-v2'

function getInitialTheme(): Theme {
  const savedTheme = localStorage.getItem(THEME_KEY)

  if (savedTheme === THEME.DARK || savedTheme === THEME.LIGHT) {
    return savedTheme
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? THEME.DARK
    : THEME.LIGHT
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme)

  useEffect(() => {
    const root = document.documentElement
    const isDarkTheme = theme === THEME.DARK

    root.classList.toggle('dark', isDarkTheme)
    root.style.colorScheme = isDarkTheme ? THEME.DARK : THEME.LIGHT
    localStorage.setItem(THEME_KEY, theme)
  }, [theme])

  function toggleTheme() {
    setTheme((currentTheme) =>
      currentTheme === THEME.DARK ? THEME.LIGHT : THEME.DARK,
    )
  }

  return {
    theme,
    toggleTheme,
  }
}
