import Section from "@/components/Section";
import { education, experience } from "@/content";

// Layer 02 · Pooling: the jobs, kept to what mattered in each.
export default function PoolingLayer() {
    return (
        <Section id="experience" layer="02" layerName="Pooling" title="Experience">
            <ol className="divide-y divide-line border-y border-line">
                {experience.map((job) => (
                    <li key={job.company} className="grid gap-3 py-8 md:grid-cols-[240px_1fr] md:gap-8">
                        <p className="tabular font-mono text-xs leading-6 text-muted">{job.period}</p>
                        <div>
                            <h3 className="text-xl font-medium tracking-[-0.01em]">{job.title}</h3>
                            <p className="mt-1 text-[15px] text-ink-2">{job.company}</p>
                            <ul className="mt-4 max-w-[44rem] space-y-2.5">
                                {job.points.map((p) => (
                                    <li key={p} className="relative pl-5 text-[15px] leading-6 text-ink-2">
                                        <span className="absolute left-0 top-[10px] h-[5px] w-[5px] bg-line-strong" aria-hidden="true" />
                                        {p}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </li>
                ))}
                <li className="grid gap-3 py-8 md:grid-cols-[240px_1fr] md:gap-8">
                    <p className="tabular font-mono text-xs leading-6 text-muted">{education.period}</p>
                    <div>
                        <h3 className="text-xl font-medium tracking-[-0.01em]">{education.degree}</h3>
                        <p className="mt-1 text-[15px] text-ink-2">
                            {education.school} <span className="text-muted">· {education.detail}</span>
                        </p>
                    </div>
                </li>
            </ol>
        </Section>
    );
}
