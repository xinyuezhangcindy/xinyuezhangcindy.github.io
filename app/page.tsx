"use client";

import { useState } from "react";
import LandingDialog from "@/components/landing/LandingDialog";

export default function LandingPage() {
  const [dialogOpen, setDialogOpen] = useState(false);

  return (
    <>
      {/* ── Keyframe definitions ─────────────────────────────── */}
      <style>{`
        @keyframes blobFloat1 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          40%       { transform: translate(-40px, -60px) scale(1.08); }
          70%       { transform: translate(30px, 20px) scale(0.95); }
        }
        @keyframes blobFloat2 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          35%       { transform: translate(50px, -30px) scale(1.05); }
          65%       { transform: translate(-20px, 40px) scale(0.97); }
        }
        @keyframes blobFloat3 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          45%       { transform: translate(-25px, 50px) scale(1.06); }
          75%       { transform: translate(40px, -20px) scale(0.93); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(32px) scale(0.97); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes slideDown {
          from { opacity: 1; transform: translateY(0) scale(1); }
          to   { opacity: 0; transform: translateY(24px) scale(0.97); }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(12px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0; }
        }
        @keyframes heroFadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes hintPulse {
          0%, 100% { opacity: 0.45; }
          50%       { opacity: 0.8; }
        }
      `}</style>

      {/* ── Full-screen container ─────────────────────────────── */}
      <div
        className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-white cursor-pointer select-none"
        onClick={() => !dialogOpen && setDialogOpen(true)}
      >
        {/* ── Aurora gradient blobs ──────────────────────────── */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {/* Purple blob — top-left */}
          <div
            className="absolute rounded-full opacity-40"
            style={{
              width: 640,
              height: 640,
              top: "-180px",
              left: "-160px",
              background:
                "radial-gradient(circle at center, #A78BFA, transparent 70%)",
              animation: "blobFloat1 14s ease-in-out infinite",
            }}
          />
          {/* Cyan blob — top-right */}
          <div
            className="absolute rounded-full opacity-35"
            style={{
              width: 560,
              height: 560,
              top: "-120px",
              right: "-140px",
              background:
                "radial-gradient(circle at center, #67E8F9, transparent 70%)",
              animation: "blobFloat2 17s ease-in-out infinite",
            }}
          />
          {/* Pink blob — bottom-left */}
          <div
            className="absolute rounded-full opacity-30"
            style={{
              width: 500,
              height: 500,
              bottom: "-160px",
              left: "-80px",
              background:
                "radial-gradient(circle at center, #F9A8D4, transparent 70%)",
              animation: "blobFloat3 12s ease-in-out infinite",
            }}
          />
          {/* Amber blob — bottom-right */}
          <div
            className="absolute rounded-full opacity-25"
            style={{
              width: 420,
              height: 420,
              bottom: "-100px",
              right: "-60px",
              background:
                "radial-gradient(circle at center, #FDE68A, transparent 70%)",
              animation: "blobFloat1 19s ease-in-out infinite reverse",
            }}
          />
        </div>

        {/* ── Hero text ──────────────────────────────────────── */}
        <div
          className="relative z-10 text-center px-6 max-w-xl"
          style={{ animation: "heroFadeIn 0.9s ease forwards" }}
        >
          <p className="text-[11px] uppercase tracking-[0.25em] text-[#9CA3AF] mb-5 font-medium">
            Welcome
          </p>
          <h1 className="font-serif text-5xl sm:text-6xl text-[#111827] leading-tight mb-6">
            Cindy&apos;s{" "}
            <span
              className="relative inline-block"
              style={{
                background: "linear-gradient(135deg, #7C3AED, #EC4899)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Playground
            </span>
            .
          </h1>

          {/* Hint */}
          <p
            className="text-sm text-[#9CA3AF] mt-2"
            style={{ animation: "hintPulse 3s ease-in-out infinite" }}
          >
            Click anywhere to enter
          </p>
        </div>
      </div>

      {/* ── Dialog overlay ─────────────────────────────────── */}
      {dialogOpen && (
        <LandingDialog onClose={() => setDialogOpen(false)} />
      )}
    </>
  );
}
