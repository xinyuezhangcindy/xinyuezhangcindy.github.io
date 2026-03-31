import { siteConfig } from "@/config/site";

export default function HeroSection() {
  return (
    <div className="mb-10">
      <h1 className="font-serif text-4xl sm:text-5xl text-foreground mb-3">
        {siteConfig.name}
      </h1>
      <p className="text-muted text-base sm:text-lg leading-relaxed">
        {siteConfig.tagline}
      </p>
    </div>
  );
}
