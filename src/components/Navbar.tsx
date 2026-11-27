"use client";

import { useState } from "react";
import { Menu, X, Terminal, FileDown } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

const navLinks = [
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-800/80 bg-zinc-950/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <a
          href="#"
          className="flex items-center gap-2.5 text-sm font-semibold tracking-tight text-zinc-100 hover:text-sky-400 transition-colors"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-sky-500/30 bg-sky-500/10 text-sky-400">
            <Terminal className="h-4 w-4" />
          </span>
          <span>{portfolioData.name}</span>
        </a>

        <nav className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-zinc-400 hover:text-zinc-100 transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href={portfolioData.socials.github}
            target="_blank"
            rel="noreferrer"
            className="rounded-lg border border-zinc-700 bg-zinc-900 px-3.5 py-1.5 text-sm font-medium text-zinc-200 hover:border-sky-500/50 hover:text-sky-400 transition-colors"
          >
            GitHub
          </a>
          {portfolioData.resumeUrl && (
            <a
              href={portfolioData.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-sky-500 px-3.5 py-1.5 text-sm font-semibold text-zinc-950 hover:bg-sky-400 transition-colors"
            >
              <FileDown className="h-3.5 w-3.5" />
              <span>Resume</span>
            </a>
          )}
        </nav>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="md:hidden rounded-lg border border-zinc-800 p-2 text-zinc-400 hover:text-zinc-100"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-zinc-800 bg-zinc-950 px-6 py-4 space-y-3">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block text-sm text-zinc-300 hover:text-sky-400 py-1"
            >
              {link.label}
            </a>
          ))}
          <a
            href={portfolioData.socials.github}
            target="_blank"
            rel="noreferrer"
            className="block text-sm font-medium text-sky-400 py-1"
          >
            GitHub Profile →
          </a>
          {portfolioData.resumeUrl && (
            <a
              href={portfolioData.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-sky-400 py-1"
            >
              <FileDown className="h-4 w-4" />
              <span>Download Resume</span>
            </a>
          )}
        </div>
      )}
    </header>
  );
}
