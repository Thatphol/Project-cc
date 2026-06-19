"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sparkles } from "lucide-react";

const links = [
  { href: "/", label: "Home" },
  { href: "/templates", label: "Templates" },
  { href: "/create", label: "Builder" },
  { href: "/profile", label: "Profile" },
  { href: "/login", label: "Login" }
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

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
                className={topBarButtonClass(isActivePath(pathname, link.href))}
                href={link.href}
                key={link.href}
              >
                {link.label}
              </Link>
            ))}
          </div>
          <Link
            href="/create"
            className={topBarButtonClass(isActivePath(pathname, "/create"), "px-4 font-semibold")}
          >
            Create
          </Link>
        </nav>
      </header>
      {children}
    </main>
  );
}

function isActivePath(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function topBarButtonClass(isActive: boolean, extra = "") {
  const base =
    "rounded-lg bg-white/10 px-3 py-2 text-sm text-white transition-colors duration-200 ease-out hover:bg-[#333333] hover:text-white";
  const active = isActive ? "bg-white text-ink" : "";

  return [base, active, extra].filter(Boolean).join(" ");
}
