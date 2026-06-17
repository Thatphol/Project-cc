import { CalendarDays, Clock, MapPin } from "lucide-react";
import { templates } from "@/lib/templates";
import type { CardDraft } from "@/lib/types";

export function InvitePreview({ draft }: { draft: CardDraft }) {
  const template =
    templates.find((item) => item.id === draft.templateId) ?? templates[0];

  return (
    <section
      className="mx-auto w-full max-w-sm overflow-hidden rounded-2xl p-4 shadow-2xl"
      style={{ background: template.palette.bg, color: template.palette.text }}
    >
      <div
        className="min-h-[520px] rounded-xl border p-6"
        style={{
          background: template.palette.panel,
          borderColor: `${template.palette.accent}33`
        }}
      >
        <div
          className="mb-8 h-2 w-24 rounded-full"
          style={{ background: template.palette.accent }}
        />
        <p className="text-xs font-semibold uppercase tracking-[0.24em] opacity-70">
          {template.category} Invitation
        </p>
        <h2 className="mt-5 text-4xl font-semibold leading-tight">
          {draft.title || "Untitled Event"}
        </h2>
        <p className="mt-4 text-sm leading-6 opacity-75">
          Hosted by {draft.hostName || "your host"}
        </p>
        <div className="my-8 h-px" style={{ background: `${template.palette.accent}33` }} />
        <div className="space-y-4 text-sm">
          <PreviewRow icon={<CalendarDays size={18} />} text={draft.eventDate || "Event date"} />
          <PreviewRow icon={<Clock size={18} />} text={draft.eventTime || "Event time"} />
          <PreviewRow icon={<MapPin size={18} />} text={draft.location || "Event location"} />
        </div>
        <p className="mt-8 rounded-xl p-4 text-sm leading-6" style={{ background: `${template.palette.accentAlt}26` }}>
          {draft.note || "Add a warm invitation note for your guests."}
        </p>
        <div className="mt-8 flex items-center justify-between text-xs opacity-70">
          <span>invitecard.app/{draft.slug || "my-invite"}</span>
          <span>{draft.status}</span>
        </div>
      </div>
    </section>
  );
}

function PreviewRow({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="grid size-9 place-items-center rounded-lg bg-black/5">{icon}</span>
      <span>{text}</span>
    </div>
  );
}
