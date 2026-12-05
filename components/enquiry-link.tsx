'use client'

import { ButtonLink } from '@/components/button'
import { ENQUIRY_EVENT, type EnquiryPreset } from '@/lib/enquiry'

/**
 * A CTA that scrolls to the contact form and presets the enquiry type.
 *
 * Exists because the call sites are server components: passing onClick to
 * ButtonLink from one would not compile. This is the only client boundary
 * between the static sections and the contact form.
 */
export function EnquiryLink({
  preset,
  children,
  variant = 'primary',
  size = 'lg',
  className,
}: {
  preset: EnquiryPreset
  children: React.ReactNode
  variant?: 'primary' | 'secondary' | 'ghost' | 'quiet'
  size?: 'sm' | 'md' | 'lg'
  className?: string
}) {
  return (
    <ButtonLink
      href="#contact"
      variant={variant}
      size={size}
      className={className}
      onClick={() => {
        window.dispatchEvent(new CustomEvent(ENQUIRY_EVENT, { detail: preset }))
      }}
    >
      {children}
    </ButtonLink>
  )
}