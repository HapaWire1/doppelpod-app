import Link from "next/link";
import { MarketingFooter } from "@/components/marketing-footer";

export function LegalShell({
  title,
  updated,
  summary,
  children,
}: {
  title: string;
  updated: string;
  summary?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="marketing">
      <a href="#content" className="marketing-skip">Skip to content</a>
      <header className="border-b border-[var(--m-line)]">
        <div className="mx-auto flex h-16 max-w-3xl items-center justify-between px-4">
          <Link href="/" className="text-lg font-semibold tracking-tight">
            DoppelPod
          </Link>
          <Link href="/" className="text-sm text-[var(--m-muted)] hover:text-[var(--m-ink)]">
            Back to home
          </Link>
        </div>
      </header>
      <main id="content" className="mx-auto max-w-3xl px-4 py-12 sm:py-16">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h1>
        <p className="mt-2 text-sm text-[var(--m-muted)]">Last updated: {updated}</p>
        {summary}
        <div className="mt-10 space-y-8 text-sm leading-relaxed text-[var(--m-ink)]/90 [&_a]:text-[var(--m-twin)] [&_a]:underline [&_a]:underline-offset-2 [&_h2]:mb-3 [&_h2]:text-lg [&_h2]:font-semibold [&_h2]:text-[var(--m-ink)] [&_strong]:text-[var(--m-ink)] [&_ul]:mt-2 [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-6">
          {children}
        </div>
      </main>
      <MarketingFooter />
    </div>
  );
}
