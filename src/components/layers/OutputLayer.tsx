"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail } from "lucide-react";
import Section from "@/components/Section";
import { profile } from "@/content";

const links = [
    { label: "LinkedIn", detail: "linkedin.com/in/dhanasekarenb", href: profile.linkedin, Icon: Linkedin },
    { label: "GitHub", detail: "github.com/dhanasekarenb", href: profile.github, Icon: Github },
];

// Layer 04 · Output: how to reach me.
export default function OutputLayer() {
    const [copied, setCopied] = useState(false);

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(profile.email);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            window.location.href = `mailto:${profile.email}`;
        }
    };

    const row = "flex h-16 items-center gap-4 px-5 md:px-6";

    return (
        <Section id="contact" layer="04" layerName="Output" title="Contact" intro="Email is the fastest way to reach me.">
            <div className="max-w-[44rem] divide-y divide-line overflow-hidden rounded-2xl border border-line md:ml-[272px]">
                <div className={row}>
                    <Mail size={18} strokeWidth={1.5} className="shrink-0 text-muted" />
                    <a href={`mailto:${profile.email}`} className="min-w-0 flex-1 truncate text-[15px] text-ink hover:text-accent-ink">
                        {profile.email}
                    </a>
                    <button
                        onClick={copy}
                        className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-line-strong px-3 text-sm text-ink-2 transition-colors duration-150 hover:bg-surface hover:text-ink"
                        aria-live="polite"
                    >
                        {copied ? <Check size={14} strokeWidth={1.5} /> : <Copy size={14} strokeWidth={1.5} />}
                        {copied ? "Copied" : "Copy"}
                    </button>
                </div>
                {links.map(({ label, detail, href, Icon }) => (
                    <a key={label} href={href} target="_blank" rel="noopener noreferrer" className={`${row} group transition-colors duration-150 hover:bg-surface`}>
                        <Icon size={18} strokeWidth={1.5} className="shrink-0 text-muted" />
                        <span className="w-24 shrink-0 text-[15px] text-ink">{label}</span>
                        <span className="min-w-0 flex-1 truncate text-sm text-muted">{detail}</span>
                        <ArrowUpRight size={16} strokeWidth={1.5} className="shrink-0 text-muted group-hover:text-accent-ink" />
                    </a>
                ))}
            </div>

            <footer className="mt-20 flex flex-col justify-between gap-2 border-t border-line pt-6 text-sm text-muted sm:flex-row">
                <span>© 2026 {profile.name}</span>
                <span>{profile.location}</span>
            </footer>
        </Section>
    );
}
