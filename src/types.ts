import type { IconDefinition } from '@fortawesome/fontawesome-svg-core'

export interface LinkItem {
  id: string
  href: string
  title: string
}

export interface SocialLinkItem extends LinkItem {
  icon: IconDefinition
  /** CSS color used as the tile background. */
  color: string
}

export interface EventData {
  title: string
  link: string
  /** A placeholder image is generated from the title when omitted. */
  image_src?: string
  /** Falls back to the title when omitted. */
  image_alt?: string
  location?: string
  date?: string
}
