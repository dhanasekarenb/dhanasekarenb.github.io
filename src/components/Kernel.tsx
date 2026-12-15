// The site's signature: a 3×3 kernel mark, with the centre cell in the accent.
export default function Kernel({ className = "" }: { className?: string }) {
    const cells = [0, 1, 2, 3, 4, 5, 6, 7, 8];
    return (
        <svg viewBox="0 0 11 11" className={`h-[11px] w-[11px] shrink-0 ${className}`} aria-hidden="true">
            {cells.map((i) => (
                <rect
                    key={i}
                    x={(i % 3) * 4}
                    y={Math.floor(i / 3) * 4}
                    width="3"
                    height="3"
                    fill={i === 4 ? "var(--color-accent)" : "currentColor"}
                    opacity={i === 4 ? 1 : i % 2 === 0 ? 0.9 : 0.35}
                />
            ))}
        </svg>
    );
}
