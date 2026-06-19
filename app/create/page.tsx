"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Eye, Lock, Save, Send } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { InvitePreview } from "@/components/InvitePreview";
import { saveCardDraft } from "@/lib/cards";
import { isSupabaseConfigured } from "@/lib/supabase";
import { defaultDraft, templates } from "@/lib/templates";
import { slugify } from "@/lib/slug";
import { getStoredDraft, getStoredUser, storeDraft } from "@/lib/storage";
import type { CardDraft, CardStatus, Plan } from "@/lib/types";

const fields = [
  { key: "title", label: "ชื่องาน", type: "text" },
  { key: "eventDate", label: "วันที่", type: "date" },
  { key: "location", label: "สถานที่", type: "text" },
  { key: "eventTime", label: "เวลา", type: "time" },
  { key: "note", label: "ข้อความเพิ่มเติม", type: "textarea" }
] as const;

export default function CreatePage() {
  return (
    <Suspense fallback={<CreateFallback />}>
      <CreateContent />
    </Suspense>
  );
}

function CreateFallback() {
  return (
    <AppShell>
      <section className="mx-auto max-w-6xl px-4 py-10">
        <div className="rounded-lg border border-white/10 bg-surface p-6 text-zinc-300">
          Loading builder...
        </div>
      </section>
    </AppShell>
  );
}

function CreateContent() {
  const params = useSearchParams();
  const selectedTemplate = params.get("template");
  const [draft, setDraft] = useState<CardDraft>(() => {
    const stored = getStoredDraft();
    return {
      ...(stored ?? defaultDraft),
      templateId: selectedTemplate ?? stored?.templateId ?? defaultDraft.templateId
    };
  });
  const [plan] = useState<Plan>(() => getStoredUser()?.plan ?? "free");
  const [message, setMessage] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const customFieldLimit = plan === "free" ? 3 : fields.length;

  const fieldRows = useMemo(
    () =>
      fields.map((field, index) => ({
        ...field,
        isLocked: index >= customFieldLimit
      })),
    [customFieldLimit]
  );

  function updateDraft(key: keyof CardDraft, value: string) {
    setDraft((current) => {
      const next = {
        ...current,
        [key]: value,
        slug: key === "title" ? slugify(value) : current.slug
      };
      return next;
    });
  }

  async function save(status: CardStatus) {
    setIsSaving(true);
    setMessage("");

    try {
      const next = { ...draft, status };

      if (isSupabaseConfigured) {
        const saved = await saveCardDraft(next, status);
        setDraft(saved);
        storeDraft(saved);
        setMessage(status === "published" ? `Published to Supabase at /${saved.slug}` : "Draft saved to Supabase.");
      } else {
        setDraft(next);
        storeDraft(next);
        setMessage(status === "published" ? `Published locally at /${next.slug}` : "Draft saved locally.");
      }
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Unable to save this card.");
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <AppShell>
      <section className="mx-auto max-w-6xl px-4 py-10">
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-coral">Phase 3</p>
            <h1 className="mt-3 text-4xl font-semibold">Card builder</h1>
            <p className="mt-3 max-w-2xl text-zinc-400">
              Edit the event details and watch the mobile-first invite update live. Free plan can customize 3 fields.
            </p>
          </div>
          <div className="flex gap-3">
            <button
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-4 py-3 font-semibold transition hover:bg-white/10"
              disabled={isSaving}
              onClick={() => save("draft")}
              type="button"
            >
              <Save size={18} /> {isSaving ? "Saving..." : "Save draft"}
            </button>
            <button
              className="inline-flex items-center gap-2 rounded-lg bg-coral px-4 py-3 font-semibold text-white transition hover:bg-[#ff665c]"
              disabled={isSaving}
              onClick={() => save("published")}
              type="button"
            >
              <Send size={18} /> {isSaving ? "Saving..." : "Publish"}
            </button>
          </div>
        </div>
        <div className="grid gap-8 lg:grid-cols-[1fr_430px]">
          <div className="rounded-lg border border-white/10 bg-surface p-5">
            <div className="mb-5 grid gap-4 sm:grid-cols-2">
              <label>
                <span className="mb-2 block text-sm text-zinc-300">Template</span>
                <select
                  className="focus-ring w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white"
                  onChange={(event) => updateDraft("templateId", event.target.value)}
                  value={draft.templateId}
                >
                  {templates.map((template) => (
                    <option className="bg-surface" key={template.id} value={template.id}>
                      {template.category} - {template.name}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                <span className="mb-2 block text-sm text-zinc-300">Readable slug</span>
                <input
                  className="focus-ring w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white"
                  onChange={(event) => updateDraft("slug", slugify(event.target.value))}
                  value={draft.slug}
                />
              </label>
            </div>
            <div className="space-y-4">
              {fieldRows.map((field) => (
                <label className="block" key={field.key}>
                  <span className="mb-2 flex items-center justify-between text-sm text-zinc-300">
                    {field.label}
                    {field.isLocked && (
                      <span className="inline-flex items-center gap-1 text-xs text-amber-200">
                        <Lock size={13} /> Premium
                      </span>
                    )}
                  </span>
                  {field.type === "textarea" ? (
                    <textarea
                      className="focus-ring min-h-28 w-full resize-none rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white disabled:opacity-45"
                      disabled={field.isLocked}
                      onChange={(event) => updateDraft(field.key, event.target.value)}
                      value={draft[field.key]}
                    />
                  ) : (
                    <input
                      className="focus-ring w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white disabled:opacity-45"
                      disabled={field.isLocked}
                      onChange={(event) => updateDraft(field.key, event.target.value)}
                      type={field.type}
                      value={draft[field.key]}
                    />
                  )}
                </label>
              ))}
            </div>
            {message && (
              <div className="mt-5 rounded-lg bg-white/5 p-4 text-sm text-zinc-300">
                {message}{" "}
                {draft.status === "published" && (
                  <Link className="font-semibold text-coral" href={`/${draft.slug}`}>
                    Open preview
                  </Link>
                )}
              </div>
            )}
          </div>
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-zinc-300">
              <Eye size={18} /> Live preview
            </div>
            <InvitePreview draft={draft} />
          </aside>
        </div>
      </section>
    </AppShell>
  );
}
