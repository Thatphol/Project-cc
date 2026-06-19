# 🎉 InviteCard — Digital Invitation Web App
**Prototype Target: MVP ภายใน 1 เดือน**

---

## Overview

Web app สำหรับสร้าง แชร์ และจัดการบัตรเชิญดิจิทัล รองรับงานทุกประเภท (แต่งงาน, corporate event, วันเกิด, ปาร์ตี้) โมเดลธุรกิจแบบ **Freemium** — ใช้ฟรีได้จำกัด, Premium ปลดล็อกทุกฟีเจอร์

---

## Core Features (MVP Scope)

| Feature | Free | Premium |
|---|---|---|
| Template ให้เลือก | 5–7 แบบ | 30+ แบบ |
| Customize ข้อความ | จำกัด (3 fields) | ไม่จำกัด |
| Customize รูปภาพ/โลโก้ | ❌ | ✅ |
| RSVP form (ผู้รับตอบรับ) | ✅ (จำกัด 50 คน) | ✅ ไม่จำกัด |
| แชร์ Link / QR Code | ✅ | ✅ |
| Guest List dashboard | จำกัด | เต็ม |
| ลบ branding InviteCard | ❌ | ✅ |

---

## Tech Stack (แนะนำสำหรับ Solo/2-person team บน Cloud)

```
Frontend   : Next.js 14 (App Router) + Tailwind CSS
Backend    : Supabase (Auth, Postgres DB, Storage, Edge Functions)
Hosting    : Vercel (Frontend) + Supabase Cloud (Backend)
QR Code    : qrcode.react หรือ server-side qrcode lib
Email      : Resend.com (transactional email ราคาถูก, DX ดี)
Payment    : Stripe (รองรับ subscription freemium)
```

> เลือก Next.js + Supabase เพราะ: setup เร็ว, managed database, auth built-in, ราคา free tier เพียงพอสำหรับ MVP, scale ได้ในอนาคต

---

## System Architecture (High-level)

```
[User Browser / Mobile Web]
        │
        ▼
[Next.js App — Vercel]
  ├── /create      → Card Builder (template + customize)
  ├── /[cardSlug]  → Public Invitation Page (guest view)
  ├── /rsvp        → RSVP Form
  └── /dashboard   → Host: Guest List + Analytics
        │
        ▼
[Supabase]
  ├── Auth          → Email / Google login
  ├── PostgreSQL    → Cards, RSVPs, Users, Plans
  ├── Storage       → Uploaded images, generated QR
  └── Edge Fn       → Send email on RSVP
```

---

## Data Models (ออกแบบคร่าวๆ)

```sql
users        (id, email, plan: free|premium, created_at)
cards        (id, user_id, slug, title, event_type, template_id,
              custom_fields jsonb, status: draft|published, expires_at)
rsvps        (id, card_id, guest_name, guest_email, status: yes|no|maybe,
              created_at)
templates    (id, name, category, preview_url, is_premium)
```

---

## User Flow

```
1. สมัคร / Login
        ↓
2. เลือก Event type + Template
        ↓
3. กรอกรายละเอียดงาน (customize fields)
        ↓
4. Preview บัตรเชิญ
        ↓
5. Publish → ได้ Link + QR Code
        ↓
6. แชร์ให้แขก (LINE, copy link, download QR)
        ↓
7. แขก RSVP ผ่านหน้า public
        ↓
8. Host ดู Guest List / ตอบกลับ
```

---

## Prototype Task List

### Current Implementation Status

Done:
- Phase 0: Next.js + Tailwind project setup
- Phase 1: Login / Register / Forgot password UI, profile page, plan status
- Phase 1: Google sign-in button and `/auth/callback` route implemented for Supabase OAuth
- Phase 2: 5 templates, template picker, mobile-first preview component
- Phase 3: card builder, free-tier field limit, live preview, Supabase save/publish with local fallback, slug generation
- Phase 4: public invitation page loads published cards, countdown, add-to-calendar, map link
- Header navigation: Login link restored, Create CTA present, active page and hover states styled

Partial:
- Supabase: schema exists with Auth profile trigger; Supabase Cloud project/Auth settings must be verified by the owner
- Auth: email auth path and Google OAuth client flow exist; Google provider settings still need to be completed in Supabase/Google Cloud
- Public page: `/[slug]` route loads published Supabase cards; RSVP and share/QR actions are not connected yet
- Polish: mobile-first layout exists, but real phone QA is still pending

