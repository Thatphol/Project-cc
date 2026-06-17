import Link from "next/link";
import { Sparkles } from "lucide-react";

const links = [
  { href: "/", label: "Home" },
  { href: "/login", label: "Login" },
  { href: "/templates", label: "Templates" },
  { href: "/create", label: "Builder" },
  { href: "/profile", label: "Profile" }
];

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <main className="min-h-screen">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-ink/85 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <Link href="/" className="flex items-center gap-2 font-semibold">
            <span className="grid size-9 place-items-center rounded-lg bg-coral text-white shadow-glow">
              <Sparkles size={18} />
            </span>
            InviteCard
          </Link>
          <div className="hidden items-center gap-1 sm:flex">
            {links.map((link) => (
              <Link
                className="rounded-lg px-3 py-2 text-sm text-zinc-300 transition hover:bg-white/10 hover:text-white"
                href={link.href}
                key={link.href}
              >
                {link.label}
              </Link>
            ))}
          </div>
          <Link
            href="/create"
            className="rounded-lg bg-coral px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#ff665c]"
          >
            Create
          </Link>
        </nav>
      </header>
      {children}
    </main>
  );
}
