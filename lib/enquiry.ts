/**
 * Enquiry presets for the contact form.
 *
 * The site used to be six routes, so a CTA could carry its intent in the URL
 * (`/contact?for=audit`) and the contact page read it on mount. Now that the
 * whole site is one page there is no navigation between CTA and form, so the
 * intent travels as a DOM event instead.
 *
 * The `?for=` read is kept in the contact section so an externally shared
 * `/?for=audit` deep link still presets the form on first load.
 */
export const ENQUIRY_PRESETS = {
  audit: 'Free reliability audit',
  build: 'Scoped project',
  role: 'Full-time / contract role',
} as const

export type EnquiryPreset = keyof typeof ENQUIRY_PRESETS

export const ENQUIRY_EVENT = 'portfolio:enquiry'