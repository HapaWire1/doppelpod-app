"use client";

import { useState, useEffect, useRef } from "react";
import { Lock, Mic, PenLine, Share2, TrendingUp, Unlock } from "lucide-react";
import { CheckoutModal } from "@/components/checkout-modal";
import { AuthModal, type AuthNotice } from "@/components/auth-modal";
import { NavAuth } from "@/components/nav-auth";
import { MobileNavDrawer } from "@/components/mobile-nav-drawer";
import { FeedbackModal } from "@/components/feedback-modal";
import { MarketingFooter } from "@/components/marketing-footer";
import { MarketingField } from "@/components/marketing-field";
import { LiveTwinDemo } from "@/components/live-twin-demo";
import { TwinOrb, type TwinOrbState } from "@/components/twin-orb";
import { ScrollReveal } from "@/components/scroll-reveal";
import { useAuth } from "@/components/auth-provider";
import {
  ELITE_FEATURES,
  ELITE_PRICE_MONTHLY,
  ELITE_PRICE_YEARLY,
  PRO_FEATURES,
  PRO_PRICE_MONTHLY,
  PRO_PRICE_YEARLY,
  TRIAL_FEATURES,
  featureLabel,
  type PlanFeature,
} from "@/lib/plans";

const features = [
  {
    title: "Voice Cloning",
    description:
      "Clone your unique voice and tone. Your AI twin writes exactly like you — your slang, your rhythm, your vibe.",
    icon: Mic,
    level: "Live",
    xp: "240 XP",
    progress: 100,
    unlocked: true,
    example: (
      <div className="space-y-3">
        <div>
          <p className="mb-1 text-sm text-[var(--m-muted)]">You wrote</p>
          <p className="text-[var(--m-muted)]">&ldquo;just posted a new vid lmk what u think&rdquo;</p>
        </div>
        <div className="border-t border-[var(--m-line)] pt-3">
          <p className="mb-1 text-sm text-[var(--m-twin)]">Your twin wrote</p>
          <p>&ldquo;New video just dropped. This one&apos;s different — watch it and let me know.&rdquo;</p>
        </div>
      </div>
    ),
  },
  {
    title: "Agentic Autopilot",
    description:
      "Set it and forget it. Your twin posts, replies, and engages autonomously while you focus on what matters.",
    icon: PenLine,
    comingSoon: true,
    level: "Coming soon",
    xp: "80 XP",
    progress: 18,
    unlocked: false,
    example: (
      <div className="space-y-2">
        <p className="mb-3 text-sm text-[var(--m-muted)]">While you were away</p>
        <p>3 posts published</p>
        <p>8 replies sent</p>
        <p>1,240 new impressions</p>
      </div>
    ),
  },
  {
    title: "Virality Predictor",
    description:
      "AI scores every post before it goes live. Only bangers get published. Maximize reach, minimize cringe.",
    icon: TrendingUp,
    comingSoon: true,
    level: "Coming soon",
    xp: "60 XP",
    progress: 12,
    unlocked: false,
    example: (
      <div className="space-y-2">
        <p className="mb-3 text-sm text-[var(--m-muted)]">Post score: <span className="font-semibold">84/100</span></p>
        <p>Strong hook</p>
        <p>Clear CTA</p>
        <p>Hashtag coverage</p>
      </div>
    ),
  },
  {
    title: "Multi-Platform",
    description: "One post. Every platform.",
    icon: Share2,
    comingSoon: true,
    level: "Coming soon",
    xp: "90 XP",
    progress: 22,
    unlocked: false,
    example: (
      <div className="space-y-3">
        <p className="text-[var(--m-muted)]">
          Your twin knows the difference between LinkedIn and Instagram and can reformat your post so you don&apos;t have to.
        </p>
        <p>Copy/paste is for suckers.</p>
      </div>
    ),
  },
];

