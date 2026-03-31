import { siteConfig } from "@/config/site";

export default function BioBlock() {
  return (
    <div className="mb-10 space-y-4">
      <p className="text-base leading-relaxed text-foreground">{siteConfig.bio}</p>
      <p className="text-sm leading-relaxed text-muted">{siteConfig.backgroundSummary}</p>
    </div>
  );
}
