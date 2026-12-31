import Link from "next/link";

export function MarketingFooter() {
  return (
    <footer className="border-t border-[var(--m-line)] px-4 py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-lg font-semibold tracking-tight">DoppelPod</p>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-[var(--m-muted)]">
            Your AI twin drafts posts in your style. You stay in control of what you publish.
          </p>
        </div>
        <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-[var(--m-muted)]">
          <Link href="/#features" className="hover:text-[var(--m-ink)]">Features</Link>
          <Link href="/#pricing" className="hover:text-[var(--m-ink)]">Pricing</Link>
          <Link href="/#demo" className="hover:text-[var(--m-ink)]">Demo</Link>
          <Link href="/#trust" className="hover:text-[var(--m-ink)]">Trust</Link>
          <Link href="/terms" className="hover:text-[var(--m-ink)]">Terms</Link>
          <Link href="/privacy" className="hover:text-[var(--m-ink)]">Privacy</Link>
          <Link href="/cookie-policy" className="hover:text-[var(--m-ink)]">Cookies</Link>
        </div>
      </div>
      <div className="mx-auto mt-8 flex max-w-6xl flex-col gap-2 text-xs text-[var(--m-muted)] sm:flex-row sm:justify-between">
        <p className="marketing-credit">
          Built by{" "}
          <a href="https://hapawire.com" className="underline underline-offset-2 hover:text-[var(--m-ink)]">
            HapaWire
          </a>
        </p>
        <p>&copy; {new Date().getFullYear()} DoppelPod. All rights reserved.</p>
      </div>
    </footer>
  );
}
