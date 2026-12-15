"use client";

import { motion } from "framer-motion";
import LayerHeader from "@/components/LayerHeader";
import GlassCard from "@/components/GlassCard";

interface Experience {
    title: string;
    company: string;
    period: string;
    description: string;
    highlights: string[];
    poolValue: number;
}

const experiences: Experience[] = [
    {
        title: "AI/ML Engineer",
        company: "Forsche Technology Solutions",
        period: "Dec 2025 – Present",
        description: "Computer vision and LLM features used in the company's software: YOLO models for oil palm fruit detection and ripeness grading served through FastAPI, a chatbot that answers business questions from MongoDB, document Q&A with RAG, and a learning management system with an AI assistant.",
        highlights: ["YOLO detection and ripeness grading", "LLM chatbot over MongoDB", "RAG with OCR", "LMS with an AI assistant"],
        poolValue: 0.99,
    },
    {
        title: "Deep Learning Intern",
        company: "Tech Jose",
        period: "Mar 2025 – May 2025",
        description: "Explored NeRF-based 3D reconstruction as a way to make 3D assets for websites without a 3D artist.",
        highlights: ["COLMAP camera poses", "NeRF training with Instant-NGP", "3D assets for the web"],
        poolValue: 0.98,
    },
    {
        title: "Machine Learning Intern",
        company: "Polenza",
        period: "Jul 2024 – Aug 2024",
        description: "Implemented core machine learning algorithms from scratch in Python.",
        highlights: ["Classical ML from scratch", "Python"],
        poolValue: 0.94,
    },
];

export default function PoolingLayer() {
    return (
        <section id="pooling-layer" className="neural-layer relative overflow-hidden">
            <div className="absolute bottom-1/3 left-0 w-[500px] h-[500px] rounded-full" style={{ background: "radial-gradient(circle, rgba(255,0,229,0.06) 0%, transparent 70%)" }} />

            <LayerHeader layerNumber="02" title="Pooling Layer" subtitle="Max-Pooling // Extracting Career Highlights" accentColor="var(--accent-magenta)" />

            <div className="h-6 md:h-10" />

            <div className="relative z-10 w-full max-w-5xl">
                <motion.h3 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-sm tracking-[0.2em] uppercase mb-8 text-center" style={{ color: "var(--text-muted)", fontFamily: "var(--font-jetbrains)" }}>
                    ── MaxPool2D(kernel_size=2, stride=2) ──
                </motion.h3>

                <div className="flex flex-col gap-8">
                    {experiences.map((exp, idx) => (
                        <GlassCard key={exp.company} delay={idx * 0.2} glowColor="magenta" className="relative overflow-hidden">
                            <div style={{ padding: "clamp(28px, 4vw, 40px)" }}>
                                <motion.div initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: idx * 0.2 + 0.3, type: "spring" }} className="absolute top-8 right-6 md:top-10 md:right-8 w-14 h-14 rounded-full flex items-center justify-center" style={{ background: "rgba(255, 0, 229, 0.1)", border: "1px solid rgba(255, 0, 229, 0.3)" }}>
                                    <span className="text-sm font-bold" style={{ color: "var(--accent-magenta)", fontFamily: "var(--font-jetbrains)" }}>{exp.poolValue.toFixed(2)}</span>
                                </motion.div>

                                <div className="inline-block px-4 py-2 rounded-full text-xs" style={{ background: "rgba(255, 0, 229, 0.1)", border: "1px solid rgba(255, 0, 229, 0.2)", color: "var(--accent-magenta)", fontFamily: "var(--font-jetbrains)" }}>
                                    @ {exp.company}
                                </div>

                                <div className="h-5" />
                                <h3 className="text-2xl md:text-3xl font-bold" style={{ fontFamily: "var(--font-outfit)" }}>{exp.title}</h3>
                                <div className="h-1.5" />
                                <p className="text-xs" style={{ color: "var(--text-muted)", fontFamily: "var(--font-jetbrains)" }}>{exp.period}</p>
                                <div className="h-5" />
                                <p className="text-sm md:text-base leading-relaxed max-w-2xl pl-4 md:pl-5" style={{ color: "var(--text-secondary)", borderLeft: "2px solid rgba(255, 0, 229, 0.15)" }}>{exp.description}</p>
                                <div className="h-8" />

                                <div className="grid grid-cols-2 gap-3 max-w-xl">
                                    {exp.highlights.map((h, i) => {
                                        const isMax = i === 0;
                                        return (
                                            <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.2 + i * 0.1 }} className="p-4 rounded-lg text-xs text-center" style={{ background: isMax ? "rgba(255, 0, 229, 0.12)" : "rgba(255, 255, 255, 0.02)", border: `1px solid ${isMax ? "rgba(255, 0, 229, 0.3)" : "rgba(255, 255, 255, 0.05)"}`, color: isMax ? "var(--accent-magenta)" : "var(--text-secondary)", fontFamily: "var(--font-jetbrains)" }}>
                                                {isMax && <span className="block text-[10px] mb-1.5 opacity-60">MAX ↑</span>}
                                                {h}
                                            </motion.div>
                                        );
                                    })}
                                </div>
                            </div>
                        </GlassCard>
                    ))}
                </div>
            </div>
        </section>
    );
}
