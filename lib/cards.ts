import { slugify } from "@/lib/slug";
import { defaultDraft, templates } from "@/lib/templates";
import type { CardDraft, CardStatus } from "@/lib/types";
import { isSupabaseConfigured, supabase } from "@/lib/supabase";

type CardFields = {
  hostName?: string;
  eventDate?: string;
  eventTime?: string;
  location?: string;
  note?: string;
};

type CardRow = {
  slug: string;
  title: string;
  event_type: string;
  template_id: string;
  custom_fields: CardFields | null;
  status: CardStatus;
};

function stringValue(value: unknown, fallback: string) {
  return typeof value === "string" ? value : fallback;
}

export function cardRowToDraft(row: CardRow): CardDraft {
  const fields = row.custom_fields ?? {};

  return {
    title: row.title,
    hostName: stringValue(fields.hostName, defaultDraft.hostName),
    eventDate: stringValue(fields.eventDate, defaultDraft.eventDate),
    eventTime: stringValue(fields.eventTime, defaultDraft.eventTime),
    location: stringValue(fields.location, defaultDraft.location),
    note: stringValue(fields.note, defaultDraft.note),
    templateId: row.template_id,
    slug: row.slug,
    status: row.status
  };
}

export function draftToCardPayload(draft: CardDraft, userId: string, status: CardStatus) {
  const template = templates.find((item) => item.id === draft.templateId) ?? templates[0];
  const title = draft.title.trim() || defaultDraft.title;
  const slug = draft.slug.trim() || slugify(title);

  return {
    user_id: userId,
    slug,
    title,
    event_type: template.category,
    template_id: template.id,
    custom_fields: {
      hostName: draft.hostName,
      eventDate: draft.eventDate,
      eventTime: draft.eventTime,
      location: draft.location,
      note: draft.note
    },
    status
  };
}

export async function ensureSupabaseProfile(userId: string, email?: string | null) {
  if (!supabase) return;

  const { error } = await supabase.from("users").insert({
    id: userId,
    email: email ?? "",
    plan: "free"
  });

  if (error && error.code !== "23505") {
    throw error;
  }
}

export async function saveCardDraft(draft: CardDraft, status: CardStatus) {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error("Supabase is not configured.");
  }

  const {
    data: { user },
    error: userError
  } = await supabase.auth.getUser();

  if (userError) throw userError;
  if (!user) throw new Error("Please sign in before saving to Supabase.");

  await ensureSupabaseProfile(user.id, user.email);

  const payload = draftToCardPayload(draft, user.id, status);
  const { data, error } = await supabase
    .from("cards")
    .upsert(payload, { onConflict: "slug" })
    .select("slug,title,event_type,template_id,custom_fields,status")
    .single();

  if (error) throw error;

  return cardRowToDraft(data as CardRow);
}

export async function getPublishedCardDraft(slug: string) {
  if (!isSupabaseConfigured || !supabase) {
    return null;
  }

  const { data, error } = await supabase
    .from("cards")
    .select("slug,title,event_type,template_id,custom_fields,status")
    .eq("slug", slug)
    .eq("status", "published")
    .maybeSingle();

  if (error || !data) {
    return null;
  }

  return cardRowToDraft(data as CardRow);
}
