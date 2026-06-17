"use client";

import { useState } from "react";
import Link from "next/link";
import { LogOut } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { PlanBadge } from "@/components/PlanBadge";
import { clearUser, getStoredUser } from "@/lib/storage";
import type { AppUser } from "@/lib/types";

export default function ProfilePage() {
  const [user, setUser] = useState<AppUser | null>(() => getStoredUser());

  function signOut() {
    clearUser();
    setUser(null);
  }

  return (
    <AppShell>
      <section className="mx-auto max-w-4xl px-4 py-12">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-coral">User profile</p>
        <h1 className="mt-3 text-4xl font-semibold">Plan status</h1>
        <div className="mt-8 rounded-lg border border-white/10 bg-surface p-6">
          {user ? (
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm text-zinc-400">Signed in as</p>
                <p className="mt-1 text-xl font-semibold">{user.email}</p>
                <div className="mt-3">
                  <PlanBadge plan={user.plan} />
                </div>
              </div>
              <button
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/15 px-4 py-3 font-semibold text-white transition hover:bg-white/10"
                onClick={signOut}
                type="button"
              >
                <LogOut size={18} /> Sign out
              </button>
            </div>
          ) : (
            <div>
              <p className="text-zinc-300">No local session found.</p>
              <Link className="mt-4 inline-block rounded-lg bg-coral px-4 py-3 font-semibold" href="/login">
                Go to login
              </Link>
            </div>
          )}
        </div>
      </section>
    </AppShell>
  );
}