const pricing: Array<{
  tier: string;
  price: string;
  yearlyTotal: string | null;
  period: string;
  description: string;
  features: PlanFeature[];
  cta: string;
  highlight: "pro" | "elite" | null;
  isTrial: boolean;
}> = [
  {
    tier: "Trial",
    price: "Free",
    yearlyTotal: null,
    period: "",
    description: "Elite access for 10 days. No card required.",
    features: TRIAL_FEATURES,
    cta: "Start Trial",
    highlight: null,
    isTrial: true,
  },
  {
    tier: "Pro",
    price: PRO_PRICE_MONTHLY,
    yearlyTotal: PRO_PRICE_YEARLY,
    period: "/mo",
    description: "For serious creators and founders",
    features: PRO_FEATURES,
    cta: "Go Pro",
    highlight: "pro",
    isTrial: false,
  },
  {
    tier: "Elite",
    price: ELITE_PRICE_MONTHLY,
    yearlyTotal: ELITE_PRICE_YEARLY,
    period: "/mo",
    description: "More video and priority rendering",
    features: ELITE_FEATURES,
    cta: "Go Elite",
    highlight: "elite",
    isTrial: false,
  },
];

const faqs = [
  {
    q: "What do I get in the trial?",
    a: "New accounts get 10 days of Elite access. No card required.",
  },
  {
    q: "How fast is a twin post?",
    a: "Twin posts come back in seconds. A talking video takes 15–60 minutes, and we email you when it is ready.",
  },
  {
    q: "Does DoppelPod post to my social accounts?",
    a: "Not today. You copy the draft and publish it yourself. Multi-platform posting is coming soon.",
  },
  {
    q: "What do Pro and Elite cost?",
    a: "Pro is $29/mo or $290/year. Elite is $69/mo or $690/year. Yearly billing includes 2 months free.",
  },
  {
    q: "Can I cancel?",
    a: "Yes. You may cancel at any time. Cancellation takes effect at the end of the current billing period.",
  },
];

