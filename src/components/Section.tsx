import Kernel from "@/components/Kernel";

type Props = {
    id: string;
    layer: string;
    layerName: string;
    title: string;
    intro?: string;
    children: React.ReactNode;
};

export default function Section({ id, layer, layerName, title, intro, children }: Props) {
    return (
        <section id={id} className="border-t border-line">
            <div className="mx-auto max-w-[1120px] px-6 py-20 md:px-8 md:py-24">
                <header className="mb-10 grid gap-3 md:mb-12 md:grid-cols-[240px_1fr] md:gap-8">
                    <p className="flex items-center gap-2 self-start pt-3 font-mono text-xs text-muted">
                        <Kernel className="text-ink" />
                        Layer {layer} · {layerName}
                    </p>
                    <div>
                        <h2 className="text-[32px] font-medium leading-tight tracking-[-0.02em] md:text-4xl">{title}</h2>
                        {intro && <p className="mt-3 max-w-[36rem] text-[15px] leading-relaxed text-ink-2">{intro}</p>}
                    </div>
                </header>
                {children}
            </div>
        </section>
    );
}
