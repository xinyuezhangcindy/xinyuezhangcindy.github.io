"use client";

import { usePathname } from "next/navigation";
import { siteConfig } from "@/config/site";

export default function SiteFooter() {
  const pathname = usePathname();

  // No footer on the landing page
  if (pathname === "/") return null;

  return (
    <footer className="border-t border-border py-6">
      <div className="max-w-3xl mx-auto px-6 text-center text-xs text-muted">
        © {new Date().getFullYear()} {siteConfig.name}
      </div>
    </footer>
  );
}
