"use client";

import { useState } from "react";
import { Mail, FileText, ExternalLink } from "lucide-react";
import { siteConfig } from "@/config/site";
import ResumeModal from "./ResumeModal";

export default function LinksRow() {
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  return (
    <>
      <div className="mb-12 flex flex-wrap items-center gap-5">
        {/* GitHub */}
        <a
          href={siteConfig.github}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 text-sm text-muted hover:text-accent transition-colors"
        >
          <ExternalLink size={14} />
          GitHub
        </a>

        {/* LinkedIn */}
        <a
          href={siteConfig.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 text-sm text-muted hover:text-accent transition-colors"
        >
          <ExternalLink size={14} />
          LinkedIn
        </a>

        {/* Email */}
        <a
          href={`mailto:${siteConfig.email}`}
          className="flex items-center gap-1.5 text-sm text-muted hover:text-accent transition-colors"
        >
          <Mail size={14} />
          {siteConfig.email}
        </a>

        {/* Resume — opens email-collection modal */}
        <button
          onClick={() => setResumeModalOpen(true)}
          className="flex items-center gap-1.5 text-sm text-muted hover:text-accent transition-colors cursor-pointer"
        >
          <FileText size={14} />
          Resume
        </button>
      </div>

      {resumeModalOpen && (
        <ResumeModal onClose={() => setResumeModalOpen(false)} />
      )}
    </>
  );
}
