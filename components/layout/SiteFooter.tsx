import { siteConfig } from "@/config/site";

export default function SiteFooter() {
  return (
    <footer className="border-t border-border py-6">
      <div className="max-w-3xl mx-auto px-6 text-center text-xs text-muted">
        © {new Date().getFullYear()} {siteConfig.name}
      </div>
    </footer>
  );
}
