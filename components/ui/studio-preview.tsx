'use client';

import React, { useState, useRef } from 'react';

type StudioPreviewProps = {
    variant?: 'main' | 'canvas';
};

export default function StudioPreview({ variant = 'main' }: StudioPreviewProps) {
    const [tilt, setTilt] = useState({ x: 0, y: 0 });
    const [isHovered, setIsHovered] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
        const y = ((e.clientY - rect.top) / rect.height - 0.5) * -8;
        setTilt({ x, y });
    };

    const handleMouseLeave = () => {
        setTilt({ x: 0, y: 0 });
        setIsHovered(false);
    };

    if (variant === 'canvas') {
        return (
            <div className="relative w-full h-full bg-[#0a0b10] overflow-hidden flex items-center justify-center">
                <svg viewBox="0 0 400 300" className="w-full h-full" fill="none">
                    <defs>
                        <linearGradient id="canvasLine" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0" />
                            <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.6" />
                            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
                        </linearGradient>
                        <filter id="canvasGlow">
                            <feGaussianBlur stdDeviation="3" result="blur" />
                            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
                        </filter>
                    </defs>

                    <rect x="150" y="90" width="100" height="50" rx="8" fill="#111827" stroke="#38bdf8" strokeWidth="1" filter="url(#canvasGlow)" />
                    <text x="200" y="110" textAnchor="middle" fill="#38bdf8" fontSize="8" fontFamily="monospace">AGENT</text>
                    <text x="200" y="125" textAnchor="middle" fill="white" fontSize="10" fontWeight="600" fontFamily="sans-serif">MCP Server</text>

                    <rect x="20" y="200" width="90" height="45" rx="6" fill="#111827" stroke="#22c55e" strokeWidth="0.8" />
                    <text x="65" y="218" textAnchor="middle" fill="#22c55e" fontSize="7" fontFamily="monospace">TOOL</text>
                    <text x="65" y="232" textAnchor="middle" fill="white" fontSize="9" fontFamily="sans-serif">query_db</text>

                    <rect x="155" y="200" width="90" height="45" rx="6" fill="#111827" stroke="#22c55e" strokeWidth="0.8" />
                    <text x="200" y="218" textAnchor="middle" fill="#22c55e" fontSize="7" fontFamily="monospace">TOOL</text>
                    <text x="200" y="232" textAnchor="middle" fill="white" fontSize="9" fontFamily="sans-serif">send_email</text>

                    <rect x="290" y="200" width="90" height="45" rx="6" fill="#111827" stroke="#22c55e" strokeWidth="0.8" />
                    <text x="335" y="218" textAnchor="middle" fill="#22c55e" fontSize="7" fontFamily="monospace">TOOL</text>
                    <text x="335" y="232" textAnchor="middle" fill="white" fontSize="9" fontFamily="sans-serif">get_user</text>

                    <rect x="290" y="40" width="90" height="45" rx="6" fill="#111827" stroke="#a78bfa" strokeWidth="0.8" />
                    <text x="335" y="58" textAnchor="middle" fill="#a78bfa" fontSize="7" fontFamily="monospace">RESOURCE</text>
                    <text x="335" y="72" textAnchor="middle" fill="white" fontSize="9" fontFamily="sans-serif">users://list</text>

                    <line x1="175" y1="140" x2="65" y2="200" stroke="url(#canvasLine)" strokeWidth="1" strokeDasharray="4 4">
                        <animate attributeName="stroke-dashoffset" from="8" to="0" dur="1.5s" repeatCount="indefinite" />
                    </line>
                    <line x1="200" y1="140" x2="200" y2="200" stroke="url(#canvasLine)" strokeWidth="1" strokeDasharray="4 4">
                        <animate attributeName="stroke-dashoffset" from="8" to="0" dur="1.5s" repeatCount="indefinite" />
                    </line>
                    <line x1="225" y1="140" x2="335" y2="200" stroke="url(#canvasLine)" strokeWidth="1" strokeDasharray="4 4">
                        <animate attributeName="stroke-dashoffset" from="8" to="0" dur="1.5s" repeatCount="indefinite" />
                    </line>
                    <line x1="250" y1="105" x2="290" y2="65" stroke="url(#canvasLine)" strokeWidth="1" strokeDasharray="4 4">
                        <animate attributeName="stroke-dashoffset" from="8" to="0" dur="2s" repeatCount="indefinite" />
                    </line>

                    <circle cx="65" cy="200" r="3" fill="#22c55e" opacity="0.6">
                        <animate attributeName="opacity" values="0.3;0.8;0.3" dur="2s" repeatCount="indefinite" />
                    </circle>
                    <circle cx="200" cy="200" r="3" fill="#22c55e" opacity="0.6">
                        <animate attributeName="opacity" values="0.3;0.8;0.3" dur="2s" begin="0.3s" repeatCount="indefinite" />
                    </circle>
                    <circle cx="335" cy="200" r="3" fill="#22c55e" opacity="0.6">
                        <animate attributeName="opacity" values="0.3;0.8;0.3" dur="2s" begin="0.6s" repeatCount="indefinite" />
                    </circle>
                    <circle cx="290" cy="65" r="3" fill="#a78bfa" opacity="0.6">
                        <animate attributeName="opacity" values="0.3;0.8;0.3" dur="2s" begin="0.9s" repeatCount="indefinite" />
                    </circle>
                </svg>

                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0b10] via-transparent to-[#0a0b10]/50 pointer-events-none" />
            </div>
        );
    }

    return (
        <div
            ref={containerRef}
            className="relative w-full h-full bg-[#0a0b10] overflow-hidden cursor-default group"
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={handleMouseLeave}
        >
            <div
                className="absolute inset-0 transition-transform duration-300 ease-out"
                style={{
                    transform: `perspective(800px) rotateY(${tilt.x}deg) rotateX(${tilt.y}deg) scale(${isHovered ? 1.02 : 1})`,
                }}
            >
                <img
                    src="/assets/studio_main.png"
                    alt="NitroStudio MCP Inspector"
                    className="w-full h-full object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0b10] via-transparent to-transparent opacity-60" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0a0b10]/40 via-transparent to-[#0a0b10]/40" />
            </div>

            <div
                className="absolute inset-0 pointer-events-none transition-opacity duration-300"
                style={{
                    opacity: isHovered ? 0.15 : 0,
                    background: `radial-gradient(600px circle at ${tilt.x * 30 + 50}% ${-tilt.y * 30 + 50}%, rgba(56, 189, 248, 0.3), transparent 60%)`,
                }}
            />

            <div className="absolute bottom-4 left-4 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-background/60 border border-border backdrop-blur-sm">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                    <span className="text-[10px] text-foreground/70 font-mono">MCP Inspector Active</span>
                </div>
            </div>
        </div>
    );
}
