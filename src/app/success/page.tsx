"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import Link from "next/link";
import { MarketingFooter } from "@/components/marketing-footer";

function SuccessContent() {
  const params = useSearchParams();
  const tier = params.get("tier") || "Pro";
  const tierName = tier.charAt(0).toUpperCase() + tier.slice(1);

  return (
    <div className="marketing flex min-h-screen flex-col">
      <div className="flex flex-1 flex-col items-center justify-center px-4 py-16 text-center">
        <div className="max-w-md space-y-6">
          <div className="mx-auto flex h-16 w-16 items-center justify-center bg-[var(--m-cta)] text-white">
            <svg
              className="h-8 w-8"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>

          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Welcome to {tierName}
          </h1>

          <p className="text-[var(--m-muted)]">
            Your DoppelPod {tierName} plan is now active. You have access to all{" "}
            {tierName} features including{" "}
            {tier === "elite"
              ? "unlimited video avatars and priority rendering. Cowork and multi-platform posting are still coming soon."
              : "voice generation, twin posts, and video avatars. Videos take 15–60 minutes. Cowork, the virality score, and multi-platform posting are still coming soon."}
          </p>

          <div className="border border-[var(--m-line)] bg-white px-4 py-3">
            <p className="text-sm">
              <span className="font-semibold">{tierName}</span> plan active
            </p>
          </div>

          <div className="flex flex-col gap-3 pt-2">
            <Link href="/#demo" className="marketing-cta w-full">
              Try Your {tierName} Features
            </Link>
            <Link href="/" className="marketing-cta-secondary w-full">
              Back to Home
            </Link>
          </div>
        </div>
      </div>
      <MarketingFooter />
    </div>
  );
}

export default function SuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="marketing flex min-h-screen items-center justify-center">
          <p className="text-[var(--m-muted)]">Loading...</p>
        </div>
      }
    >
      <SuccessContent />
    </Suspense>
  );
}
