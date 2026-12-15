"use client";

import { motion } from "framer-motion";
import LayerHeader from "@/components/LayerHeader";
import GlassCard from "@/components/GlassCard";
import { ExternalLink, Star } from "lucide-react";

interface Project {
    title: string;
    tech: string;
    description: string;
    highlights: string[];
    accuracy?: string;
    tags: string[];
}

const projects: Project[] = [
    {
        title: "Road Sign Detection",
        tech: "YOLOv5 + CNN-Transformer",
        description: "Final-year project. YOLOv5 finds traffic signs in a live camera feed and a small CNN-Transformer classifier names them, across the 43 GTSRB classes. A PyQt6 desktop app reads the results aloud.",
        highlights: ["YOLOv5 detection", "Classifier: 92.1% on GTSRB test set", "Laptop and phone camera", "PyQt6 app with voice output"],
        tags: ["Computer Vision", "PyTorch", "YOLO"],
    },
    {
        title: "Transformer and GPT from Scratch",
        tech: "PyTorch",
        description: "A Transformer encoder built one piece at a time, then small GPT models trained on Tiny Shakespeare with character, word and a self-written BPE tokenizer.",
        highlights: ["Multi-head attention", "Positional encoding", "Own BPE tokenizer", "Val loss 1.54 (character GPT)"],
        tags: ["Deep Learning", "NLP", "Transformers"],
    },
    {
        title: "Deep Learning from Scratch",
        tech: "NumPy",
        description: "A small NumPy library with convolution, pooling, linear layers and SGD, each with a hand-written backward pass, used to train an MLP on MNIST. Also RNN, LSTM and GRU in NumPy.",
        highlights: ["Hand-written backprop", "Conv2D and MaxPool", "RNN, LSTM, GRU", "MNIST"],
        tags: ["Deep Learning", "NumPy", "Fundamentals"],
    },
    {
        title: "Autonomous Car (AI controller)",
        tech: "ROS 2 + PyTorch",
        description: "The AI part of an autonomous-car project: LiDAR preprocessing, an MLP that learns to copy a rule-based driver, and a live ROS 2 controller with an emergency stop and a watchdog.",
        highlights: ["Imitation learning", "36-sector LiDAR features", "ROS 2 nodes", "Built for NVIDIA Isaac Sim"],
        tags: ["Robotics", "PyTorch", "ROS 2"],
    },
    {
        title: "Online Learning Platform",
        tech: "MERN Stack",
        description: "Full-stack online learning platform built with MongoDB, Express, React, and Node.js — enabling interactive course delivery and user management.",
        highlights: ["MongoDB + Express backend", "React SPA frontend", "User authentication & roles", "Course management system"],
        tags: ["Full Stack", "MERN", "Web Development"],
    },
    {
        title: "SRT-finder",
        tech: "Python script",
        description: "Sorts a movie collection: every movie folder without a .srt subtitle file is moved to a separate folder.",
        highlights: ["Folder scanning", "Command-line arguments", "File moves with shutil"],
        tags: ["Python", "Automation"],
    },
];

