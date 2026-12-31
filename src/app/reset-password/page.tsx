"use client";

import { useState, useEffect } from "react";
import { createBrowserSupabaseClient } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MarketingFooter } from "@/components/marketing-footer";

export default function ResetPasswordPage() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [ready, setReady] = useState(false);
  const supabase = createBrowserSupabaseClient();

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) {
        setReady(true);
      }
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event) => {
      if (event === "PASSWORD_RECOVERY" || event === "SIGNED_IN") {
        setReady(true);
      }
    });

    return () => subscription.unsubscribe();
  }, [supabase]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!password || password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);
    const { error } = await supabase.auth.updateUser({ password });
    setLoading(false);

    if (error) {
      setError(error.message);
    } else {
      setSuccess(true);
    }
  }

  if (success) {
    return (
      <div className="marketing flex min-h-screen flex-col">
        <div className="flex flex-1 items-center justify-center px-4">
          <div className="w-full max-w-sm space-y-6 border border-[var(--m-line)] bg-white p-8 text-center">
            <div className="text-4xl text-[var(--m-twin)]">&#10003;</div>
            <h1 className="text-xl font-semibold">
              Password Updated
            </h1>
            <p className="text-sm text-[var(--m-muted)]">
              Your password has been reset successfully.
            </p>
            <button
              type="button"
              onClick={() => (window.location.href = "/dashboard")}
              className="marketing-cta w-full"
            >
              Go to Dashboard
            </button>
          </div>
        </div>
        <MarketingFooter />
      </div>
    );
  }

  return (
    <div className="marketing flex min-h-screen flex-col">
      <div className="flex flex-1 items-center justify-center px-4">
        <div className="dark w-full max-w-sm border border-[var(--m-line)] bg-card p-8 text-foreground">
          <h1 className="mb-2 text-xl font-semibold">
            Set New Password
          </h1>
          <p className="mb-6 text-sm text-muted-foreground">
            {ready
              ? "Enter your new password below."
              : "Verifying your reset link..."}
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <label className="text-xs font-medium text-muted-foreground">
                New Password
              </label>
              <Input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={!ready}
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-medium text-muted-foreground">
                Confirm Password
              </label>
              <Input
                type="password"
                placeholder="••••••••"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                disabled={!ready}
              />
            </div>

            {error && (
              <p className="bg-red-500/10 px-3 py-2 text-xs text-red-400">
                {error}
              </p>
            )}

            <Button
              type="submit"
              disabled={loading || !ready}
              className="h-11 w-full rounded-none bg-[var(--m-cta)] text-white hover:bg-[var(--m-cta-hover)]"
            >
              {loading ? "Updating..." : "Update Password"}
            </Button>
          </form>
        </div>
      </div>
      <MarketingFooter />
    </div>
  );
}
