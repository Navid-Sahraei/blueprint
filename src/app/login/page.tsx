import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";

import { Wordmark } from "@/components/brand-mark";

import { AuthForm } from "@/components/auth-form";

export const metadata: Metadata = { title: "Log in" };

export default function LoginPage() {
  return (
    <main className="blueprint-grid flex min-h-screen items-center justify-center px-4">
      <div className="slab w-full max-w-sm p-8">
        <Link
          href="/"
          className="inline-block text-ink transition-colors hover:text-accent"
          aria-label="Blueprint, home"
        >
          <Wordmark />
        </Link>
        <h1 className="mt-6 display-sm text-xl text-ink">
          Log in
        </h1>
        <p className="mb-6 mt-1 text-sm text-muted-foreground">
          Pick up where the year left off.
        </p>
        <Suspense>
          <AuthForm mode="login" />
        </Suspense>
      </div>
    </main>
  );
}
