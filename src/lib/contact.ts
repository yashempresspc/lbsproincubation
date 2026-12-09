/**
 * Official contact details are supplied through environment variables so
 * they can be added without touching component code. See `.env.example`.
 */
const clean = (v: unknown) => (typeof v === 'string' ? v.trim() : '')

export const CONTACT_EMAIL = clean(import.meta.env.VITE_CONTACT_EMAIL)
export const CONTACT_PHONE = clean(import.meta.env.VITE_CONTACT_PHONE)
export const HAS_EMAIL = CONTACT_EMAIL.length > 0
export const HAS_PHONE = CONTACT_PHONE.length > 0

export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, '')}`

/**
 * Optional exact map location (e.g. "26.8732,81.0412" or a Google Maps place name).
 * Set this once the Center's pin is verified; otherwise an area-level search is used.
 */
export const MAP_QUERY = clean(import.meta.env.VITE_MAP_QUERY)
