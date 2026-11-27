import { Github, Linkedin, Mail, MapPin, ArrowUpRight, Sparkles, FileDown } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-zinc-800/80">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-sky-500/10 via-zinc-950/0 to-transparent" />

      <div className="relative mx-auto max-w-5xl px-6 py-20 sm:py-28">
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-medium text-emerald-300 mb-6">
          <Sparkles className="h-3.5 w-3.5" />
          <span>{portfolioData.availability}</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-zinc-50 mb-4">
          Hi, I&apos;m{" "}
          <span className="bg-gradient-to-r from-sky-400 to-cyan-300 bg-clip-text text-transparent">
            {portfolioData.name}
          </span>
        </h1>

        <p className="font-mono text-sm sm:text-base text-sky-400 mb-6">
          {portfolioData.headline} · {portfolioData.experienceYears}
        </p>

        <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-zinc-400 mb-8">
          {portfolioData.summary}
        </p>

        <div className="flex flex-wrap items-center gap-4 mb-10">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-lg bg-sky-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 hover:bg-sky-400 transition-colors"
          >
            <span>View Projects</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-zinc-100 hover:border-zinc-500 transition-colors"
          >
            <span>Contact Me</span>
          </a>
          {portfolioData.resumeUrl && (
            <a
              href={portfolioData.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-sky-500/40 bg-sky-500/10 px-5 py-2.5 text-sm font-semibold text-sky-300 hover:bg-sky-500/20 transition-colors"
            >
              <FileDown className="h-4 w-4" />
              <span>Resume</span>
            </a>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10 max-w-2xl">
          {portfolioData.highlights.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-zinc-800/90 bg-zinc-900/50 px-4 py-3"
            >
              <p className="text-xl font-bold text-zinc-100">{stat.value}</p>
              <p className="text-xs text-zinc-400 mt-0.5">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-5 text-sm text-zinc-400">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-4 w-4 text-zinc-500" />
            {portfolioData.location}
          </span>
          <a
            href={portfolioData.socials.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-zinc-100 transition-colors"
          >
            <Github className="h-4 w-4" />
            <span>github.com/anjana-sharma-dev</span>
          </a>
          <a
            href={portfolioData.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-zinc-100 transition-colors"
          >
            <Linkedin className="h-4 w-4" />
            <span>LinkedIn</span>
          </a>
          <a
            href={portfolioData.socials.email}
            className="inline-flex items-center gap-1.5 hover:text-zinc-100 transition-colors"
          >
            <Mail className="h-4 w-4" />
            <span>{portfolioData.email}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
