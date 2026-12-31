import Link from "next/link";
import { LegalShell } from "@/components/legal-shell";

export const metadata = {
  title: "Privacy Policy — DoppelPod",
  description: "Privacy Policy for DoppelPod",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalShell
      title="Privacy Policy"
      updated="On merge"
      summary={
        <div className="marketing-card mt-8 p-5 sm:p-6">
          <p className="marketing-label">Plain-English summary</p>
          <h2 className="mt-2 text-2xl font-semibold">Your data is yours</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed">
            <li>We never sell or rent your personal data or content.</li>
            <li>You own your content, likeness, and voice.</li>
            <li>You can delete your account and data on request.</li>
            <li>If DoppelPod or its assets are sold, merged, or acquired, your data may transfer to the new owner, who must honor this policy. We will notify you, and you can delete your data before or after the transfer.</li>
            <li>We use your information to provide the Service, process payments, and send account emails.</li>
            <li>Questions: <a href="mailto:human@hapawire.com">human@hapawire.com</a>.</li>
          </ul>
        </div>
      }
    >
      <section>
        <h2>1. Who We Are</h2>
        <p>
          DoppelPod is operated by TJA Enterprises LLC dba HapaWire. We are committed to protecting your personal information
          and your right to privacy. Questions? Contact us at{" "}
          <a href="mailto:human@hapawire.com">human@hapawire.com</a>.
        </p>
      </section>

      <section>
        <h2>2. Information We Collect</h2>
        <p>We collect the following types of information:</p>
        <ul>
          <li>
            <strong>Account information</strong> — email address, password
            (hashed), and subscription status
          </li>
          <li>
            <strong>Content you provide</strong> — voice samples, photos,
            scripts, and generated outputs
          </li>
          <li>
            <strong>Usage data</strong> — features used, generation counts,
            and session logs
          </li>
          <li>
            <strong>Communications email</strong> — if different from your
            login, used for notifications and billing alerts
          </li>
        </ul>
      </section>

      <section>
        <h2>3. How We Use Your Information</h2>
        <p>We use your information to:</p>
        <ul>
          <li>Provide and improve the Service</li>
          <li>Process payments and manage subscriptions</li>
          <li>Send transactional emails (account confirmations, billing, video completion)</li>
          <li>Send service updates and feature announcements (you may opt out at any time)</li>
          <li>Detect and prevent abuse or fraud</li>
        </ul>
      </section>

      <section>
        <h2>4. Voice and Biometric Data</h2>
        <p>
          Voice samples you upload are processed by our AI voice provider (ElevenLabs) to create a
          voice clone used solely within your account. We do not sell, share, or use your voice data
          for any purpose other than providing the Service. You may delete your voice clone and all
          associated data at any time from your dashboard.
        </p>
      </section>

      <section>
        <h2>5. Data Sharing</h2>
        <p>We share data only with trusted service providers necessary to operate the platform:</p>
        <ul>
          <li><strong>Supabase</strong> — database and authentication</li>
          <li><strong>ElevenLabs</strong> — voice cloning</li>
          <li><strong>HeyGen</strong> — AI avatar video generation</li>
          <li><strong>Anthropic</strong> — AI writing (Claude Cowork)</li>
          <li><strong>Stripe</strong> — payment processing</li>
          <li><strong>Resend</strong> — transactional email delivery</li>
        </ul>
        <p className="mt-2">We never sell or rent your personal data or content to third parties.</p>
      </section>

      <section>
        <h2>6. Data Retention</h2>
        <p>
          We retain your data for as long as your account is active. If you delete your account, we
          will delete your personal data and generated content within 30 days, except where retention
          is required by law (e.g., billing records).
        </p>
      </section>

      <section>
        <h2>7. Your Rights</h2>
        <p>You have the right to:</p>
        <ul>
          <li>Access the data we hold about you (use the Export Data feature in your dashboard)</li>
              <li>Delete your account and data on request</li>
          <li>Opt out of marketing emails at any time</li>
          <li>Request correction of inaccurate data</li>
        </ul>
      </section>

      <section>
        <h2>8. Cookies</h2>
        <p>
          We use essential cookies for authentication and session management. See our{" "}
          <Link href="/cookie-policy">Cookie Policy</Link>{" "}
          for details.
        </p>
      </section>

      <section>
        <h2>9. Business Transfers</h2>
        <p>
          We never sell or rent your personal data or content. If DoppelPod or its assets are sold,
          merged, or acquired, user data may transfer to the new owner as part of that transaction.
          The new owner must honor this Privacy Policy. We will notify you of the transfer, and you
          can delete your data before or after the transfer.
        </p>
      </section>

      <section>
        <h2>10. Changes to This Policy</h2>
        <p>
          We may update this Privacy Policy from time to time. We will notify you of material changes
          by email. Continued use of the Service after changes are posted constitutes acceptance.
        </p>
      </section>
    </LegalShell>
  );
}
