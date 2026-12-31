import { LegalShell } from "@/components/legal-shell";

export const metadata = {
  title: "Terms of Service — DoppelPod",
  description: "Terms of Service for DoppelPod",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalShell
      title="Terms of Service"
      updated="On merge"
      summary={
        <div className="marketing-card mt-8 p-5 sm:p-6">
          <p className="marketing-label">Plain-English summary</p>
          <h2 className="mt-2 text-2xl font-semibold">Your data is yours</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed">
            <li>You own your content, likeness, and voice.</li>
            <li>We never sell or rent your personal data or content.</li>
            <li>You can delete your account and data on request.</li>
            <li>If DoppelPod or its assets are sold, merged, or acquired, user data may transfer under the Privacy Policy. The new owner must honor that policy, and you can delete your data before or after the transfer.</li>
            <li>You may cancel a paid plan at any time. Cancellation takes effect at the end of the current billing period.</li>
            <li>Questions: <a href="mailto:human@hapawire.com">human@hapawire.com</a>.</li>
          </ul>
        </div>
      }
    >
      <section>
        <h2>1. Acceptance of Terms</h2>
        <p>
          By accessing or using DoppelPod (&quot;the Service&quot;), you agree to be bound by these Terms of
          Service. If you do not agree, do not use the Service.
        </p>
      </section>

      <section>
        <h2>2. Description of Service</h2>
        <p>
          DoppelPod is an AI-powered content creation platform that allows users to clone their voice,
          generate written content, create AI avatar videos, and collaborate with AI writing tools.
          The Service is operated by TJA Enterprises LLC dba HapaWire.
        </p>
      </section>

      <section>
        <h2>3. User Accounts</h2>
        <p>
          You must create an account to access most features. You are responsible for maintaining the
          security of your account credentials. You must provide accurate information and keep it
          up to date. You may not share your account with others.
        </p>
      </section>

      <section>
        <h2>4. Acceptable Use</h2>
        <p>You agree not to use the Service to:</p>
        <ul>
          <li>Create content that is illegal, defamatory, or harassing</li>
          <li>Impersonate another person or entity without their consent</li>
          <li>Generate spam, misinformation, or deceptive content</li>
          <li>Violate any applicable laws or regulations</li>
          <li>Attempt to circumvent usage limits or security measures</li>
        </ul>
      </section>

      <section>
        <h2>5. Voice and Content Data</h2>
        <p>
          When you upload voice samples, images, or other content, you grant DoppelPod a limited
          license to process that content solely for providing the Service. You own your content,
          likeness, and voice. You represent that you have the rights to any content you upload.
        </p>
      </section>

      <section>
        <h2>6. Subscriptions and Billing</h2>
        <p>
          Paid plans are billed monthly. Subscriptions renew automatically unless cancelled. You may
          cancel at any time; cancellation takes effect at the end of the current billing period.
          Refunds are not provided for partial billing periods except where required by law.
        </p>
      </section>

      <section>
        <h2>7. Limitation of Liability</h2>
        <p>
          The Service is provided &quot;as is.&quot; To the maximum extent permitted by law, DoppelPod and
              TJA Enterprises LLC dba HapaWire is not liable for any indirect, incidental, or consequential damages arising from
          your use of the Service.
        </p>
      </section>

      <section>
        <h2>8. Business Transfers</h2>
        <p>
          If DoppelPod or its assets are sold, merged, or acquired, user data may transfer to the new
          owner. That transfer is described in the{" "}
          <a href="/privacy">Privacy Policy</a>. The new owner must honor that policy. We will notify
          you, and you can delete your data before or after the transfer.
        </p>
      </section>

      <section>
        <h2>9. Changes to Terms</h2>
        <p>
          We may update these Terms at any time. Continued use of the Service after changes are posted
          constitutes acceptance of the updated Terms. We will notify you of material changes by email.
        </p>
      </section>

      <section>
        <h2>10. Contact</h2>
        <p>
          Questions about these Terms? Contact us at{" "}
              <a href="mailto:human@hapawire.com">human@hapawire.com</a>.
        </p>
      </section>
    </LegalShell>
  );
}
