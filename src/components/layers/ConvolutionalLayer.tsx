"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import Section from "@/components/Section";
import { skills } from "@/content";

// Layer 01 · Convolution: each skill group is a kernel; pick one to see where it was applied.
export default function ConvolutionalLayer() {
    const [active, setActive] = useState(0);
    const group = skills[active];

    return (
        <Section
            id="skills"
            layer="01"
            layerName="Convolution"
            title="Skills"
            intro="What I use, and where I have used it. I learn a method by implementing it, from backpropagation in NumPy to a small GPT."
        >
            <div className="grid gap-6 md:grid-cols-[240px_1fr] md:gap-8">
                <div role="tablist" aria-label="Skill groups" className="flex flex-wrap gap-1 md:flex-col md:flex-nowrap">
                    {skills.map((s, i) => {
                        const on = i === active;
                        return (
                            <button
                                key={s.name}
                                role="tab"
                                aria-selected={on}
                                aria-controls="skill-panel"
                                onClick={() => setActive(i)}
                                className={`flex h-10 shrink-0 items-center justify-between gap-4 rounded-lg px-3 text-left text-[15px] transition-colors duration-150 ${
                                    on ? "bg-surface text-ink shadow-[inset_0_0_0_1px_var(--color-line)]" : "text-ink-2 hover:bg-surface/60 hover:text-ink"
                                }`}
                            >
                                <span>{s.name}</span>
                                <span className={`tabular hidden font-mono text-xs md:inline ${on ? "text-accent-ink" : "text-muted"}`}>0{i + 1}</span>
                            </button>
                        );
                    })}
                </div>

                <div id="skill-panel" role="tabpanel" className="rounded-2xl border border-line p-6 md:p-8">
                    <p className="font-mono text-xs text-muted">Tools</p>
                    <ul className="mt-3 flex flex-wrap gap-2">
                        {group.tools.map((t) => (
                            <li key={t} className="rounded-md border border-line bg-surface px-2.5 py-1 text-sm text-ink">
                                {t}
                            </li>
                        ))}
                    </ul>

                    <p className="mt-8 font-mono text-xs text-muted">Used in</p>
                    <ul className="mt-2 divide-y divide-line">
                        {group.usedIn.map((u) => (
                            <li key={u.text} className="py-3 text-[15px] leading-6">
                                {u.href ? (
                                    <a
                                        href={u.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group inline-flex items-start gap-1.5 text-ink transition-colors duration-150 hover:text-accent-ink"
                                    >
                                        {u.text}
                                        <ArrowUpRight size={16} strokeWidth={1.5} className="mt-1 shrink-0 text-muted group-hover:text-accent-ink" />
                                    </a>
                                ) : (
                                    <span className="text-ink">{u.text}</span>
                                )}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </Section>
    );
}