Not started:
- Vercel deploy
- GitHub repo/branch/push
- QR code and sharing tools
- RSVP system
- Guest list dashboard
- Stripe/freemium upgrade flow
- SEO/OG, analytics, Terms/Privacy, soft launch

### Supabase — Owner Action Checklist

สิ่งที่เจ้าของโปรเจกต์ต้องดำเนินการใน Supabase:

- [ ] สร้าง Supabase project ใหม่และรอให้ project พร้อมใช้งาน
- [ ] ไปที่ **SQL Editor** แล้วรันไฟล์ `supabase/schema.sql` ทั้งไฟล์หนึ่งครั้ง หรือรันซ้ำหลัง pull schema ล่าสุด
- [ ] ตรวจใน **Table Editor** ว่ามีตาราง `users`, `templates`, `cards`, `rsvps`
- [ ] ตรวจว่าตาราง `templates` มีข้อมูลเริ่มต้น 5 รายการ
- [ ] ไปที่ **Project Settings > API** แล้วคัดลอก Project URL และ anon/public key
- [ ] สร้าง `.env.local` จาก `.env.example` แล้วใส่ `NEXT_PUBLIC_SUPABASE_URL` และ `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- [ ] ห้ามนำ `service_role` key มาใส่ใน frontend หรือ commit ลง Git
- [ ] ไปที่ **Authentication > Providers > Email** แล้วเปิด Email authentication
- [ ] ไปที่ **Authentication > Providers > Google** แล้วเปิด Google provider
- [ ] สร้าง Google OAuth Client ใน Google Cloud Console แล้วนำ Client ID / Client Secret มาใส่ใน Supabase
- [ ] เลือกว่าจะเปิด Confirm email หรือไม่ (ควรเปิดเมื่อใช้งานจริง)
- [ ] ไปที่ **Authentication > URL Configuration** แล้วตั้ง Site URL สำหรับ local เป็น `http://localhost:3000`
- [ ] เพิ่ม redirect URL สำหรับ Google OAuth เป็น `http://localhost:3000/auth/callback`
- [ ] หลัง Deploy ให้เพิ่ม URL ของ Vercel ใน allowed redirect URLs
- [ ] เพิ่ม environment variables สองตัวเดียวกันใน Vercel แล้ว Redeploy
- [ ] Restart dev server และทดสอบ Register, Login, Google sign-in และ Forgot password ที่ `/login`

สิ่งที่ยังเป็นงานฝั่งพัฒนา ไม่ใช่งานตั้งค่าของเจ้าของโปรเจกต์:

- [x] เพิ่ม trigger สำหรับสร้าง `public.users` จาก `auth.users` อัตโนมัติ
- [x] เปลี่ยน Card Builder จาก Local Storage ให้บันทึกลง Supabase
- [x] ให้หน้า `/[slug]` อ่านข้อมูลบัตรที่ publish แล้วจาก Supabase
- [x] เพิ่มปุ่ม Continue with Google และหน้า `/auth/callback`
- [ ] ทำหน้า Set new password สำหรับลิงก์ Reset password
- [ ] เชื่อมระบบ RSVP และ Guest List เข้ากับฐานข้อมูล

### Unassigned / Cross-phase Requirement
- [ ] User สามารถเปิดและใช้งาน invitation จากโทรศัพท์ได้จริง ยังไม่สรุปว่าจะจัดเข้า Phase ไหน
  - ต้องรองรับ mobile browser ผ่าน public link
  - ต้องทดสอบ flow หลักบนมือถือ: เปิดบัตรเชิญ, อ่านรายละเอียด, กด RSVP, แชร์/เปิด QR link
  - อาจเกี่ยวข้องกับ Phase 4 Public Invitation Page, Phase 5 QR Code & Sharing, Phase 6 RSVP System หรือ Phase 9 Polish & Launch Prep

### Phase 0 — Setup (วันที่ 1–3)
- [x] ตั้ง Next.js project + Tailwind CSS
- [ ] ตั้ง Supabase project (Auth, DB schema) — partial: มี `supabase/schema.sql` พร้อม trigger แล้ว แต่ยังต้อง verify Supabase Cloud project/Auth settings
- [ ] Deploy skeleton บน Vercel
- [ ] สร้าง GitHub repo + branch strategy (main / dev)

