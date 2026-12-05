import Link from 'next/link'

import { ButtonLink } from '@/components/button'

/*
 * Not-found page.
 *
 * Next's built-in 404 renders an unstyled 24px `next-error-h1` with inline
 * styles, which reads as a different website inside this one. This mirrors
 * `error.tsx` so the last reachable surface uses the same type scale, eyebrow
 * and button as every other page.
 *
 * The site is one page, so there are no section links to offer here — only a
 * way back to the top.
 */
export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center px-5 py-24 text-center">
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">404</p>
      <h1 className="mt-5 max-w-[20ch] font-display text-4xl leading-[1.05] tracking-tight sm:text-5xl">
        That page isn&rsquo;t here.
      </h1>
      <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground">
        This site is a single page, so there is nothing else to load. Everything I publish
        is on it.
      </p>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <ButtonLink href="/" variant="primary">
          Back to the top
        </ButtonLink>
        <ButtonLink href="/#contact" variant="secondary">
          Start a project
        </ButtonLink>
      </div>

      <Link
        href="/"
        className="mt-6 font-mono text-xs text-muted-foreground underline-offset-4 hover:text-primary hover:underline"
      >
        Or email contact@djaouad.is-a.dev &rarr;
      </Link>
    </main>
  )
}