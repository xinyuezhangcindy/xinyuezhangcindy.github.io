"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";

const PROMPT = "Hi! So excited to meet you. Which version of me do you want to explore first?";
const TYPING_SPEED_MS = 28; // ms per character

interface OptionCard {
  emoji: string;
  svgPath: string; // Quiver AI illustration
  label: string;
  sub: string;
  href: string;
  hoverBorder: string;
  hoverBg: string;
}

const OPTIONS: OptionCard[] = [
  {
    emoji: "💼",
    svgPath: "/svgs/professional.svg",
    label: "The Professional",
    sub: "Consulting · Research · PM · Policy",
    href: "/about",
    hoverBorder: "hover:border-blue-300",
    hoverBg: "hover:bg-blue-50/60",
  },
  {
    emoji: "🌍",
    svgPath: "/svgs/explorer.svg",
    label: "The Explorer",
    sub: "30+ countries · Hackathons · Stories",
    href: "/journey",
    hoverBorder: "hover:border-violet-300",
    hoverBg: "hover:bg-violet-50/60",
  },
];

export default function LandingDialog({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const [displayedText, setDisplayedText] = useState("");
  const [showOptions, setShowOptions] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const indexRef = useRef(0);

  // Type out the prompt character by character
  useEffect(() => {
    const interval = setInterval(() => {
      if (indexRef.current < PROMPT.length) {
        setDisplayedText(PROMPT.slice(0, indexRef.current + 1));
        indexRef.current++;
      } else {
        clearInterval(interval);
        setTimeout(() => setShowOptions(true), 350);
      }
    }, TYPING_SPEED_MS);
    return () => clearInterval(interval);
  }, []);

  const handleOption = (href: string) => {
    setLeaving(true);
    setTimeout(() => router.push(href), 380);
  };

  return (
    // Backdrop — click outside to dismiss
    <div
      className="fixed inset-0 z-50 flex items-center justify-center px-4"
      style={{ animation: "fadeIn 0.35s ease forwards" }}
      onClick={(e) => {
        if (e.target === e.currentTarget && !leaving) onClose();
      }}
    >
      {/* Glassmorphism card */}
      <div
        className="relative w-full max-w-md bg-white/85 backdrop-blur-2xl rounded-3xl shadow-2xl px-8 py-10 border border-white/60"
        style={{
          animation: leaving
            ? "slideDown 0.35s ease forwards"
            : "slideUp 0.4s cubic-bezier(0.34,1.56,0.64,1) forwards",
        }}
      >
        {/* Typing text */}
        <p className="text-[17px] leading-relaxed text-[#111827] font-medium min-h-[56px]">
          {displayedText}
          {/* Blinking cursor while typing */}
          {displayedText.length < PROMPT.length && (
            <span
              className="inline-block w-0.5 h-4 bg-[#111827] ml-0.5 align-middle"
              style={{ animation: "blink 0.75s step-end infinite" }}
            />
          )}
        </p>

        {/* Option cards */}
        {showOptions && (
          <div
            className="mt-7 grid grid-cols-2 gap-3"
            style={{ animation: "fadeUp 0.4s ease forwards" }}
          >
            {OPTIONS.map((opt) => (
              <button
                key={opt.href}
                onClick={() => handleOption(opt.href)}
                className={`group flex flex-col items-center gap-2.5 text-center rounded-2xl border-2 border-[#E5E7EB] bg-white p-4 transition-all duration-200 ${opt.hoverBorder} ${opt.hoverBg} hover:shadow-md hover:-translate-y-0.5 active:scale-95`}
              >
                {/* Quiver AI illustration */}
                <div className="w-16 h-16 flex items-center justify-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={opt.svgPath}
                    alt={opt.label}
                    className="w-full h-full object-contain"
                  />
                </div>
                <span className="text-sm font-semibold text-[#111827] leading-tight">
                  {opt.label}
                </span>
                <span className="text-[11px] text-[#9CA3AF] leading-snug">
                  {opt.sub}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
