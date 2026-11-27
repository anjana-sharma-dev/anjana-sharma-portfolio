import { Github, ChevronRight, Code2 } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export default function Projects() {
  return (
    <section id="projects" className="border-b border-zinc-800/80 py-20">
      <div className="mx-auto max-w-5xl px-6">
        <div className="flex items-center gap-2.5 mb-3">
          <Code2 className="h-5 w-5 text-sky-400" />
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-100">
            Featured Projects
          </h2>
        </div>
        <p className="text-zinc-400 mb-10 max-w-2xl">
          Selected backend and full-stack applications covering distributed task queues, payments, CRM workflows, and email.
        </p>

        <div className="grid gap-6 md:grid-cols-2">
          {portfolioData.projects.map((project) => (
            <article
              key={project.title}
              className={`flex flex-col justify-between rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 hover:border-sky-500/40 transition-colors ${
                project.title === "Team Task Tracker" ? "md:col-span-2" : ""
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-4 mb-2">
                  <div>
                    <h3 className="text-xl font-semibold text-zinc-100">
                      {project.title}
                    </h3>
                    <p className="text-xs font-mono text-sky-400 mt-0.5">
                      {project.subtitle}
                    </p>
                  </div>
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`View ${project.title} on GitHub`}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-1.5 text-xs font-medium text-zinc-300 hover:border-sky-500/50 hover:text-sky-400 transition-colors shrink-0"
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>Source</span>
                    </a>
                  )}
                </div>

                <p className="text-sm text-zinc-300 leading-relaxed mt-3 mb-4">
                  {project.description}
                </p>

                <ul className="space-y-2 mb-5">
                  {project.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 text-xs sm:text-sm text-zinc-400 leading-relaxed"
                    >
                      <ChevronRight className="h-4 w-4 text-sky-400 shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-2 pt-4 border-t border-zinc-800/80">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-sky-500/10 border border-sky-500/20 px-2.5 py-0.5 font-mono text-xs text-sky-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