### Phase 1 — Auth & User (วันที่ 3–5)
- [ ] Email + Google OAuth ด้วย Supabase Auth — partial: Email auth path พร้อมแล้ว, Google OAuth UI/callback พร้อมแล้ว แต่ยังต้องตั้งค่า Google provider ใน Supabase/Google Cloud
- [x] หน้า Login / Register / Forgot password
- [x] User profile + plan status (free/premium)

### Phase 2 — Template System (วันที่ 5–10)
- [x] ออกแบบ 5 templates (HTML/CSS ต่างกันด้วย theme)
  - Wedding (soft floral)
  - Corporate (clean minimal)
  - Birthday (colorful festive)
  - Party/Casual (bold graphic)
  - General (neutral)
- [x] Template picker UI
- [x] Preview card component แบบ mobile-first

### Phase 3 — Card Builder (วันที่ 10–16)
- [x] Customize form: ชื่องาน, วันที่, สถานที่, เวลา, ข้อความเพิ่มเติม
- [x] จำกัด Free tier: 3 custom fields เท่านั้น
- [x] Live preview ขณะแก้ไข
- [x] Save draft / Publish — Supabase เมื่อ login แล้ว และ local storage fallback เมื่อยังไม่ตั้งค่า Supabase
- [x] Auto-generate slug (readable URL)

### Phase 4 — Public Invitation Page (วันที่ 14–18)
- [x] หน้า /[slug] แสดงบัตรเชิญสวยงามบน mobile และดึง published card จาก Supabase
- [x] Countdown timer ถึงวันงาน
- [x] ปุ่ม Add to Calendar (Google / Apple)
- [x] Map link (Google Maps)

### Phase 5 — QR Code & Sharing (วันที่ 16–19)
- [ ] Generate QR Code จาก card URL
- [ ] Copy link button
- [ ] Download QR (PNG)
- [ ] Share meta tags (OG image) สำหรับ preview บน LINE/FB

### Phase 6 — RSVP System (วันที่ 18–23)
- [ ] หน้า RSVP form (ชื่อ, อีเมล, จำนวนคน, Yes/No/Maybe)
- [ ] Save RSVP ลง Supabase
- [ ] Email notification ให้ host เมื่อมี RSVP ใหม่ (Resend)
- [ ] จำกัด Free tier: RSVP ไม่เกิน 50 คน

### Phase 7 — Guest List Dashboard (วันที่ 22–26)
- [ ] หน้า dashboard สำหรับ host
- [ ] ตาราง Guest List: ชื่อ, status, วันที่ตอบ
- [ ] Export CSV (Premium only)
- [ ] Summary stats: ยืนยัน / ปฏิเสธ / รอ

### Phase 8 — Freemium Gate (วันที่ 25–28)
- [ ] Lock UI บน Premium templates (blur + upgrade prompt)
- [ ] Upgrade flow (Stripe Checkout)
- [ ] Webhook: อัปเดต plan หลัง payment สำเร็จ
- [ ] Plan badge บน dashboard — partial: มี plan badge บน profile แล้ว แต่ยังไม่มี dashboard

### Phase 9 — Polish & Launch Prep (วันที่ 28–30)
- [ ] Mobile responsiveness ทุกหน้า — partial: layout เป็น mobile-first แล้ว แต่ยังไม่ได้ QA บนมือถือจริงครบทุก flow
- [ ] Loading states + error messages — partial: มีบางหน้า เช่น auth/builder fallback แต่ยังไม่ครบทั้งแอป
- [ ] SEO + OG tags
- [ ] Basic analytics (Vercel Analytics หรือ Plausible)
- [ ] Terms of Service / Privacy Policy stub
- [ ] Soft launch / beta link

---

## Out of Scope (MVP)

- Mobile app (iOS/Android) — phase ถัดไป
- Drag & drop card editor
- AI card generation
- Multi-language (i18n)
- Team/Agency accounts
- Custom domain สำหรับ invitation link

---

## Milestones Summary

| สัปดาห์ | เป้าหมาย |
|---|---|
| Week 1 | Setup + Auth + Template picker |
| Week 2 | Card builder + Public page |
| Week 3 | RSVP system + QR Code + Sharing |
| Week 4 | Dashboard + Freemium gate + Polish |

---

## Stack References

- [Next.js Docs](https://nextjs.org/docs)
- [Supabase Docs](https://supabase.com/docs)
- [Resend (email)](https://resend.com)
- [Stripe Docs](https://stripe.com/docs)
- [Vercel Deployment](https://vercel.com/docs)
