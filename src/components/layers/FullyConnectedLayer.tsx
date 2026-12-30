import { ArrowUpRight } from "lucide-react";
import Section from "@/components/Section";
import { moreWork, projects, type Project } from "@/content";

function ProjectCard({ p, wide }: { p: Project; wide?: boolean }) {
    return (
        <a
            href={p.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`group flex h-full flex-col rounded-2xl border border-line bg-paper p-6 transition-colors duration-150 hover:border-line-strong hover:bg-surface/50 ${
                wide ? "md:p-8" : ""
            }`}
        >
            <div className="flex items-start justify-between gap-4">
                <div>
                    <h3 className={`font-medium tracking-[-0.01em] ${wide ? "text-2xl" : "text-xl"}`}>{p.title}</h3>
                    <p className="mt-1.5 font-mono text-xs text-muted">{p.stack}</p>
                </div>
                <ArrowUpRight size={18} strokeWidth={1.5} className="mt-1 shrink-0 text-muted transition-colors duration-150 group-hover:text-accent-ink" />
            </div>
            <p className="mt-4 text-[15px] leading-6 text-ink-2">{p.description}</p>
            {p.metric && (
                <div className="mt-auto pt-6">
                    <div className="flex items-baseline gap-3 border-t border-line pt-4">
                        <span className="tabular text-[28px] font-medium leading-none tracking-[-0.02em] text-ink">{p.metric.value}</span>
                        <span className="text-sm text-muted">{p.metric.label}</span>
                    </div>
                </div>
            )}
        </a>
    );
}

// Layer 03 · Dense: the projects, every card wired to its repo.
export default function FullyConnectedLayer() {
    const [first, second, ...rest] = projects;

    return (
        <Section id="projects" layer="03" layerName="Dense" title="Projects" intro="Each one links to its code or live site. Figures come from runs I can reproduce, with the steps in each README.">
            <div className="grid gap-4 md:grid-cols-2">
                <ProjectCard p={first} wide />
                <ProjectCard p={second} wide />
            </div>
            <div className="mt-4 grid gap-4 md:grid-cols-3">
                {rest.map((p) => (
                    <ProjectCard key={p.title} p={p} />
                ))}
            </div>

            <div className="mt-14">
                <p className="mb-3 font-mono text-xs text-muted">More on GitHub</p>
                <ul className="divide-y divide-line border-y border-line">
                    {moreWork.map((w) => (
                        <li key={w.title} className="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:gap-6">
                            <span className="text-[15px] font-medium sm:w-40 sm:shrink-0">{w.title}</span>
                            <span className="flex-1 text-[15px] text-ink-2">{w.text}</span>
                            <span className="flex gap-4 text-sm">
                                {w.live && (
                                    <a href={w.live} target="_blank" rel="noopener noreferrer" className="text-accent-ink hover:underline">
                                        Live
                                    </a>
                                )}
                                <a href={w.href} target="_blank" rel="noopener noreferrer" className="text-ink-2 hover:text-ink hover:underline">
                                    Code
                                </a>
                            </span>
                        </li>
                    ))}
                </ul>
            </div>
        </Section>
    );
}