export default function Home() {
  const { user, refreshProfile } = useAuth();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [signupOpen, setSignupOpen] = useState(false);
  const [authNotice, setAuthNotice] = useState<AuthNotice>(null);
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [checkoutTier, setCheckoutTier] = useState<{ tier: string; price: string; features: string[]; billingPeriod: "monthly" | "yearly" }>({ tier: "", price: "", features: [], billingPeriod: "monthly" });
  const [activePlan, setActivePlan] = useState<string | null>(null);
  const [billingPeriod, setBillingPeriod] = useState<"monthly" | "yearly">("monthly");
  const [orbState, setOrbState] = useState<TwinOrbState>("idle");
  const [orbIntensity, setOrbIntensity] = useState(0);
  const pendingCheckout = useRef<{ tier: string; price: string; features: string[]; billingPeriod: "monthly" | "yearly" } | null>(null);

  useEffect(() => {
    if (user && pendingCheckout.current) {
      setCheckoutTier(pendingCheckout.current);
      setBillingPeriod(pendingCheckout.current.billingPeriod);
      setCheckoutOpen(true);
      pendingCheckout.current = null;
    }
  }, [user]);

  function startTrial() {
    if (user) {
      document.getElementById("demo")?.scrollIntoView({ behavior: "smooth" });
    } else {
      setAuthNotice({ kind: "trial" });
      setSignupOpen(true);
    }
  }

  const trialLabel = user ? "Try Demo" : "Start 10-Day Elite Trial — Free";

  return (
    <div className="marketing">
      <a href="#content" className="marketing-skip">Skip to content</a>

      <nav className="sticky top-0 z-40 w-full border-b border-[var(--m-line)] bg-[var(--m-bg)]/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="flex min-h-11 min-w-11 flex-col items-center justify-center gap-1.5 text-[var(--m-ink)] sm:hidden"
              aria-label="Open navigation"
              aria-expanded={mobileNavOpen}
              onClick={() => setMobileNavOpen((open) => !open)}
            >
              <span className="block h-0.5 w-5 bg-current" />
              <span className="block h-0.5 w-5 bg-current" />
              <span className="block h-0.5 w-5 bg-current" />
            </button>
            <a href="#content" className="text-lg font-semibold tracking-tight">
              DoppelPod
            </a>
          </div>
          <div className="hidden items-center gap-6 text-sm text-[var(--m-muted)] sm:flex">
            <a href="#features" className="hover:text-[var(--m-ink)]">Features</a>
            <a href="#pricing" className="hover:text-[var(--m-ink)]">Pricing</a>
            <a href="#demo" className="hover:text-[var(--m-ink)]">Demo</a>
            <a href="#trust" className="hover:text-[var(--m-ink)]">Trust</a>
          </div>
          <div className="flex items-center gap-2">
            {!user && (
              <span className="hidden sm:inline-flex">
                <button type="button" className="marketing-cta h-10 min-h-10 px-3 text-sm" onClick={startTrial}>
                  Start trial
                </button>
              </span>
            )}
            <NavAuth />
          </div>
        </div>
        <MobileNavDrawer open={mobileNavOpen} onClose={() => setMobileNavOpen(false)}>
          {[
            ["Features", "#features"],
            ["Pricing", "#pricing"],
            ["Demo", "#demo"],
            ["Trust", "#trust"],
          ].map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="block border-b border-border/20 py-3 text-sm text-muted-foreground hover:text-foreground"
              onClick={() => setMobileNavOpen(false)}
            >
              {label}
            </a>
          ))}
          {user && (
            <a href="/account" className="block border-b border-border/20 py-3 text-sm text-muted-foreground hover:text-foreground" onClick={() => setMobileNavOpen(false)}>
              Account & billing
            </a>
          )}
        </MobileNavDrawer>
      </nav>

      <main id="content" className="marketing-main">
        <section className="relative overflow-hidden px-4 py-12 sm:py-16" id="demo">
          <MarketingField />
          <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
            <div>
              <p className="marketing-credit">Built by HapaWire</p>
              <p className="marketing-label mt-4">Now in Early Access</p>
              <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
                Your AI Twin
                <br />
                Runs Social 24/7
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--m-muted)] sm:text-lg">
                Your AI twin drafts posts in your style while you live your life. Twin posts come back in seconds. Talking videos take 15–60 minutes — we email you when one is ready.
              </p>
              <div className="mt-8 flex w-full flex-col gap-3 sm:flex-row">
                <button type="button" className="marketing-cta w-full sm:w-auto" onClick={startTrial}>
                  {trialLabel}
                </button>
                {!user && (
                  <button
                    type="button"
                    className="marketing-cta-secondary w-full sm:w-auto"
                    onClick={() => {
                      document.getElementById("twin-demo-input")?.focus();
                    }}
                  >
                    Try Demo
                  </button>
                )}
              </div>
              <p className="mt-3 text-sm text-[var(--m-muted)]">No card required. You copy the draft and decide what goes live.</p>
            </div>

            <div className="flex flex-col items-center gap-5">
              <div className="order-2 lg:order-1">
                <TwinOrb state={orbState} intensity={orbIntensity} />
              </div>
              <div className="order-1 w-full lg:order-2">
                <LiveTwinDemo
                  onActivity={(state, length) => {
                    setOrbState(state);
                    setOrbIntensity(length);
                  }}
                />
              </div>
            </div>
          </div>
          <div className="relative z-10 mx-auto mt-8 max-w-6xl">
            <button type="button" className="marketing-cta" onClick={startTrial}>
              {trialLabel}
            </button>
          </div>
        </section>

        <section className="border-t border-[var(--m-line)] px-4 py-16 sm:py-20">
          <ScrollReveal className="mx-auto max-w-6xl">
            <p className="marketing-label">Create your twin</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Three steps to start</h2>
            <ol className="mt-8 grid gap-4 md:grid-cols-3">
              {[
                ["1", "Start the trial", "Create an account. The 10-day Elite trial needs no card."],
                ["2", "Add your voice or photo", "Upload a voice sample or a photo, then create your first twin post."],
                ["3", "Review the draft", "Copy the post and publish it yourself. Videos take 15–60 minutes."],
              ].map(([step, title, copy]) => (
                <li key={step} className="marketing-card p-5">
                  <p className="marketing-label">Step {step}</p>
                  <h3 className="mt-3 text-xl font-semibold">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--m-muted)]">{copy}</p>
                </li>
              ))}
            </ol>
            <button type="button" className="marketing-cta mt-8" onClick={startTrial}>
              {trialLabel}
            </button>
          </ScrollReveal>
        </section>

        <section className="scroll-mt-20 border-t border-[var(--m-line)] px-4 py-16 sm:py-24" id="features">
          <ScrollReveal className="mx-auto max-w-6xl">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Everything your AI twin needs
            </h2>
            <p className="mt-3 max-w-2xl text-base text-[var(--m-muted)]">
              Powerful features to automate your social media presence
            </p>
            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              {features.map((feature) => {
                const Icon = feature.icon;
                return (
                  <article key={feature.title} className={`marketing-card p-5 sm:p-6 ${feature.unlocked ? "" : "xp-locked"}`}>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <Icon className="h-5 w-5 text-[var(--m-twin)]" aria-hidden="true" />
                        <h3 className="text-xl font-semibold">{feature.title}</h3>
                      </div>
                      <span className="inline-flex shrink-0 items-center gap-1 border border-[var(--m-line)] px-2 py-1 text-xs font-medium text-[var(--m-muted)]">
                        {feature.unlocked ? <Unlock className="h-3 w-3" aria-hidden="true" /> : <Lock className="h-3 w-3" aria-hidden="true" />}
                        {feature.unlocked ? "Unlocked" : "Locked"}
                      </span>
                    </div>
                    <div className="mt-4 flex items-center justify-between text-xs text-[var(--m-muted)]">
                      <span>{feature.level}</span>
                      <span>{feature.xp}</span>
                    </div>
                    <div className="xp-track mt-2" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={feature.progress} aria-label={`${feature.title} progress`}>
                      <div className="xp-fill" style={{ width: `${feature.progress}%` }} />
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--m-muted)] sm:text-base">
                      {feature.description}
                    </p>
                    <div className="mt-5 border-t border-[var(--m-line)] pt-4 text-sm leading-relaxed">
                      {feature.example}
                    </div>
                  </article>
                );
              })}
            </div>
          </ScrollReveal>
        </section>

        <section className="scroll-mt-20 border-t border-[var(--m-line)] px-4 py-16 sm:py-24" id="pricing">
          <ScrollReveal className="mx-auto max-w-6xl">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Simple, transparent pricing
            </h2>
            <p className="mt-3 text-base text-[var(--m-muted)]">
              Try for free. Scale when you&apos;re ready.
            </p>
            <p className="mt-2 text-sm text-[var(--m-twin)]">
              Go yearly and get 2 months free.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <span className={`text-sm font-medium ${billingPeriod === "monthly" ? "text-[var(--m-ink)]" : "text-[var(--m-muted)]"}`}>
                Monthly
              </span>
              <button
                type="button"
                aria-label="Toggle yearly billing"
                aria-pressed={billingPeriod === "yearly"}
                onClick={() => setBillingPeriod(billingPeriod === "monthly" ? "yearly" : "monthly")}
                className={`relative inline-flex h-7 w-12 items-center border border-[var(--m-line)] ${
                  billingPeriod === "yearly" ? "bg-[var(--m-twin)]" : "bg-[var(--m-card)]"
                }`}
              >
                <span
                  className={`inline-block h-5 w-5 bg-[var(--m-ink)] transition-transform ${
                    billingPeriod === "yearly" ? "translate-x-6" : "translate-x-1"
                  }`}
                />
              </button>
              <span className={`text-sm font-medium ${billingPeriod === "yearly" ? "text-[var(--m-ink)]" : "text-[var(--m-muted)]"}`}>
                Yearly
              </span>
            </div>

            <div className="mt-10 grid gap-5 lg:grid-cols-3">
              {pricing.map((plan) => (
                <article
                  key={plan.tier}
                  className={`marketing-card flex h-full flex-col p-5 sm:p-6 ${
                    plan.highlight ? "border-[var(--m-twin)]" : ""
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-xl font-semibold">{plan.tier}</h3>
                    {plan.highlight === "pro" && (
                      <span className="text-xs font-medium text-[var(--m-glow)]">Most Popular</span>
                    )}
                    {plan.highlight === "elite" && (
                      <span className="text-xs font-medium text-[var(--m-glow)]">Best Value</span>
                    )}
                    {plan.isTrial && (
                      <span className="text-xs font-medium text-[var(--m-muted)]">No card required</span>
                    )}
                  </div>
                  <p className="mt-2 text-sm text-[var(--m-muted)]">{plan.description}</p>
                  <p className="mt-5 text-3xl font-semibold">
                    {billingPeriod === "yearly" && plan.yearlyTotal ? plan.yearlyTotal : plan.price}
                    <span className="text-base font-normal text-[var(--m-muted)]">
                      {billingPeriod === "yearly" && plan.yearlyTotal ? "/year" : plan.period}
                    </span>
                  </p>
                  <ul className="mt-5 flex-1 space-y-2 text-sm">
                    {plan.features.map((feat) => (
                      <li key={feat.label} className="flex items-start gap-2">
                        <span className={feat.comingSoon ? "text-[var(--m-muted)]" : "text-[var(--m-twin)]"}>
                          {feat.comingSoon ? "–" : "✓"}
                        </span>
                        <span className={feat.comingSoon ? "text-[var(--m-muted)]" : undefined}>
                          {feat.label}
                          {feat.comingSoon && (
                            <span className="ml-1.5 text-xs text-[var(--m-muted)]">Coming soon</span>
                          )}
                        </span>
                      </li>
                    ))}
                  </ul>
                  {activePlan === plan.tier ? (
                    <div className="mt-6 border border-[var(--m-twin)] px-3 py-2 text-center text-sm font-medium text-[var(--m-twin)]">
                      {plan.tier} Active
                    </div>
                  ) : (
                    <button
                      type="button"
                      className={`mt-6 w-full ${plan.highlight || plan.isTrial ? "marketing-cta" : "marketing-cta-secondary"}`}
                      onClick={() => {
                        if (plan.isTrial) {
                          setAuthNotice({ kind: "trial" });
                          setSignupOpen(true);
                          return;
                        }
                        const displayPrice = billingPeriod === "yearly" && plan.yearlyTotal ? plan.yearlyTotal : plan.price;
                        const featureLabels = plan.features.map(featureLabel);
                        if (!user) {
                          pendingCheckout.current = { tier: plan.tier, price: displayPrice, features: featureLabels, billingPeriod };
                          setAuthNotice({ kind: "checkout", tier: plan.tier, price: displayPrice });
                          setSignupOpen(true);
                          return;
                        }
                        setCheckoutTier({ tier: plan.tier, price: displayPrice, features: featureLabels, billingPeriod });
                        setCheckoutOpen(true);
                      }}
                    >
                      {plan.cta}
                    </button>
                  )}
                </article>
              ))}
            </div>
            <button type="button" className="marketing-cta mt-8" onClick={startTrial}>
              {trialLabel}
            </button>
          </ScrollReveal>
        </section>

        <section className="scroll-mt-20 border-t border-[var(--m-line)] px-4 py-16 sm:py-24" id="trust">
          <ScrollReveal className="mx-auto max-w-6xl">
            <p className="marketing-label">You stay in control</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Your twin drafts. You decide.</h2>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <article className="marketing-card p-5">
                <h3 className="text-lg font-semibold">Will it post something off-brand?</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--m-muted)]">
                  DoppelPod drafts a post. You copy it and decide whether to publish. Automatic posting is coming soon and is not live.
                </p>
              </article>
              <article className="marketing-card p-5">
                <h3 className="text-lg font-semibold">Who owns my content, likeness, and voice?</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--m-muted)]">
                  You own your content, likeness, and voice. DoppelPod gets a limited license to process what you upload so the service can run.
                </p>
              </article>
              <article className="marketing-card p-5">
                <h3 className="text-lg font-semibold">Is my social account safe?</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--m-muted)]">
                  DoppelPod does not connect to your social accounts and does not ask for social passwords. You publish the draft yourself.
                </p>
              </article>
              <article className="marketing-card p-5">
                <h3 className="text-lg font-semibold">Can I cancel or delete?</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--m-muted)]">
                  You can cancel a paid plan. Cancellation takes effect at the end of the billing period. You can delete your account from the dashboard.
                </p>
              </article>
            </div>

            <div className="marketing-card mt-8 border-[var(--m-twin)] p-6 sm:p-8">
              <p className="marketing-label">Data protection</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Your data is yours</h2>
              <ul className="mt-6 space-y-3 text-base leading-relaxed">
                <li>We never sell or rent your personal data or content.</li>
                <li>You own your content, likeness, and voice.</li>
                <li>You can delete your account and data on request from the dashboard.</li>
                <li>If DoppelPod is sold, merged, or acquired, data may transfer to the new owner, who must honor the Privacy Policy. You will be notified and can delete your data.</li>
                <li>Voice samples are used to create a voice clone for your account. We do not sell that voice data.</li>
              </ul>
              <p className="mt-5 text-sm text-[var(--m-muted)]">
                Read the <a href="/privacy" className="underline underline-offset-2">Privacy Policy</a> and <a href="/terms" className="underline underline-offset-2">Terms</a>.
              </p>
            </div>
          </ScrollReveal>
        </section>

        <section className="border-t border-[var(--m-line)] px-4 py-16 sm:py-20" id="faq">
          <ScrollReveal className="mx-auto max-w-3xl">
            <h2 className="text-3xl font-semibold tracking-tight">Questions before you start</h2>
            <div className="mt-8 space-y-3">
              {faqs.map((item) => (
                <details key={item.q} className="marketing-card p-4">
                  <summary className="cursor-pointer font-semibold">{item.q}</summary>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--m-muted)]">{item.a}</p>
                </details>
              ))}
            </div>
            <div className="mt-6">
              <button
                type="button"
                onClick={() => setFeedbackOpen(true)}
                className="text-sm font-medium underline underline-offset-4"
              >
                Got feedback? We&apos;d love to hear it.
              </button>
            </div>
          </ScrollReveal>
        </section>

        <section className="px-4 py-16 sm:py-20">
          <div className="marketing-card mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 p-6 sm:flex-row sm:items-center sm:p-8">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Start with a 10-day Elite trial</h2>
              <p className="mt-2 text-sm text-[var(--m-muted)]">No card required. Your twin drafts. You stay in control.</p>
            </div>
            <button type="button" className="marketing-cta w-full sm:w-auto" onClick={startTrial}>
              {trialLabel}
            </button>
          </div>
        </section>
      </main>

      {!user && (
        <div className="marketing-sticky">
          <button type="button" className="marketing-cta w-full" onClick={startTrial}>
            Start 10-Day Elite Trial — Free
          </button>
        </div>
      )}

      <MarketingFooter />

      <CheckoutModal
        open={checkoutOpen}
        onOpenChange={setCheckoutOpen}
        tier={checkoutTier.tier}
        price={checkoutTier.price}
        billingPeriod={checkoutTier.billingPeriod}
        features={checkoutTier.features}
        onSuccess={(tier) => {
          setActivePlan(tier);
          setCheckoutOpen(false);
          refreshProfile();
        }}
      />

      <AuthModal open={signupOpen} onOpenChange={setSignupOpen} defaultTab="signup" notice={authNotice} />

      <FeedbackModal open={feedbackOpen} onOpenChange={setFeedbackOpen} userEmail={user?.email ?? null} />
    </div>
  );
}
