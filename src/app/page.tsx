"use client";

import { useState, useEffect, useRef } from "react";
import { Mic, PenLine, Share2, TrendingUp } from "lucide-react";
import { CheckoutModal } from "@/components/checkout-modal";
import { AuthModal, type AuthNotice } from "@/components/auth-modal";
import { GenerateWidget } from "@/components/generate-widget";
import { NavAuth } from "@/components/nav-auth";
import { MobileNavDrawer } from "@/components/mobile-nav-drawer";
import { FeedbackModal } from "@/components/feedback-modal";
import { MarketingFooter } from "@/components/marketing-footer";
import { AuthGate } from "@/components/auth-gate";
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
    example: (
      <div className="space-y-2">
        <p className="mb-3 text-sm text-[var(--m-muted)]">Post score: <span className="font-semibold text-[var(--m-ink)]">84/100</span></p>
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

  return (
    <div className="marketing">
      <a href="#content" className="marketing-skip">Skip to content</a>

      <nav className="sticky top-0 z-40 w-full border-b border-[var(--m-line)] bg-[var(--m-bg)]/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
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
          </div>
          <NavAuth />
        </div>
        <MobileNavDrawer open={mobileNavOpen} onClose={() => setMobileNavOpen(false)}>
          {[
            ["Features", "#features"],
            ["Pricing", "#pricing"],
            ["Demo", "#demo"],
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

      <main id="content">
        <section className="px-4 py-12 sm:py-20">
          <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div>
              <p className="text-sm font-medium text-[var(--m-twin)]">Now in Early Access</p>
              <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
                Your AI Twin
                <br />
                Runs Social 24/7
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--m-muted)] sm:text-lg">
                Clone your voice and draft posts in your style. Twin posts come back in seconds. Talking videos take 15–60 minutes — we email you when one is ready.
              </p>
              <div className="mt-8 flex w-full flex-col gap-3 sm:flex-row">
                <button type="button" className="marketing-cta w-full sm:w-auto" onClick={startTrial}>
                  {user ? "Try Demo" : "Start 10-Day Elite Trial — Free"}
                </button>
                {!user && (
                  <button
                    type="button"
                    className="marketing-cta-secondary w-full sm:w-auto"
                    onClick={() => {
                      document.getElementById("demo")?.scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    Try Demo
                  </button>
                )}
              </div>
            </div>

            <div className="border border-[var(--m-line)] bg-white p-5 sm:p-6">
              <p className="text-sm text-[var(--m-muted)]">You wrote</p>
              <p className="mt-2 text-base leading-relaxed text-[var(--m-muted)]">
                &ldquo;just posted a new vid lmk what u think&rdquo;
              </p>
              <div className="my-5 h-px bg-[var(--m-line)]" />
              <p className="text-sm font-medium text-[var(--m-twin)]">Your twin wrote</p>
              <p className="mt-2 text-lg leading-relaxed">
                &ldquo;New video just dropped. This one&apos;s different — watch it and let me know.&rdquo;
              </p>
            </div>
          </div>
        </section>

        <section className="scroll-mt-20 border-t border-[var(--m-line)] px-4 py-16 sm:py-24" id="features">
          <div className="mx-auto max-w-6xl">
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
                  <article key={feature.title} className="border border-[var(--m-line)] bg-white p-5 sm:p-6">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <Icon className="h-5 w-5 text-[var(--m-twin)]" aria-hidden="true" />
                        <h3 className="text-xl font-semibold">{feature.title}</h3>
                      </div>
                      {feature.comingSoon && (
                        <span className="shrink-0 border border-[var(--m-line)] px-2 py-1 text-xs font-medium text-[var(--m-muted)]">
                          Coming soon
                        </span>
                      )}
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
          </div>
        </section>

        <section className="scroll-mt-20 border-t border-[var(--m-line)] px-4 py-16 sm:py-24" id="pricing">
          <div className="mx-auto max-w-6xl">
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
                className={`relative inline-flex h-7 w-12 items-center border border-[var(--m-ink)] ${
                  billingPeriod === "yearly" ? "bg-[var(--m-cta)]" : "bg-white"
                }`}
              >
                <span
                  className={`inline-block h-5 w-5 transition-transform ${
                    billingPeriod === "yearly" ? "translate-x-6 bg-white" : "translate-x-1 bg-[var(--m-ink)]"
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
                  className={`flex h-full flex-col border bg-white p-5 sm:p-6 ${
                    plan.highlight ? "border-[var(--m-ink)]" : "border-[var(--m-line)]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-xl font-semibold">{plan.tier}</h3>
                    {plan.highlight === "pro" && (
                      <span className="text-xs font-medium text-[var(--m-cta)]">Most Popular</span>
                    )}
                    {plan.highlight === "elite" && (
                      <span className="text-xs font-medium text-[var(--m-cta)]">Best Value</span>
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
          </div>
        </section>

        <section className="scroll-mt-20 border-t border-[var(--m-line)] px-4 py-16 sm:py-24" id="demo">
          <div className="mx-auto max-w-2xl">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              See your AI twin in action
            </h2>
            <p className="mt-3 text-base text-[var(--m-muted)]">
              Text posts come back in seconds. A talking video takes 15–60 minutes, and we email you when it is ready.
            </p>
            <div className="mt-8">
              <AuthGate>
                <div className="dark border border-[var(--m-line)] bg-background p-4 text-foreground sm:p-6">
                  <GenerateWidget placeholder="Type a topic or paste a post..." />
                </div>
              </AuthGate>
            </div>
            <div className="mt-6 text-center">
              <button
                type="button"
                onClick={() => setFeedbackOpen(true)}
                className="text-sm font-medium text-[var(--m-ink)] underline underline-offset-4"
              >
                Got feedback? We&apos;d love to hear it.
              </button>
            </div>
          </div>
        </section>

        <section className="px-4 py-16 sm:py-20">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 border border-[var(--m-line)] bg-white p-6 sm:flex-row sm:items-center sm:p-8">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight">Start with a 10-day Elite trial</h2>
              <p className="mt-2 text-sm text-[var(--m-muted)]">No card required.</p>
            </div>
            <button type="button" className="marketing-cta w-full sm:w-auto" onClick={startTrial}>
              {user ? "Try Demo" : "Start 10-Day Elite Trial — Free"}
            </button>
          </div>
        </section>
      </main>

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
