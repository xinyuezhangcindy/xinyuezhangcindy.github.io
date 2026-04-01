"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/config/site";

export default function SiteHeader() {
  const pathname = usePathname();

  // The landing page is full-screen — no header
  if (pathname === "/") return null;

  return (
    <header className="sticky top-0 z-40 bg-background/90 backdrop-blur-sm border-b border-border">
      <div className="max-w-3xl mx-auto px-6 h-14 flex items-center justify-between">
        {/* Logo / name — links back to landing */}
        <Link
          href="/"
          className="font-serif text-lg text-foreground hover:text-accent transition-colors"
        >
          {siteConfig.name}
        </Link>

        <nav className="flex items-center gap-6">
          <NavLink href="/about" active={pathname === "/about"}>
            About
          </NavLink>
          <NavLink href="/journey" active={pathname === "/journey"}>
            Journey
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

function NavLink({
  href,
  active,
  children,
}: {
  href: string;
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={`text-sm transition-colors pb-0.5 ${
        active
          ? "text-foreground border-b-2 border-accent"
          : "text-muted hover:text-foreground"
      }`}
    >
      {children}
    </Link>
  );
}
