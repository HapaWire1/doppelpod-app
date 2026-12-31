import { LegalShell } from "@/components/legal-shell";

export const metadata = {
  title: "Cookie Policy — DoppelPod",
  description: "Cookie Policy for DoppelPod",
  alternates: { canonical: "/cookie-policy" },
};

export default function CookiePolicyPage() {
  return (
    <LegalShell title="Cookie Policy" updated="April 2026">
      <section>
        <h2>What Are Cookies?</h2>
        <p>
          Cookies are small text files stored in your browser when you visit a website. They help
          websites remember you and your preferences between visits.
        </p>
      </section>

      <section>
        <h2>Cookies We Use</h2>
        <p>DoppelPod uses only essential cookies required to operate the Service:</p>
        <div className="mt-4 overflow-x-auto border border-[var(--m-line)]">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-[var(--m-line)] bg-white">
                <th className="px-4 py-2.5 text-left font-medium">Cookie</th>
                <th className="px-4 py-2.5 text-left font-medium">Purpose</th>
                <th className="px-4 py-2.5 text-left font-medium">Duration</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-[var(--m-line)]">
                <td className="px-4 py-2.5 font-mono">sb-*</td>
                <td className="px-4 py-2.5">Authentication session (Supabase)</td>
                <td className="px-4 py-2.5">Session / 7 days</td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-mono">__stripe_*</td>
                <td className="px-4 py-2.5">Fraud prevention during checkout (Stripe)</td>
                <td className="px-4 py-2.5">Session</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2>What We Do Not Use</h2>
        <p>We do not use:</p>
        <ul>
          <li>Advertising or tracking cookies</li>
          <li>Third-party analytics cookies (e.g., Google Analytics)</li>
          <li>Social media tracking pixels</li>
        </ul>
      </section>

      <section>
        <h2>Managing Cookies</h2>
        <p>
          Because we only use essential cookies, disabling them via your browser settings will prevent
          the Service from functioning correctly (you will not be able to stay logged in). You can
          clear cookies at any time through your browser settings.
        </p>
      </section>

      <section>
        <h2>Contact</h2>
        <p>
          Questions about our cookie practices? Email us at{" "}
          <a href="mailto:support@doppelpod.io">support@doppelpod.io</a>.
        </p>
      </section>
    </LegalShell>
  );
}
