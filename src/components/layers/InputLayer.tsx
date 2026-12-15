import { ArrowUpRight } from "lucide-react";
import Kernel from "@/components/Kernel";
import NetworkFigure from "@/components/NetworkFigure";
import { profile, results } from "@/content";

// Layer 00 · Input: who I am, and the numbers my repos back up.
export default function InputLayer() {
    return (
        <section id="top" className="relative">
            <div className="mx-auto flex min-h-[calc(100svh-56px)] max-w-[1120px] flex-col justify-center px-6 py-16 md:px-8 md:py-20">
                <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)] lg:gap-14">
                    <div className="rise">
                        <p className="flex items-center gap-2 font-mono text-xs text-muted">
                            <Kernel className="text-ink" />
                            Layer 00 · Input
                        </p>
                        <h1 className="mt-6 text-[40px] font-medium leading-[1.04] tracking-[-0.03em] md:text-[56px]">
                            Dhanasekaren
                            <br />
                            Balasubramanian
                        </h1>
                        <p className="mt-4 text-[15px] text-ink">
                            {profile.role} <span className="text-muted">· {profile.location}</span>
                        </p>
                        <p className="mt-6 max-w-[34rem] text-lg leading-[1.6] text-ink-2">{profile.intro}</p>
                        <div className="mt-8 flex flex-wrap items-center gap-3">
                            <a
                                href={`mailto:${profile.email}`}
                                className="inline-flex h-11 items-center rounded-[10px] bg-ink px-5 text-[15px] font-medium text-paper transition-[background-color,transform] duration-150 hover:bg-[#252c3a] active:scale-[0.98]"
                            >
                                Email me
                            </a>
                            <a
                                href={profile.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex h-11 items-center gap-1.5 rounded-[10px] border border-line-strong bg-paper px-5 text-[15px] font-medium text-ink transition-colors duration-150 hover:bg-surface"
                            >
                                GitHub
                                <ArrowUpRight size={16} strokeWidth={1.5} className="text-muted" />
                            </a>
                        </div>
                    </div>

                    <div className="rise rise-2">
                        <NetworkFigure />
                    </div>
                </div>

                <div className="rise rise-3 mt-14 md:mt-16">
                    <p className="mb-4 font-mono text-xs text-muted">Results from my repos</p>
                    <ul className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
                        {results.map((r) => (
                            <li key={r.value} className="bg-paper">
                                <a
                                    href={r.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group flex h-full flex-col gap-2 p-5 transition-colors duration-150 hover:bg-surface md:p-6"
                                >
                                    <span className="tabular text-[32px] font-medium leading-none tracking-[-0.02em]">{r.value}</span>
                                    <span className="text-sm leading-5 text-ink-2">{r.label}</span>
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}
