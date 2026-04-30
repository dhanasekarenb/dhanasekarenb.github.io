"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import LayerHeader from "@/components/LayerHeader";
import { X, Brain, Cpu, Eye, Zap, BarChart3, MessageSquareText, Code2, FlaskConical, Wrench, Sparkles, NotebookPen } from "lucide-react";

interface Skill {
    name: string;
    icon: React.ReactNode;
    color: string;
    description: string;
    experience: string[];
}

interface Tool {
    name: string;
    icon: React.ReactNode;
    color: string;
    purpose: string;
}

// Simple SVG for Python
const PythonIcon = () => (
    <svg viewBox="0 0 110 110" fill="currentColor" className="w-8 h-8 md:w-10 md:h-10">
        <path d="M55.1 2.1C44.3 2.1 34.6 3 28.5 4.6 18.2 7.3 12.8 11.2 9.9 17.4c-2.9 6.2-3.7 13.9-3.7 24.5v0.6c0 10.6 0.8 18.3 3.7 24.5 2.9 6.2 8.3 10.1 18.6 12.8 3.5 0.9 8.2 1.5 13.3 1.9l0.1-1.3c0-9.2 7.5-16.7 16.7-16.7h13.3c9.2 0 16.7-7.5 16.7-16.7V30.1c0-9.2-7.5-16.7-16.7-16.7H55.1c-1.1 0-2.1-0.1-3.2 0l-0.1-11.3zM39.9 13.4c2.5 0 4.6 2.1 4.6 4.6 0 2.5-2.1 4.6-4.6 4.6-2.5 0-4.6-2.1-4.6-4.6 0-2.5 2.1-4.6 4.6-4.6zM70.1 43.4c9.2 0 16.7 7.5 16.7 16.7v16.7c0 9.2-7.5 16.7-16.7 16.7h-13.3c-9.2 0-16.7 7.5-16.7 16.7V108.1l0.1 1.3c10.8-0.1 20.5-1 26.6-2.6 10.3-2.7 15.7-6.6 18.6-12.8 2.9-6.2 3.7-13.9 3.7-24.5v-0.6c0-10.6-0.8-18.3-3.7-24.5-2.9-6.2-8.3-10.1-18.6-12.8-3.5-0.9-8.2-1.5-13.3-1.9L70.1 43.4zM70.1 86.8c2.5 0 4.6 2.1 4.6 4.6 0 2.5-2.1 4.6-4.6 4.6-2.5 0-4.6-2.1-4.6-4.6 0-2.5 2.1-4.6 4.6-4.6z" />
    </svg>
);

const skills: Skill[] = [
    {
        name: "Python",
        icon: <PythonIcon />,
        color: "rgba(0, 240, 255, 0.15)",
        description:
            "Primary language for Deep Learning, Data Science, and automation. Strong proficiency in building end-to-end ML pipelines, scripting, and research prototyping.",
        experience: [
            "Built NeRF-based 3D reconstruction pipelines at Tech Jose",
            "Developed ML algorithms for production at Polenza",
            "Road Sign Detection with Mamba Transformer (98% accuracy)",
            "SRT-finder — intelligent text parsing & search tool",
        ],
    },
    {
        name: "C++",
        icon: <Zap className="w-8 h-8 md:w-10 md:h-10" />,
        color: "rgba(123, 47, 255, 0.15)",
        description:
            "Used for performance-critical applications, systems programming, and optimized inference pipelines. Strong foundation in data structures and algorithms.",
        experience: [
            "Optimized inference pipelines for real-time processing",
            "Data structures & algorithms competitive programming",
            "Systems-level programming and memory management",
        ],
    },
    {
        name: "Data Science",
        icon: <BarChart3 className="w-8 h-8 md:w-10 md:h-10" />,
        color: "rgba(0, 255, 136, 0.15)",
        description:
            "End-to-end data science workflow — from data collection, cleaning, and exploratory analysis to feature engineering, modeling, and visualization.",
        experience: [
            "Data pipeline architecture at Polenza",
            "Exploratory data analysis & visualization",
            "Feature engineering for ML models",
            "Statistical analysis and hypothesis testing",
        ],
    },
    {
        name: "ML",
        icon: <Brain className="w-8 h-8 md:w-10 md:h-10" />,
        color: "rgba(255, 0, 229, 0.15)",
        description:
            "Strong foundation in classical and modern Machine Learning algorithms — from regression and classification to ensemble methods and feature engineering.",
        experience: [
            "ML algorithm design & deployment at Polenza",
            "Model evaluation, tuning & optimization",
            "Supervised & unsupervised learning pipelines",
            "Production-ready model deployment",
        ],
    },
    {
        name: "DL",
        icon: <Cpu className="w-8 h-8 md:w-10 md:h-10" />,
        color: "rgba(0, 240, 255, 0.15)",
        description:
            "Core expertise in Deep Learning architectures — ANN, RNN, and CNN. Hands-on with PyTorch and TensorFlow for training, optimization, and deployment.",
        experience: [
            "ANN — Feedforward networks for classification & regression",
            "RNN/LSTM — Sequential data & time-series modeling",
            "CNN — Image classification, object detection, feature extraction",
            "Road Sign Detection with Mamba Transformer (98% accuracy)",
        ],
    },
    {
        name: "NLP",
        icon: <MessageSquareText className="w-8 h-8 md:w-10 md:h-10" />,
        color: "rgba(123, 47, 255, 0.15)",
        description:
            "Natural Language Processing for text analysis, understanding, and generation. Experience with tokenization, embeddings, and transformer-based models.",
        experience: [
            "Text preprocessing & tokenization pipelines",
            "Word embeddings & semantic analysis",
            "SRT-finder — intelligent text parsing & search",
            "Transformer attention mechanism implementations",
        ],
    },
    {
        name: "OpenCV",
        icon: <Eye className="w-8 h-8 md:w-10 md:h-10" />,
        color: "rgba(0, 255, 136, 0.15)",
        description:
            "Proficient in computer vision with OpenCV for image processing, feature extraction, and real-time video analytics in robotics applications.",
        experience: [
            "OpenCV + YOLO for robotics at Forsche",
            "Image preprocessing for Deep Learning pipelines",
            "Real-time video stream processing",
            "Object tracking & detection systems",
        ],
    },
];

