"use client"

import { motion } from "framer-motion"
import React from "react"

interface MinimalModernHeroProps {
    logo?: React.ReactNode;
    badge?: string;
    title: string;
    subtitle?: string;
    description: string;
    primaryButton?: {
        label: string;
        onClick: () => void;
    };
    secondaryButton?: {
        label: string;
        onClick: () => void;
    };
    stats?: Array<{
        value: string;
        label: string;
    }>;
    accentColor?: string;
    imageUrl?: string;
    heroContent?: React.ReactNode;
    className?: string;
}

export default function MinimalModernHero({
    logo,
    badge,
    title,
    subtitle,
    description,
    primaryButton,
    secondaryButton,
    stats = [],
    accentColor = "#187CF4", // Signal Blue
    imageUrl,
    heroContent,
    className = "",
}: MinimalModernHeroProps) {
    return (
        <section
            className={`relative min-h-screen w-full overflow-hidden flex items-center ${className}`}
            style={{
                background: "#000000",
            }}
        >
            {/* Subtle Grid */}
            <div
                className="absolute inset-0"
                style={{
                    backgroundImage: `
            linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px)
          `,
                    backgroundSize: "60px 60px",
                }}
            />

            {/* Floating Accent Circle */}
            <motion.div
                className="absolute rounded-full hidden lg:block"
                style={{
                    top: "10%",
                    right: "5%",
                    width: "500px",
                    height: "500px",
                    border: `1px solid ${accentColor}10`,
                }}
                animate={{
                    scale: [1, 1.05, 1],
                    rotate: [0, 45, 0],
                }}
                transition={{
                    duration: 15,
                    repeat: Infinity,
                    ease: "linear",
                }}
            />

            {/* Small Accent Dot */}
            <motion.div
                className="absolute rounded-full"
                style={{
                    bottom: "20%",
                    left: "5%",
                    width: "120px",
                    height: "120px",
                    background: accentColor,
                    opacity: 0.1,
                    filter: "blur(40px)",
                }}
                animate={{
                    y: [0, -20, 0],
                    scale: [1, 1.1, 1],
                }}
                transition={{
                    duration: 10,
                    repeat: Infinity,
                }}
            />

            {/* Content Container */}
            <div className="relative z-10 w-full px-6 pt-28 pb-16 md:py-32">
                <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
                    <div className="flex-1 max-w-3xl">
                        {/* Logo */}
                        {logo && (
                            <motion.div
                                initial={{ opacity: 0, y: -20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6 }}
                                className="mb-12"
                            >
                                {logo}
                            </motion.div>
                        )}

                        {/* Badge */}
                        {badge && (
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.6, delay: 0.2 }}
                                className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-full font-body"
                                style={{
                                    background: `${accentColor}15`,
                                    border: `1px solid ${accentColor}30`,
                                }}
                            >
                                <motion.div
                                    className="w-2 h-2 rounded-full"
                                    style={{
                                        background: accentColor,
                                    }}
                                    animate={{
                                        scale: [1, 1.3, 1],
                                    }}
                                    transition={{
                                        duration: 2,
                                        repeat: Infinity,
                                    }}
                                />
                                <span
                                    className="text-xs font-bold uppercase tracking-widest text-[#E9E9F0]"
                                >
                                    {badge}
                                </span>
                            </motion.div>
                        )}

                        {/* Title */}
                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.3 }}
                            className="text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-black leading-[0.9] mb-8 font-heading text-[#E9E9F0] tracking-tighter"
                        >
                            {title.split(" ").map((word, index) => (
                                <React.Fragment key={index}>
                                    {word.toLowerCase() === "mcp" || word.toLowerCase() === "deploy" || word.toLowerCase() === "chatbots" ? (
                                        <span style={{ color: accentColor }}>{word} </span>
                                    ) : (
                                        <span>{word} </span>
                                    )}
                                </React.Fragment>
                            ))}
                        </motion.h1>

                        {/* Description */}
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.7 }}
                            className="text-lg md:text-xl mb-12 text-[#B4B4CC] leading-relaxed max-w-2xl font-body"
                        >
                            {description}
                        </motion.p>

                        {/* Buttons */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.9 }}
                            className="flex flex-col sm:flex-row items-start gap-4 mb-20"
                        >
                            {primaryButton && (
                                <motion.button
                                    whileHover={{
                                        scale: 1.05,
                                        boxShadow: `0 20px 50px ${accentColor}30`,
                                    }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={primaryButton.onClick}
                                    className="px-10 py-5 rounded-2xl font-bold text-lg font-body transition-colors cursor-pointer"
                                    style={{
                                        background: accentColor,
                                        color: "#FFFFFF",
                                    }}
                                >
                                    {primaryButton.label}
                                </motion.button>
                            )}

                            {secondaryButton && (
                                <motion.button
                                    whileHover={{
                                        scale: 1.05,
                                        background: "rgba(255,255,255,0.05)",
                                    }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={secondaryButton.onClick}
                                    className="px-10 py-5 rounded-2xl font-bold text-lg font-body"
                                    style={{
                                        background: "transparent",
                                        color: "#FFFFFF",
                                        border: "1px solid rgba(255,255,255,0.1)",
                                    }}
                                >
                                    {secondaryButton.label}
                                </motion.button>
                            )}
                        </motion.div>

                        {/* Stats */}
                        {stats.length > 0 && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 1.1 }}
                                className="grid grid-cols-2 lg:grid-cols-4 gap-12"
                            >
                                {stats.map((stat, index) => (
                                    <motion.div
                                        key={index}
                                        whileHover={{ y: -5 }}
                                        className="relative group"
                                    >
                                        <div
                                            className="absolute -top-4 left-0 w-8 h-1 mb-2 transition-all group-hover:w-full"
                                            style={{
                                                background: accentColor,
                                            }}
                                        />
                                        <div className="pt-2">
                                            <div
                                                className="text-3xl md:text-4xl font-black mb-1 font-heading text-white"
                                            >
                                                {stat.value}
                                            </div>
                                            <div
                                                className="text-xs font-bold uppercase tracking-widest text-[#B4B4CC] font-body"
                                            >
                                                {stat.label}
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </motion.div>
                        )}
                    </div>

                    {/* Image / Custom Hero Content Section */}
                    {(imageUrl || heroContent) && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, x: 50 }}
                            animate={{ opacity: 1, scale: 1, x: 0 }}
                            transition={{ duration: 1, delay: 0.5 }}
                            className="flex-1 relative w-full h-full max-w-3xl"
                        >
                            <div className="absolute inset-0 bg-gradient-to-r from-signal-blue to-sky-blue blur-[100px] opacity-20" />
                            {heroContent ? (
                                <div className="relative h-[420px] md:h-[500px] lg:h-[540px]">
                                    {heroContent}
                                </div>
                            ) : (
                                <div className="relative rounded-3xl border border-white/10 p-2 overflow-hidden bg-black/50 backdrop-blur-xl">
                                    <img src={imageUrl} alt="Chat interface preview" className="w-full h-auto rounded-2xl object-cover shadow-2xl" />
                                </div>
                            )}
                        </motion.div>
                    )}
                </div>
            </div>

            {/* Decorative Elements */}
            <motion.div
                className="absolute hidden lg:block"
                style={{
                    bottom: "10%",
                    right: "5%",
                    width: "300px",
                    height: "300px",
                    border: `1px solid ${accentColor}20`,
                    borderRadius: "60px",
                    transform: "rotate(45deg)",
                }}
                animate={{
                    rotate: [45, 135, 45],
                    scale: [1, 1.1, 1],
                }}
                transition={{
                    duration: 20,
                    repeat: Infinity,
                }}
            />

            {/* Bottom Accent Line */}
            <motion.div
                className="absolute bottom-0 right-0 h-1 hidden sm:block"
                style={{
                    background: `linear-gradient(270deg, ${accentColor}, transparent)`,
                }}
                initial={{ width: "0%" }}
                animate={{ width: "40%" }}
                transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
            />
        </section>
    );
}
