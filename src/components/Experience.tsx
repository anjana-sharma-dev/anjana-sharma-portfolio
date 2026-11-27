import { Briefcase, GraduationCap, ChevronRight } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export default function Experience() {
  return (
    <section id="experience" className="border-b border-zinc-800/80 py-20">
      <div className="mx-auto max-w-5xl px-6">
        <div className="flex items-center gap-2.5 mb-3">
          <Briefcase className="h-5 w-5 text-sky-400" />
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-100">
            Professional Experience
          </h2>
        </div>
        <p className="text-zinc-400 mb-10 max-w-2xl">
          3.5+ years building production APIs, optimizing database performance, and automating CI/CD deployments.
        </p>

        <div className="relative space-y-8 border-l border-zinc-800 pl-6 ml-2">
          {portfolioData.experience.map((job) => (
            <div key={`${job.company}-${job.period}`} className="relative">
              <span
                className={`absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-zinc-950 ${
                  job.current ? "bg-emerald-400" : "bg-sky-400"
                }`}
              />

              <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                  <h3 className="text-lg font-semibold text-zinc-100">
                    {job.company}
                  </h3>
                  <span className="font-mono text-xs text-zinc-400">
                    {job.period}
                  </span>
                </div>
                <p className="text-sm font-medium text-sky-400 mb-4">
                  {job.role} · {job.location}
                </p>

                <ul className="space-y-2">
                  {job.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-zinc-400 leading-relaxed"
                    >
                      <ChevronRight className="h-4 w-4 text-sky-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16">
          <div className="flex items-center gap-2.5 mb-6">
            <GraduationCap className="h-5 w-5 text-sky-400" />
            <h3 className="text-xl font-bold tracking-tight text-zinc-100">
              Education
            </h3>
          </div>
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h4 className="text-base font-semibold text-zinc-100">
                {portfolioData.education.institution}
              </h4>
              <p className="text-sm text-sky-400 mt-0.5">
                {portfolioData.education.degree}
              </p>
            </div>
            <div className="text-right font-mono text-xs text-zinc-400">
              <p>{portfolioData.education.period}</p>
              <p className="mt-0.5">{portfolioData.education.location}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
