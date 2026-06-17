import Link from "next/link";
import { AppShell } from "@/components/AppShell";
import { InvitePreview } from "@/components/InvitePreview";
import { defaultDraft } from "@/lib/templates";

export default function PublicInvitePage({ params }: { params: { slug: string } }) {
  return (
    <AppShell>
      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-10 lg:grid-cols-[430px_1fr]">
        <InvitePreview draft={{ ...defaultDraft, slug: params.slug, status: "published" }} />
        <div className="flex flex-col justify-center">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-coral">Public page stub</p>
          <h1 className="mt-3 text-4xl font-semibold">Invitation preview route</h1>
          <p className="mt-4 max-w-xl leading-7 text-zinc-400">
            This route is included as a phase 3 publish target so readable slugs can be tested now.
            Countdown, calendar, map, RSVP, QR and sharing belong to phases 4-6.
          </p>
          <Link className="mt-6 w-fit rounded-lg bg-coral px-4 py-3 font-semibold" href="/create">
            Back to builder
          </Link>
        </div>
      </section>
    </AppShell>
  );
}
