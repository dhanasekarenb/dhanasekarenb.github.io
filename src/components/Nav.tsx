import { profile } from "@/content";

const links = [
    { href: "#skills", label: "Skills" },
    { href: "#experience", label: "Experience" },
    { href: "#projects", label: "Projects" },
    { href: "#contact", label: "Contact" },
];

export default function Nav() {
    return (
        <nav className="sticky top-0 z-20 border-b border-line bg-paper/90 backdrop-blur-sm">
            <div className="mx-auto flex h-14 max-w-[1120px] items-center justify-between px-6 md:px-8">
                <a href="#top" className="text-[15px] font-medium tracking-[-0.01em]">
                    Dhanasekaren B.
                </a>
                <div className="flex items-center gap-1">
                    <ul className="hidden items-center gap-1 md:flex">
                        {links.map((l) => (
                            <li key={l.href}>
                                <a
                                    href={l.href}
                                    className="rounded-md px-3 py-2 text-sm text-ink-2 transition-colors duration-150 hover:bg-surface hover:text-ink"
                                >
                                    {l.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                    <details className="group relative md:hidden">
                        <summary className="flex h-9 cursor-pointer list-none items-center rounded-md px-3 text-sm text-ink-2 hover:bg-surface [&::-webkit-details-marker]:hidden">
                            Menu
                        </summary>
                        <ul className="absolute right-0 top-11 w-44 rounded-xl border border-line bg-paper p-1 shadow-[0_8px_24px_rgba(0,0,0,0.06)]">
                            {links.map((l) => (
                                <li key={l.href}>
                                    <a href={l.href} className="block rounded-lg px-3 py-2 text-sm text-ink-2 hover:bg-surface hover:text-ink">
                                        {l.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </details>
                    <a
                        href={`mailto:${profile.email}`}
                        className="ml-2 inline-flex h-9 items-center rounded-lg bg-ink px-4 text-sm font-medium text-paper transition-[background-color,transform] duration-150 hover:bg-[#252c3a] active:scale-[0.98]"
                    >
                        Email
                    </a>
                </div>
            </div>
        </nav>
    );
}
