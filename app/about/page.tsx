import type { Metadata } from "next";
import HeroSection from "@/components/about/HeroSection";
import BioBlock from "@/components/about/BioBlock";
import LinksRow from "@/components/about/LinksRow";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About — Cindy Zhang",
  description:
    "Economist, builder, and curious traveler. Background in consulting, product, policy, and entrepreneurship.",
};

export default function AboutPage() {
  return (
    <main className="max-w-2xl mx-auto px-6 py-16 sm:py-24">
      <HeroSection />
      <BioBlock />
      <LinksRow />
      <Link
        href="/journey"
        className="text-sm text-muted hover:text-accent transition-colors"
      >
        See my journey →
      </Link>
    </main>
  );
}
