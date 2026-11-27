import { Layers } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export default function Skills() {
  return (
    <section id="skills" className="border-b border-zinc-800/80 py-20">
      <div className="mx-auto max-w-5xl px-6">
        <div className="flex items-center gap-2.5 mb-3">
          <Layers className="h-5 w-5 text-sky-400" />
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-100">
            Technical Skills
          </h2>
        </div>
        <p className="text-zinc-400 mb-10 max-w-2xl">
          Core technologies and tools I use to design APIs, optimize databases, and ship reliable backend systems.
        </p>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {portfolioData.skills.map((category) => (
            <div
              key={category.title}
              className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-5 hover:border-zinc-700 transition-colors"
            >
              <h3 className="text-sm font-semibold uppercase tracking-wider text-sky-400 mb-3">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-zinc-800 bg-zinc-950 px-2.5 py-1 text-xs font-medium text-zinc-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
