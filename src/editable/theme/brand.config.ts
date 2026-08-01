import { siteIdentity } from '@/config/site.identity'
import { getFactoryState } from '@/design/factory/get-factory-state'
import { getProductKind } from '@/design/factory/get-product-kind'

const { recipe } = getFactoryState()
const productKind = getProductKind(recipe)

export const slot4BrandConfig = {
  siteName: siteIdentity.name,
  tagline: siteIdentity.tagline,
  domain: siteIdentity.domain,
  baseUrl: siteIdentity.url,
  productKind,
  ogImage: siteIdentity.ogImage,
  accents: {
    // Wanderlustt-inspired: dark ink + acidic yellow-green accent.
    primary: '#dbff00',
    surface: '#0f1116',
  },
  taskLabels: {
    listing: 'Local Directory',
    pdf: 'Reference Library',
  },
} as const
