"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { AppShell } from "@/components/AppShell";
import { ensureSupabaseProfile } from "@/lib/cards";
import { isSupabaseConfigured, supabase } from "@/lib/supabase";
import { storeUser } from "@/lib/storage";

export default function AuthCallbackPage() {
  return (
    <Suspense fallback={<CallbackShell message="Completing sign-in..." />}>
      <AuthCallbackContent />
    </Suspense>
  );
}

function AuthCallbackContent() {
  const router = useRouter();
  const params = useSearchParams();
  const [message, setMessage] = useState("Completing sign-in...");
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    async function completeSignIn() {
      try {
        if (!isSupabaseConfigured || !supabase) {
          throw new Error("Supabase is not configured.");
        }

        const code = params.get("code");

        if (code) {
          const { error } = await supabase.auth.exchangeCodeForSession(code);
          if (error) throw error;
        }

        const {
          data: { user },
          error: userError
        } = await supabase.auth.getUser();

        if (userError) throw userError;
        if (!user?.email) throw new Error("Google sign-in did not return a user.");

        await ensureSupabaseProfile(user.id, user.email);
        storeUser({ email: user.email, plan: "free" });
        router.replace("/profile");
      } catch (error) {
        setIsError(true);
        setMessage(error instanceof Error ? error.message : "Unable to complete Google sign-in.");
      }
    }

    completeSignIn();
  }, [params, router]);

  return <CallbackShell isError={isError} message={message} />;
}

function CallbackShell({ isError = false, message }: { isError?: boolean; message: string }) {
  return (
    <AppShell>
      <section className="mx-auto grid min-h-[calc(100vh-65px)] max-w-6xl place-items-center px-4 py-10">
        <div className="w-full max-w-md rounded-lg border border-white/10 bg-surface p-6 shadow-glow">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-coral">Auth callback</p>
          <h1 className="mt-3 text-3xl font-semibold">{isError ? "Sign-in needs attention" : "Signing you in"}</h1>
          <p className="mt-4 rounded-lg bg-white/5 p-3 text-sm text-zinc-300">{message}</p>
          {isError && (
            <Link className="mt-5 inline-flex rounded-lg bg-coral px-4 py-3 font-semibold text-white" href="/login">
              Back to login
            </Link>
          )}
        </div>
      </section>
    </AppShell>
  );
}