const tools: Tool[] = [
    { name: "Notion", icon: <NotebookPen className="w-5 h-5" />, color: "var(--accent-cyan)", purpose: "Project management & documentation" },
    { name: "VS Code", icon: <Code2 className="w-5 h-5" />, color: "var(--accent-violet)", purpose: "Primary code editor" },
    { name: "Anaconda", icon: <FlaskConical className="w-5 h-5" />, color: "var(--accent-emerald)", purpose: "Python environment & package management" },
    { name: "Antigravity", icon: <Wrench className="w-5 h-5" />, color: "var(--accent-magenta)", purpose: "Development toolkit" },
    { name: "Claude", icon: <Sparkles className="w-5 h-5" />, color: "var(--accent-cyan)", purpose: "AI pair programming assistant" },
];

export default function ConvolutionalLayer() {
    const [selected, setSelected] = useState<Skill | null>(skills[0]);

    return (
        <section id="conv-layer" className="neural-layer relative overflow-hidden">
            <div className="absolute top-1/3 right-0 w-[500px] h-[500px] rounded-full" style={{ background: "radial-gradient(circle, rgba(123,47,255,0.06) 0%, transparent 70%)" }} />

            <LayerHeader layerNumber="01" title="Convolutional Layer" subtitle="Feature Mapping // Skill Kernels & Activation Functions" accentColor="var(--accent-violet)" />

            <div className="relative z-10 w-full max-w-6xl">
                <motion.h3 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-sm tracking-[0.2em] uppercase mb-8 text-center" style={{ color: "var(--text-muted)", fontFamily: "var(--font-jetbrains)" }}>
                    ── Skill Kernels ──
                </motion.h3>

                <div className="flex flex-col lg:flex-row gap-8 items-start">
                    <div className="w-full lg:w-1/2">
                        <div className="grid grid-cols-3 gap-3 md:gap-4">
                            {skills.map((skill, idx) => {
                                const isActive = selected?.name === skill.name;
                                return (
                                    <motion.button key={skill.name} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: idx * 0.05, duration: 0.4 }} whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.97 }} onClick={() => setSelected(isActive ? null : skill)} className="glass-card cursor-pointer flex flex-col items-center justify-center transition-all duration-300" style={{ padding: "clamp(20px, 3vw, 32px) clamp(12px, 2vw, 20px)", background: isActive ? skill.color : "var(--glass-bg)", borderColor: isActive ? "rgba(0, 240, 255, 0.4)" : "var(--glass-border)", boxShadow: isActive ? "0 0 30px rgba(0, 240, 255, 0.15)" : "none" }}>
                                        <div className="mb-2 md:mb-3 flex items-center justify-center h-10 w-10 md:h-12 md:w-12 transition-colors duration-300" style={{ color: isActive ? 'var(--accent-cyan)' : 'white', opacity: isActive ? 1 : 0.9 }}>
                                            {skill.icon}
                                        </div>
                                        <span className="text-xs md:text-sm font-medium block" style={{ fontFamily: "var(--font-outfit)", color: isActive ? "var(--accent-cyan)" : "var(--text-primary)" }}>
                                            {skill.name}
                                        </span>
                                    </motion.button>
                                );
                            })}
                        </div>
                        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center text-[11px] tracking-widest uppercase mt-5" style={{ color: "var(--text-muted)", fontFamily: "var(--font-jetbrains)" }}>
                            click a kernel to inspect →
                        </motion.p>
                    </div>

                    <div className="w-full lg:w-1/2 min-h-[300px] lg:min-h-[380px]">
                        <AnimatePresence mode="wait">
                            {selected ? (
                                <motion.div key={selected.name} initial={{ opacity: 0, x: 40, scale: 0.95 }} animate={{ opacity: 1, x: 0, scale: 1 }} exit={{ opacity: 0, x: -20, scale: 0.95 }} transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }} className="glass-card relative h-full" style={{ padding: "clamp(28px, 3.5vw, 40px)", background: selected.color, borderColor: "rgba(0, 240, 255, 0.2)" }}>
                                    <button onClick={() => setSelected(null)} className="absolute top-4 right-4 w-7 h-7 rounded-full flex items-center justify-center transition-colors" style={{ background: "rgba(255, 255, 255, 0.05)", border: "1px solid rgba(255, 255, 255, 0.1)", color: "var(--text-muted)" }}>
                                        <X size={13} />
                                    </button>
                                    <div className="flex items-center gap-4 mb-5">
                                        <div className="w-11 h-11 flex items-center justify-center" style={{ color: 'white' }}>{selected.icon}</div>
                                        <div>
                                            <h4 className="text-xl font-bold" style={{ fontFamily: "var(--font-outfit)" }}>{selected.name}</h4>
                                            <p className="text-[10px] tracking-widest uppercase mt-0.5" style={{ color: "var(--accent-cyan)", fontFamily: "var(--font-jetbrains)" }}>kernel.inspect()</p>
                                        </div>
                                    </div>
                                    <p className="text-sm leading-relaxed mb-6" style={{ color: "var(--text-secondary)", borderLeft: "2px solid rgba(0, 240, 255, 0.2)", paddingLeft: "14px" }}>{selected.description}</p>
                                    <div>
                                        <p className="text-[10px] tracking-[0.2em] uppercase mb-3" style={{ color: "var(--text-muted)", fontFamily: "var(--font-jetbrains)" }}>applied_in:</p>
                                        <div className="space-y-3">
                                            {selected.experience.map((exp, i) => (
                                                <motion.div key={i} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + i * 0.08 }} className="flex items-start gap-3 text-xs" style={{ color: "var(--text-secondary)", fontFamily: "var(--font-jetbrains)" }}>
                                                    <div className="w-1.5 h-1.5 rounded-full mt-[5px] flex-shrink-0" style={{ background: "var(--accent-cyan)" }} />
                                                    <span className="leading-relaxed">{exp}</span>
                                                </motion.div>
                                            ))}
                                        </div>
                                    </div>
                                </motion.div>
                            ) : (
                                <motion.div key="placeholder" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="glass-card h-full flex flex-col items-center justify-center text-center" style={{ padding: "clamp(32px, 4vw, 48px)", minHeight: "380px" }}>
                                    <p className="text-sm mb-2" style={{ color: "var(--text-muted)", fontFamily: "var(--font-outfit)" }}>Select a skill kernel</p>
                                    <p className="text-[11px]" style={{ color: "rgba(240, 240, 245, 0.2)", fontFamily: "var(--font-jetbrains)" }}>kernel_output = None</p>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>

                {/* Tools Section */}
                <div className="mt-16">
                    <motion.h3 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-sm tracking-[0.2em] uppercase mb-8 text-center" style={{ color: "var(--text-muted)", fontFamily: "var(--font-jetbrains)" }}>
                        ── Tools & Environment ──
                    </motion.h3>
                    <div className="flex flex-wrap justify-center gap-4">
                        {tools.map((tool, idx) => (
                            <motion.div key={tool.name} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.08, duration: 0.4 }} whileHover={{ scale: 1.05, y: -2 }} className="glass-card flex items-center gap-3 cursor-default" style={{ padding: "14px 22px" }}>
                                <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: `${tool.color}15`, border: `1px solid ${tool.color}30`, color: tool.color }}>{tool.icon}</div>
                                <div>
                                    <span className="text-sm font-medium block" style={{ fontFamily: "var(--font-outfit)" }}>{tool.name}</span>
                                    <span className="text-[10px] block" style={{ color: "var(--text-muted)", fontFamily: "var(--font-jetbrains)" }}>{tool.purpose}</span>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
