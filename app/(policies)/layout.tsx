import Link from "next/link";
import type { ReactNode } from "react";

export default function PolicyLayout({ children }: { children: ReactNode }) {
  return <main className="mx-auto max-w-4xl px-6 py-12 lg:py-16">
    <nav aria-label="Policy navigation" className="mb-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-neutral-600">
      <Link href="/privacy" className="inline-flex min-h-11 items-center underline underline-offset-4">Privacy Policy</Link>
      <Link href="/cookies" className="inline-flex min-h-11 items-center underline underline-offset-4">Cookie Policy</Link>
      <Link href="/terms" className="inline-flex min-h-11 items-center underline underline-offset-4">Site Terms</Link>
    </nav>
    <article className="text-base leading-7 text-neutral-600 [&_h1]:text-3xl [&_h1]:font-semibold [&_h1]:tracking-tight [&_h1]:text-neutral-900 [&_h2]:mt-9 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-neutral-900 [&_p]:mt-4 [&_a]:underline [&_a]:underline-offset-4 [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6">{children}</article>
  </main>;
}
