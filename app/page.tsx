import Link from "next/link";
import { ArrowRight, LayoutTemplate, QrCode, Users } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { InvitePreview } from "@/components/InvitePreview";
import { defaultDraft } from "@/lib/templates";

const features = [
  {
    icon: LayoutTemplate,
    title: "Template picker",
    text: "เริ่มจาก 5 template หลักสำหรับ wedding, corporate, birthday, party และ general"
  },
  {
    icon: QrCode,
    title: "Share-ready",
    text: "โครง flow พร้อมต่อ QR/link sharing ใน phase ถัดไป"
  },
  {
    icon: Users,
    title: "RSVP foundation",
    text: "วาง data model สำหรับ guest response และ dashboard ตั้งแต่ต้น"
  }
];

export default function Home() {
  return (
    <AppShell>
      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-12 lg:grid-cols-[1fr_420px] lg:py-16">
        <div className="flex flex-col justify-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.24em] text-coral">
            Digital invitation MVP
          </p>
          <h1 className="max-w-3xl text-5xl font-semibold leading-tight sm:text-6xl">
            สร้างบัตรเชิญออนไลน์ที่แชร์ง่ายและตาม RSVP ได้
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-zinc-300">
            InviteCard คือ prototype สำหรับ host ที่อยากสร้างบัตรเชิญสวย ๆ
            เลือก template แก้รายละเอียดงาน ดู preview และ publish เป็นลิงก์ readable ได้ในไม่กี่นาที
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/create"
              className="inline-flex items-center gap-2 rounded-lg bg-coral px-5 py-3 font-semibold text-white transition hover:bg-[#ff665c]"
            >
              Start building <ArrowRight size={18} />
            </Link>
            <Link
              href="/templates"
              className="rounded-lg border border-white/15 px-5 py-3 font-semibold text-white transition hover:bg-white/10"
            >
              Browse templates
            </Link>
          </div>
        </div>
        <InvitePreview draft={defaultDraft} />
      </section>
      <section className="border-y border-white/10 bg-surface/60">
        <div className="mx-auto grid max-w-6xl gap-4 px-4 py-8 md:grid-cols-3">
          {features.map((feature) => (
            <article className="rounded-lg border border-white/10 bg-white/[0.04] p-5" key={feature.title}>
              <feature.icon className="text-coral" size={24} />
              <h2 className="mt-4 text-lg font-semibold">{feature.title}</h2>
              <p className="mt-2 text-sm leading-6 text-zinc-400">{feature.text}</p>
            </article>
          ))}
        </div>
      </section>
    </AppShell>
  );
}