export default function FullyConnectedLayer() {
    return (
        <section id="fc-layer" className="neural-layer relative overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full" style={{ background: "radial-gradient(circle, rgba(0,255,136,0.04) 0%, transparent 70%)" }} />

            <LayerHeader layerNumber="03" title="Fully Connected Layer" subtitle="Dense Weights // Connecting All Technical Nodes" accentColor="var(--accent-emerald)" />

            <div className="h-4 md:h-8" />

            <div className="relative z-10 w-full max-w-5xl">
                <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
                    <svg viewBox="0 0 800 80" className="w-full h-16 md:h-20" style={{ opacity: 0.3 }}>
                        {[15, 30, 45, 60, 75].map((y, i) => (
                            <g key={`l-${i}`}>
                                <circle cx="50" cy={y} r="3" fill="var(--accent-emerald)" />
                                {[25, 40, 55].map((my, j) => (
                                    <motion.line key={`l-${i}-m-${j}`} x1="50" y1={y} x2="400" y2={my} stroke="var(--accent-emerald)" strokeWidth="0.5" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 + j * 0.05, duration: 0.8 }} />
                                ))}
                            </g>
                        ))}
                        {[25, 40, 55].map((y, i) => (
                            <g key={`m-${i}`}>
                                <circle cx="400" cy={y} r="4" fill="var(--accent-cyan)" />
                                <motion.line x1="400" y1={y} x2="750" y2="40" stroke="var(--accent-cyan)" strokeWidth="0.5" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ delay: 0.5 + i * 0.1, duration: 0.8 }} />
                            </g>
                        ))}
                        <circle cx="750" cy="40" r="5" fill="var(--accent-magenta)" />
                    </svg>
                </motion.div>

                <div className="h-8 md:h-12" />

                <div className="flex flex-col gap-8">
                    {projects.map((proj, idx) => (
                        <GlassCard key={proj.title} delay={idx * 0.15} glowColor={idx === 0 ? "cyan" : undefined} className="relative group overflow-hidden">
                            <div style={{ padding: "clamp(28px, 4vw, 40px)" }}>
                                {proj.accuracy && (
                                    <motion.div initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.5, type: "spring" }} className="absolute top-6 right-6 md:top-8 md:right-8 flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold" style={{ background: "linear-gradient(135deg, rgba(0,240,255,0.2), rgba(0,255,136,0.2))", border: "1px solid rgba(0, 240, 255, 0.4)", color: "var(--accent-cyan)", fontFamily: "var(--font-jetbrains)", boxShadow: "0 0 20px rgba(0, 240, 255, 0.2)" }}>
                                        <Star size={12} />{proj.accuracy} Accuracy
                                    </motion.div>
                                )}

                                <div className="inline-block px-4 py-2 rounded-full text-xs w-fit" style={{ background: "rgba(0, 255, 136, 0.08)", border: "1px solid rgba(0, 255, 136, 0.2)", color: "var(--accent-emerald)", fontFamily: "var(--font-jetbrains)" }}>{proj.tech}</div>
                                <div className="h-5" />
                                <h3 className="text-2xl md:text-3xl font-bold" style={{ fontFamily: "var(--font-outfit)" }}>{proj.title}</h3>
                                <div className="h-5" />
                                <p className="text-sm md:text-base leading-relaxed max-w-2xl pl-4 md:pl-5" style={{ color: "var(--text-secondary)", borderLeft: "2px solid rgba(0, 255, 136, 0.15)" }}>{proj.description}</p>
                                <div className="h-6" />

                                <div className="space-y-3">
                                    {proj.highlights.map((h, i) => (
                                        <div key={i} className="flex items-center gap-3 text-sm" style={{ color: "var(--text-secondary)", fontFamily: "var(--font-jetbrains)" }}>
                                            <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: "var(--accent-emerald)" }} />{h}
                                        </div>
                                    ))}
                                </div>
                                <div className="h-6" />

                                <div className="flex flex-wrap gap-3 pt-5" style={{ borderTop: "1px solid rgba(255, 255, 255, 0.05)" }}>
                                    {proj.tags.map((tag) => (
                                        <span key={tag} className="px-3 py-1.5 rounded text-[10px] uppercase tracking-wider" style={{ background: "rgba(255, 255, 255, 0.04)", border: "1px solid rgba(255, 255, 255, 0.06)", color: "var(--text-muted)", fontFamily: "var(--font-jetbrains)" }}>{tag}</span>
                                    ))}
                                </div>

                                <motion.div className="absolute bottom-8 right-8 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <ExternalLink size={16} style={{ color: "var(--accent-emerald)" }} />
                                </motion.div>
                            </div>
                        </GlassCard>
                    ))}
                </div>
            </div>
        </section>
    );
}
