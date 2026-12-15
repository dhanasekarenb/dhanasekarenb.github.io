// Fig. 1: this page drawn as the CNN it is laid out like.
// The input is the profile photo; the conv and pool feature maps are that same photo
// run through a real 3×3 edge-detection kernel (feConvolveMatrix).

const PHOTO = "/profile.jpg";
// Crop of the 768×1024 photo around head and shoulders (4:5).
const CROP = "184 110 400 500";

function Photo({ x, y, w, h, filtered }: { x: number; y: number; w: number; h: number; filtered?: boolean }) {
    return (
        <g filter={filtered ? "url(#edges)" : undefined}>
            <svg x={x} y={y} width={w} height={h} viewBox={CROP} preserveAspectRatio="xMidYMid slice">
                <image href={PHOTO} width="768" height="1024" />
            </svg>
        </g>
    );
}

function Stack({ x, y, w, h, count, step }: { x: number; y: number; w: number; h: number; count: number; step: number }) {
    // Back maps first, so the front map (drawn by the caller) sits on top.
    return (
        <g>
            {Array.from({ length: count }, (_, i) => count - i).map((n) => (
                <rect
                    key={n}
                    x={x + n * step}
                    y={y - n * step}
                    width={w}
                    height={h}
                    fill="#ffffff"
                    stroke="rgb(17 24 39 / 0.22)"
                    strokeWidth="1"
                />
            ))}
        </g>
    );
}

const stages = [
    { at: 13.2, layer: "Input", section: "About", href: "#top" },
    { at: 42.4, layer: "Conv", section: "Skills", href: "#skills" },
    { at: 59.9, layer: "Pool", section: "Experience", href: "#experience" },
    { at: 74.7, layer: "Dense", section: "Projects", href: "#projects" },
    { at: 93.75, layer: "Output", section: "Contact", href: "#contact" },
];

export default function NetworkFigure() {
    const dense = Array.from({ length: 8 }, (_, i) => 84 + i * 20);
    const out = [118, 142, 166, 190];
    const ink = "rgb(17 24 39 / 0.85)";
    const accent = "var(--color-accent)";

    return (
        <figure className="rounded-2xl border border-line bg-surface p-5 md:p-6">
            <figcaption className="mb-4 flex items-baseline justify-between gap-4 font-mono text-xs text-muted">
                <span>Fig. 1 · this page, laid out as a CNN</span>
                <span className="hidden sm:inline">3×3 edge kernel</span>
            </figcaption>

            <svg viewBox="0 52 576 180" className="block h-auto w-full" role="img" aria-label="A convolutional neural network drawn as a paper figure. The input is a photo of Dhanasekaren; the feature maps are the photo after an edge-detection convolution.">
                <defs>
                    <filter id="edges" colorInterpolationFilters="sRGB" x="0" y="0" width="100%" height="100%">
                        <feColorMatrix type="saturate" values="0" />
                        <feConvolveMatrix order="3" kernelMatrix="-1 -1 -1 -1 8 -1 -1 -1 -1" preserveAlpha="true" />
                        <feComponentTransfer>
                            <feFuncR type="linear" slope="-3.2" intercept="1" />
                            <feFuncG type="linear" slope="-3.2" intercept="1" />
                            <feFuncB type="linear" slope="-3.2" intercept="1" />
                        </feComponentTransfer>
                    </filter>
                </defs>

                {/* Input image */}
                <Photo x={16} y={64} w={120} h={150} />
                <rect x={16} y={64} width={120} height={150} fill="none" stroke={ink} strokeWidth="1" />

                {/* Conv feature maps */}
                <Stack x={184} y={88} w={96} h={120} count={3} step={8} />
                <rect x={184} y={88} width={96} height={120} fill="#ffffff" />
                <Photo x={184} y={88} w={96} h={120} filtered />
                <rect x={184} y={88} width={96} height={120} fill="none" stroke={ink} strokeWidth="1" />

                {/* Kernel window on the input, projected to one output pixel */}
                <g stroke={accent} strokeWidth="1" fill="none">
                    <rect x={68} y={100} width={20} height={20} strokeWidth="1.5" />
                    <g opacity="0.55">
                        <line x1={68} y1={100} x2={230} y2={121} />
                        <line x1={88} y1={100} x2={238} y2={121} />
                        <line x1={68} y1={120} x2={230} y2={129} />
                        <line x1={88} y1={120} x2={238} y2={129} />
                    </g>
                </g>
                <rect x={230} y={121} width={8} height={8} fill={accent} />

                {/* Pool feature maps */}
                <Stack x={300} y={112} w={60} h={75} count={5} step={6} />
                <rect x={300} y={112} width={60} height={75} fill="#ffffff" />
                <Photo x={300} y={112} w={60} h={75} filtered />
                <rect x={300} y={112} width={60} height={75} fill="none" stroke={ink} strokeWidth="1" />

                {/* 2×2 max-pool window, conv → pool */}
                <g stroke="rgb(17 24 39 / 0.45)" strokeWidth="1" fill="none">
                    <rect x={236} y={150} width={14} height={14} />
                    <line x1={250} y1={150} x2={338} y2={152} />
                    <line x1={250} y1={164} x2={338} y2={157} />
                </g>
                <rect x={334} y={152} width={5} height={5} fill={ink} />

                {/* Flatten into the dense layer */}
                <g stroke="rgb(17 24 39 / 0.3)" strokeWidth="1" strokeDasharray="2 3">
                    <line x1={390} y1={82} x2={425} y2={dense[0]} />
                    <line x1={360} y1={187} x2={425} y2={dense[dense.length - 1]} />
                </g>

                {/* Dense → output connections */}
                <g stroke="rgb(17 24 39 / 0.12)" strokeWidth="0.75">
                    {dense.map((y1) => out.map((y2) => <line key={`${y1}-${y2}`} x1={430} y1={y1} x2={540} y2={y2} />))}
                </g>
                {dense.map((y) => (
                    <circle key={y} cx={430} cy={y} r={4.5} fill="#ffffff" stroke={ink} strokeWidth="1" />
                ))}
                {out.map((y, i) => (
                    <circle key={y} cx={540} cy={y} r={5.5} fill={i === 2 ? accent : "#ffffff"} stroke={i === 2 ? accent : ink} strokeWidth="1" />
                ))}
            </svg>

            {/* Stage captions double as a map of the page */}
            <ol className="relative mt-3 hidden h-10 sm:block">
                {stages.map((s) => (
                    <li key={s.layer} className="absolute top-0 -translate-x-1/2 text-center" style={{ left: `${s.at}%` }}>
                        <span className="block font-mono text-[11px] leading-4 text-muted">{s.layer}</span>
                        <a href={s.href} className="text-[13px] leading-5 text-ink-2 transition-colors duration-150 hover:text-accent-ink">
                            {s.section}
                        </a>
                    </li>
                ))}
            </ol>
            <ol className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 sm:hidden">
                {stages.map((s) => (
                    <li key={s.layer} className="flex items-baseline gap-2">
                        <span className="w-12 font-mono text-[11px] text-muted">{s.layer}</span>
                        <a href={s.href} className="text-[13px] text-ink-2">
                            {s.section}
                        </a>
                    </li>
                ))}
            </ol>
        </figure>
    );
}
