"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { AuthModal } from "@/components/auth-modal";
import { useAuth } from "@/components/auth-provider";
import Link from "next/link";

export function NavAuth() {
  const { user, loading, signOut } = useAuth();
  const [authOpen, setAuthOpen] = useState(false);

  if (loading) {
    return (
      <div className="h-8 w-16 animate-pulse rounded-md bg-[var(--m-line)]" />
    );
  }

  if (user) {
    return (
      <div className="flex items-center gap-3">
        <Link
          href="/dashboard"
          className="text-sm text-[var(--m-muted)] transition-colors hover:text-[var(--m-ink)]"
        >
          Dashboard
        </Link>
        <Link
          href="/account"
          className="hidden text-sm text-[var(--m-muted)] transition-colors hover:text-[var(--m-ink)] sm:inline"
        >
          Account
        </Link>
        <Button
          size="sm"
          variant="outline"
          className="h-10 border-[var(--m-ink)] bg-transparent text-[var(--m-ink)] hover:bg-[var(--m-ink)] hover:text-[var(--m-bg)]"
          onClick={() => signOut()}
        >
          Logout
        </Button>
      </div>
    );
  }

  return (
    <>
      <Button
        size="sm"
        className="h-10 rounded-none bg-[var(--m-cta)] px-4 text-white hover:bg-[var(--m-cta-hover)]"
        onClick={() => setAuthOpen(true)}
      >
        Login / Signup
      </Button>
      <AuthModal open={authOpen} onOpenChange={setAuthOpen} redirectOnLogin="/dashboard" />
    </>
  );
}
