"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Image from "next/image";
import LayerHeader from "@/components/LayerHeader";

export default function InputLayer() {
    const tensorGrid = [
        [0.92, 0.15, 0.78, 0.44, 0.61],
        [0.33, 0.87, 0.12, 0.95, 0.28],
        [0.56, 0.41, 0.73, 0.19, 0.84],
    ];

    return (
        <section id="input-layer" className="neural-layer relative overflow-hidden">
            {/* Ambient glow */}
            <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full"
                style={{
                    background:
                        "radial-gradient(circle, rgba(0,240,255,0.06) 0%, transparent 70%)",
                }}
            />

            {/* Section Label */}
            <LayerHeader
                layerNumber="00"
                title="Input Layer"
                subtitle="Feature Extraction // High-Level Persona"
                accentColor="var(--accent-cyan)"
            />

            <div className="relative z-10 flex flex-col items-center max-w-4xl w-full">
                {/* Profile Photo + Name - ABOVE THE FOLD */}
                <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12 w-full">
                    {/* Profile Photo */}
                    <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.6 }}
                        className="w-40 h-40 md:w-48 md:h-48 rounded-full overflow-hidden border-2 flex-shrink-0"
                        style={{
                            borderColor: "rgba(0, 240, 255, 0.3)",
                            boxShadow: "0 0 40px rgba(0, 240, 255, 0.15), 0 0 80px rgba(0, 240, 255, 0.05)",
                        }}
                    >
                        <Image
                            src="/profile.jpg"
                            alt="Dhanasekaren Balasubramanian"
                            width={192}
                            height={192}
                            className="w-full h-full object-cover object-top"
                            priority
                        />
                    </motion.div>

                    {/* Name & Title */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.7 }}
                        className="text-center md:text-left"
                    >
                        <h1
                            className="text-4xl md:text-5xl lg:text-6xl font-bold gradient-text leading-tight"
                            style={{ fontFamily: "var(--font-outfit)" }}
                        >
                            Dhanasekaren
                            <br />
                            <span className="text-3xl md:text-4xl lg:text-5xl">
                                Balasubramanian
                            </span>
                        </h1>

                        <div className="h-4" />

                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.8 }}
                            className="flex items-center gap-4 justify-center md:justify-start"
                        >
                            <div
                                className="h-px w-10"
                                style={{ background: "rgba(0, 240, 255, 0.4)" }}
                            />
                            <p
                                className="text-sm md:text-base tracking-[0.12em] uppercase"
                                style={{
                                    color: "var(--accent-cyan)",
                                    fontFamily: "var(--font-jetbrains)",
                                }}
                            >
                                Machine Learning & Deep Learning
                            </p>
                        </motion.div>
                    </motion.div>
                </div>

                <div className="h-10 md:h-14" />

                {/* About Me Card */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6, duration: 0.7 }}
                    className="glass-card p-8 px-12 md:p-10 md:px-16 max-w-2xl w-full text-center"
                >
                    <p
                        className="text-xs tracking-[0.25em] uppercase mb-4"
                        style={{
                            color: "var(--accent-cyan)",
                            fontFamily: "var(--font-jetbrains)",
                        }}
                    >
                        feature_vector.about()
                    </p>
                    <p
                        className="text-sm md:text-base leading-relaxed"
                        style={{
                            color: "var(--text-secondary)",
                            fontFamily: "var(--font-outfit)",
                        }}
                    >
                        AI/ML engineer at Forsche Technology Solutions in Chennai. I build
                        computer vision and LLM features that run inside the company&apos;s
                        software, and I learn models by implementing them from scratch, from
                        backpropagation in NumPy to a small GPT.
                    </p>
                </motion.div>

                <div className="h-8 md:h-10" />

                {/* Compact Tensor Visualization */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1, duration: 0.8 }}
                    className="flex flex-col items-center"
                >
                    <div className="grid grid-cols-5 gap-1">
                        {tensorGrid.flat().map((val, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{
                                    delay: 1 + i * 0.03,
                                    duration: 0.3,
                                    ease: "backOut",
                                }}
                                className="kernel-cell"
                                style={{
                                    background: `rgba(0, 240, 255, ${val * 0.15})`,
                                    width: "28px",
                                    height: "28px",
                                }}
                            >
                                <span style={{ fontSize: "8px" }}>
                                    {val.toFixed(2)}
                                </span>
                            </motion.div>
                        ))}
                    </div>
                    <p
                        className="text-center text-[10px] tracking-widest uppercase mt-2"
                        style={{
                            color: "var(--text-muted)",
                            fontFamily: "var(--font-jetbrains)",
                        }}
                    >
                        input_tensor.shape = [1, 3, 5, 3]
                    </p>
                </motion.div>

                <div className="h-8" />

                {/* Scroll CTA */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5 }}
                    className="flex flex-col items-center gap-2"
                >
                    <span
                        className="text-xs uppercase tracking-widest"
                        style={{
                            color: "var(--text-muted)",
                            fontFamily: "var(--font-jetbrains)",
                        }}
                    >
                        feed forward
                    </span>
                    <motion.div
                        animate={{ y: [0, 8, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                    >
                        <ChevronDown size={20} style={{ color: "var(--accent-cyan)" }} />
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
