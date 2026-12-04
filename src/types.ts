import type { IconDefinition } from '@fortawesome/fontawesome-svg-core'

export interface LinkItem {
  id: string
  link: string
  text: string
  /** Falls back to a generic external link icon when omitted. */
  icon?: IconDefinition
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
