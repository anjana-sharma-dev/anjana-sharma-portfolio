import { Mail, Phone, Github, Linkedin, ArrowUpRight } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export default function Contact() {
  return (
    <footer id="contact" className="py-20">
      <div className="mx-auto max-w-5xl px-6">
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-8 sm:p-10">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-100 mb-3">
            Let&apos;s Connect
          </h2>
          <p className="text-zinc-400 max-w-xl mb-8">
            Looking for a Python / FastAPI or Backend Developer? Feel free to reach out via email, phone, or LinkedIn.
          </p>

          <div className="grid gap-4 sm:grid-cols-2">
            <a
              href={portfolioData.socials.email}
              className="flex items-center justify-between rounded-xl border border-zinc-800 bg-zinc-950 p-4 hover:border-sky-500/50 transition-colors group"
            >
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-sky-400" />
                <div>
                  <p className="text-xs text-zinc-500">Email</p>
                  <p className="text-sm font-medium text-zinc-200">{portfolioData.email}</p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-zinc-500 group-hover:text-sky-400" />
            </a>

            <a
              href={`tel:${portfolioData.phone}`}
              className="flex items-center justify-between rounded-xl border border-zinc-800 bg-zinc-950 p-4 hover:border-sky-500/50 transition-colors group"
            >
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-sky-400" />
                <div>
                  <p className="text-xs text-zinc-500">Phone</p>
                  <p className="text-sm font-medium text-zinc-200">{portfolioData.phone}</p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-zinc-500 group-hover:text-sky-400" />
            </a>

            <a
              href={portfolioData.socials.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between rounded-xl border border-zinc-800 bg-zinc-950 p-4 hover:border-sky-500/50 transition-colors group"
            >
              <div className="flex items-center gap-3">
                <Github className="h-5 w-5 text-sky-400" />
                <div>
                  <p className="text-xs text-zinc-500">GitHub</p>
                  <p className="text-sm font-medium text-zinc-200">anjana-sharma-dev</p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-zinc-500 group-hover:text-sky-400" />
            </a>

            <a
              href={portfolioData.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between rounded-xl border border-zinc-800 bg-zinc-950 p-4 hover:border-sky-500/50 transition-colors group"
            >
              <div className="flex items-center gap-3">
                <Linkedin className="h-5 w-5 text-sky-400" />
                <div>
                  <p className="text-xs text-zinc-500">LinkedIn</p>
                  <p className="text-sm font-medium text-zinc-200">in/anjana-sharma-</p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-zinc-500 group-hover:text-sky-400" />
            </a>
          </div>
        </div>

        <p className="mt-8 text-center text-xs text-zinc-500">
          © {new Date().getFullYear()} {portfolioData.name}. Built with Next.js &amp; Tailwind CSS.
        </p>
      </div>
    </footer>
  );
}
