import { SITE_LOCALE, type SiteLocale, type SiteContent } from '../../types/site'
import { siteEn } from './en'
import { siteSv } from './sv'

export const siteByLocale: Record<SiteLocale, SiteContent> = {
  [SITE_LOCALE.EN]: siteEn,
  [SITE_LOCALE.SV]: siteSv,
}
