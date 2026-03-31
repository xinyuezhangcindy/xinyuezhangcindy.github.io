import { Mail, FileText, ExternalLink } from "lucide-react";
import { siteConfig } from "@/config/site";

export default function LinksRow() {
  const links = [
    {
      href: siteConfig.github,
      label: "GitHub",
      icon: <ExternalLink size={14} />,
      external: true,
    },
    {
      href: siteConfig.linkedin,
      label: "LinkedIn",
      icon: <ExternalLink size={14} />,
      external: true,
    },
    {
      href: `mailto:${siteConfig.email}`,
      label: "Email",
      icon: <Mail size={14} />,
      external: false,
    },
    {
      href: siteConfig.resumeUrl,
      label: "Resume",
      icon: <FileText size={14} />,
      external: true,
      download: true,
    },
  ];

  return (
    <div className="mb-12 flex flex-wrap items-center gap-5">
      {links.map((link) => (
        <a
          key={link.label}
          href={link.href}
          target={link.external ? "_blank" : undefined}
          rel={link.external ? "noopener noreferrer" : undefined}
          download={link.download ? "Cindy_Zhang_Resume.pdf" : undefined}
          className="flex items-center gap-1.5 text-sm text-muted hover:text-accent transition-colors"
        >
          {link.icon}
          {link.label}
        </a>
      ))}
    </div>
  );
}
