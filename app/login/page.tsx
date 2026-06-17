"use client";

import { useMemo, useState } from "react";
import { Mail, Lock, KeyRound } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { isSupabaseConfigured, supabase } from "@/lib/supabase";
import { storeUser } from "@/lib/storage";

type Mode = "login" | "register" | "forgot";

export default function LoginPage() {
  const [mode, setMode] = useState<Mode>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const title = useMemo(() => {
    if (mode === "register") return "Create account";
    if (mode === "forgot") return "Reset password";
    return "Welcome back";
  }, [mode]);

  async function submit() {
    setIsLoading(true);
    setMessage("");

    try {
      if (isSupabaseConfigured && supabase) {
        if (mode === "register") {
          const { error } = await supabase.auth.signUp({ email, password });
          if (error) throw error;
          setMessage("Check your email to confirm the new account.");
        } else if (mode === "forgot") {
          const { error } = await supabase.auth.resetPasswordForEmail(email);
          if (error) throw error;
          setMessage("Password reset email sent.");
        } else {
          const { error } = await supabase.auth.signInWithPassword({ email, password });
          if (error) throw error;
          storeUser({ email, plan: "free" });
          setMessage("Signed in with Supabase.");
        }
      } else {
        storeUser({ email: email || "demo@invitecard.app", plan: "free" });
        setMessage("Demo session saved locally. Add Supabase env vars to use real auth.");
      }
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Something went wrong.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <AppShell>
      <section className="mx-auto grid min-h-[calc(100vh-65px)] max-w-6xl place-items-center px-4 py-10">
        <div className="w-full max-w-md rounded-lg border border-white/10 bg-surface p-6 shadow-glow">
          <div className="mb-6">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-coral">Phase 1</p>
            <h1 className="mt-3 text-3xl font-semibold">{title}</h1>
            <p className="mt-2 text-sm leading-6 text-zinc-400">
              Email auth is wired for Supabase when env vars exist. Google OAuth is intentionally left out.
            </p>
          </div>
          <div className="mb-5 grid grid-cols-3 gap-2 rounded-lg bg-white/5 p-1">
            {(["login", "register", "forgot"] as Mode[]).map((item) => (
              <button
                className={`rounded-md px-3 py-2 text-sm transition ${
                  mode === item ? "bg-coral text-white" : "text-zinc-300 hover:bg-white/10"
                }`}
                key={item}
                onClick={() => setMode(item)}
                type="button"
              >
                {item}
              </button>
            ))}
          </div>
          <label className="mb-4 block">
            <span className="mb-2 flex items-center gap-2 text-sm text-zinc-300">
              <Mail size={16} /> Email
            </span>
            <input
              className="focus-ring w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white"
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
              type="email"
              value={email}
            />
          </label>
          {mode !== "forgot" && (
            <label className="mb-5 block">
              <span className="mb-2 flex items-center gap-2 text-sm text-zinc-300">
                <Lock size={16} /> Password
              </span>
              <input
                className="focus-ring w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white"
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Minimum 6 characters"
                type="password"
                value={password}
              />
            </label>
          )}
          <button
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-coral px-4 py-3 font-semibold text-white transition hover:bg-[#ff665c] disabled:cursor-not-allowed disabled:opacity-60"
            disabled={isLoading}
            onClick={submit}
            type="button"
          >
            <KeyRound size={18} />
            {isLoading ? "Working..." : "Continue"}
          </button>
          {message && <p className="mt-4 rounded-lg bg-white/5 p-3 text-sm text-zinc-300">{message}</p>}
        </div>
      </section>
    </AppShell>
  );
}
