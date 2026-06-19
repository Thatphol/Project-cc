import Link from "next/link";
import { CalendarPlus, MapPinned, Pencil } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { EventCountdown } from "@/components/EventCountdown";
import { InvitePreview } from "@/components/InvitePreview";
import { getPublishedCardDraft } from "@/lib/cards";
import type { CardDraft } from "@/lib/types";

export const dynamic = "force-dynamic";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default async function PublicInvitePage({ params }: PageProps) {
  const { slug } = await params;
  const draft = await getPublishedCardDraft(slug);

  if (!draft) {
    return (
      <AppShell>
        <section className="mx-auto flex min-h-[calc(100vh-65px)] max-w-3xl items-center px-4 py-12">
          <div className="rounded-lg border border-white/10 bg-surface p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-coral">Invitation unavailable</p>
            <h1 className="mt-3 text-3xl font-semibold">This invitation is not published yet.</h1>
            <p className="mt-4 leading-7 text-zinc-400">
              Check the URL, publish the card from the builder, or sign in and save it to Supabase first.
            </p>
            <Link className="mt-6 inline-flex items-center gap-2 rounded-lg bg-coral px-4 py-3 font-semibold" href="/create">
              <Pencil size={18} /> Back to builder
            </Link>
          </div>
        </section>
      </AppShell>
    );
  }

  const calendarLinks = getCalendarLinks(draft);
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(draft.location)}`;

  return (
    <AppShell>
      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-8 lg:grid-cols-[430px_1fr] lg:py-12">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <InvitePreview draft={draft} />
        </div>

        <div className="flex flex-col justify-center">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-coral">You are invited</p>
          <h1 className="mt-3 text-4xl font-semibold leading-tight">{draft.title}</h1>
          <p className="mt-4 max-w-xl leading-7 text-zinc-400">{draft.note}</p>

          <div className="mt-8 rounded-lg border border-white/10 bg-surface p-5">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-zinc-400">Countdown</p>
            <EventCountdown eventDate={draft.eventDate} eventTime={draft.eventTime} />
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <a
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-coral px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#ff665c]"
              href={calendarLinks.google}
              rel="noreferrer"
              target="_blank"
            >
              <CalendarPlus size={18} /> Google
            </a>
            <a
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/15 px-4 py-3 text-sm font-semibold transition hover:bg-white/10"
              download={`${draft.slug}.ics`}
              href={calendarLinks.apple}
            >
              <CalendarPlus size={18} /> Apple
            </a>
            <a
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/15 px-4 py-3 text-sm font-semibold transition hover:bg-white/10"
              href={mapUrl}
              rel="noreferrer"
              target="_blank"
            >
              <MapPinned size={18} /> Map
            </a>
          </div>
        </div>
      </section>
    </AppShell>
  );
}

function getCalendarLinks(draft: CardDraft) {
  const start = getEventDate(draft, 0);
  const end = getEventDate(draft, 2);
  const startStamp = formatFloatingDate(start);
  const endStamp = formatFloatingDate(end);
  const details = `${draft.note}\n\nHosted by ${draft.hostName}`;
  const googleParams = new URLSearchParams({
    action: "TEMPLATE",
    text: draft.title,
    dates: `${startStamp}/${endStamp}`,
    details,
    location: draft.location
  });
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//InviteCard//Invitation//EN",
    "BEGIN:VEVENT",
    `UID:${draft.slug}@invitecard`,
    `DTSTAMP:${formatUtcDate(new Date())}`,
    `DTSTART:${startStamp}`,
    `DTEND:${endStamp}`,
    `SUMMARY:${escapeIcs(draft.title)}`,
    `DESCRIPTION:${escapeIcs(details)}`,
    `LOCATION:${escapeIcs(draft.location)}`,
    "END:VEVENT",
    "END:VCALENDAR"
  ].join("\r\n");

  return {
    google: `https://calendar.google.com/calendar/render?${googleParams.toString()}`,
    apple: `data:text/calendar;charset=utf-8,${encodeURIComponent(ics)}`
  };
}

function getEventDate(draft: CardDraft, addHours: number) {
  const [year, month, day] = draft.eventDate.split("-").map(Number);
  const [hour = 0, minute = 0] = draft.eventTime.split(":").map(Number);
  const date = new Date(year, month - 1, day, hour, minute);
  date.setHours(date.getHours() + addHours);
  return date;
}

function formatFloatingDate(date: Date) {
  return [
    date.getFullYear(),
    pad(date.getMonth() + 1),
    pad(date.getDate()),
    "T",
    pad(date.getHours()),
    pad(date.getMinutes()),
    "00"
  ].join("");
}

function formatUtcDate(date: Date) {
  return date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
}

function escapeIcs(value: string) {
  return value.replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/,/g, "\\,").replace(/;/g, "\\;");
}

function pad(value: number) {
  return String(value).padStart(2, "0");
}
