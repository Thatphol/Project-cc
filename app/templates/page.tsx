"use client";

import Link from "next/link";
import { Check, Crown } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { InvitePreview } from "@/components/InvitePreview";
import { defaultDraft, templates } from "@/lib/templates";

export default function TemplatesPage() {
  return (
    <AppShell>
      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-coral">Phase 2</p>
            <h1 className="mt-3 text-4xl font-semibold">Template picker</h1>
            <p className="mt-3 max-w-2xl text-zinc-400">
              5 starter templates for the MVP. Premium capacity is modeled in data, but all 5 are free for launch testing.
            </p>
          </div>
          <Link className="rounded-lg bg-coral px-4 py-3 text-center font-semibold" href="/create">
            Customize card
          </Link>
        </div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {templates.map((template) => (
            <article className="rounded-lg border border-white/10 bg-surface p-4" key={template.id}>
              <div className="pointer-events-none scale-[0.72] origin-top">
                <InvitePreview draft={{ ...defaultDraft, templateId: template.id, title: template.name }} />
              </div>
              <div className="-mt-32 pt-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm text-zinc-400">{template.category}</p>
                    <h2 className="text-xl font-semibold">{template.name}</h2>
                  </div>
                  {template.isPremium ? (
                    <Crown className="text-amber-300" size={22} />
                  ) : (
                    <Check className="text-emerald-300" size={22} />
                  )}
                </div>
                <p className="mt-3 text-sm leading-6 text-zinc-400">{template.description}</p>
                <Link
                  className="mt-4 inline-block w-full rounded-lg border border-white/15 px-4 py-3 text-center font-semibold transition hover:bg-white/10"
                  href={`/create?template=${template.id}`}
                >
                  Use template
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </AppShell>
  );
}
