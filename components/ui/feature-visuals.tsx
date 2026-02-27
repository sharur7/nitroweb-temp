'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const brandBlue = '#187CF4';
const brandSky = '#05A3FD';
const white = '#ffffff';
const whiteMuted = 'rgba(255,255,255,0.4)';

// Helper for brand gradients and glows
function GlowDefs({ id, color = brandBlue }: { id: string; color?: string }) {
    return (
        <defs>
            <linearGradient id={`${id}-grad`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor={brandBlue} />
                <stop offset="100%" stopColor={brandSky} />
            </linearGradient>
            <filter id={`${id}-glow`} x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="2.5" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
            <filter id={`${id}-neon`} x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="5" result="blur" />
                <feFlood floodColor={color} floodOpacity="0.3" result="flood" />
                <feComposite in="flood" in2="blur" operator="in" result="neon" />
                <feMerge>
                    <feMergeNode in="neon" />
                    <feMergeNode in="SourceGraphic" />
                </feMerge>
            </filter>
        </defs>
    );
}

export function SDKVisual() {
    const id = 'sdk-drawing';
    return (
        <div className="w-full h-full bg-[#050505] flex items-center justify-center p-6">
            <svg viewBox="0 0 320 240" className="w-full h-full" fill="none">
                <GlowDefs id={id} />

                {/* Code Window Outline */}
                <rect x="40" y="30" width="240" height="160" rx="12" stroke="white" strokeOpacity="0.05" strokeWidth="1" />
                <line x1="40" y1="55" x2="280" y2="55" stroke="white" strokeOpacity="0.05" strokeWidth="1" />
                <circle cx="55" cy="42" r="2.5" fill="#ff5f56" fillOpacity="0.5" />
                <circle cx="65" cy="42" r="2.5" fill="#ffbd2e" fillOpacity="0.5" />
                <circle cx="75" cy="42" r="2.5" fill="#27c93f" fillOpacity="0.5" />

                <motion.g
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8 }}
                >
                    {/* Decorable code blocks - communicating @Tool, @Resource */}
                    <g transform="translate(60, 80)">
                        <motion.rect x="0" y="0" width="60" height="22" rx="6" fill={`url(#${id}-grad)`} fillOpacity="0.15" stroke={`url(#${id}-grad)`} strokeWidth="1" style={{ filter: `url(#${id}-glow)` }} />
                        <text x="10" y="15" fill="white" fontSize="11" fontWeight="600" fontFamily="monospace">@Tool</text>
                        <rect x="70" y="4" width="120" height="14" rx="3" fill="white" fillOpacity="0.05" />
                    </g>

                    <g transform="translate(60, 115)">
                        <motion.rect x="0" y="0" width="85" height="22" rx="6" fill={`url(#${id}-grad)`} fillOpacity="0.15" stroke={`url(#${id}-grad)`} strokeWidth="1" style={{ filter: `url(#${id}-glow)` }} />
                        <text x="10" y="15" fill="white" fontSize="11" fontWeight="600" fontFamily="monospace">@Resource</text>
                        <rect x="95" y="4" width="95" height="14" rx="3" fill="white" fillOpacity="0.05" />
                    </g>

                    <g transform="translate(60, 150)">
                        <motion.rect x="0" y="0" width="70" height="22" rx="6" fill={`url(#${id}-grad)`} fillOpacity="0.15" stroke={`url(#${id}-grad)`} strokeWidth="1" style={{ filter: `url(#${id}-glow)` }} />
                        <text x="10" y="15" fill="white" fontSize="11" fontWeight="600" fontFamily="monospace">@Prompt</text>
                        <rect x="80" y="4" width="110" height="14" rx="3" fill="white" fillOpacity="0.05" />
                    </g>
                </motion.g>

                <text x="160" y="215" textAnchor="middle" fill={whiteMuted} fontSize="10" fontWeight="500" letterSpacing="0.1em">DECLARATIVE TYPESCRIPT SDK</text>
            </svg>
        </div>
    );
}

export function AuthVisual() {
    const id = 'auth-drawing';
    return (
        <div className="w-full h-full bg-[#050505] flex items-center justify-center p-6">
            <svg viewBox="0 0 320 240" className="w-full h-full" fill="none">
                <GlowDefs id={id} />

                {/* Shield background with neon pulse */}
                <motion.path
                    d="M160 30 L230 55 L230 130 Q230 185 160 210 Q90 185 90 130 L90 55 Z"
                    stroke={`url(#${id}-grad)`} strokeWidth="1.5" strokeOpacity="0.2"
                />

                {/* Central Identity Module */}
                <motion.g
                    animate={{ y: [0, -4, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                >
                    <circle cx="160" cy="110" r="22" fill="rgba(24, 124, 244, 0.05)" stroke={`url(#${id}-grad)`} strokeWidth="2" style={{ filter: `url(#${id}-neon)` }} />
                    <rect x="150" y="105" width="20" height="16" rx="3" fill="white" />
                    <path d="M153 105 L153 98 Q153 92 160 92 Q167 92 167 98 L167 105" stroke="white" strokeWidth="2" strokeLinecap="round" />
                </motion.g>

                {/* Status Labels - Communicating JWT, OAuth */}
                <g opacity="0.8">
                    <text x="65" y="65" fill="white" fontSize="10" fontWeight="600" fontFamily="monospace">JWT</text>
                    <text x="235" y="85" fill="white" fontSize="10" fontWeight="600" fontFamily="monospace">PKCE</text>
                    <text x="45" y="130" fill="white" fontSize="10" fontWeight="600" fontFamily="monospace">OAuth 2.1</text>
                    <text x="245" y="150" fill="white" fontSize="10" fontWeight="600" fontFamily="monospace">RBAC</text>
                </g>

                {/* Security Beams */}
                {[0, 120, 240].map((angle, i) => {
                    const x2 = 160 + Math.cos((angle * Math.PI) / 180) * 80;
                    const y2 = 110 + Math.sin((angle * Math.PI) / 180) * 80;
                    return (
                        <motion.line
                            key={i}
                            x1="160" y1="110"
                            x2={Number(x2.toFixed(3))}
                            y2={Number(y2.toFixed(3))}
                            stroke="white" strokeOpacity="0.1" strokeDasharray="4 4"
                        />
                    );
                })}

                <text x="160" y="228" textAnchor="middle" fill={whiteMuted} fontSize="10" fontWeight="500" letterSpacing="0.15em">ENTERPRISE COMPLIANCE</text>
            </svg>
        </div>
    );
}

export function StudioVisual() {
    const id = 'studio-drawing';
    return (
        <div className="w-full h-full bg-[#050505] flex items-center justify-center p-6">
            <svg viewBox="0 0 320 240" className="w-full h-full" fill="none">
                <GlowDefs id={id} />

                {/* Node-based visualization - communicating architecture */}
                <motion.rect
                    x="100" y="40" width="120" height="50" rx="12"
                    fill="rgba(24, 124, 244, 0.05)" stroke={`url(#${id}-grad)`} strokeWidth="1.5" style={{ filter: `url(#${id}-neon)` }}
                />
                <text x="160" y="72" textAnchor="middle" fill="white" fontSize="12" fontWeight="700">AGENT</text>

                {/* Floating tool nodes */}
                {[
                    { x: 60, y: 160, label: 'search' },
                    { x: 160, y: 160, label: 'query' },
                    { x: 260, y: 160, label: 'notify' }
                ].map((node, i) => (
                    <g key={i}>
                        <motion.line
                            x1="160" y1="90" x2={node.x} y2="145"
                            stroke="white" strokeOpacity="0.1" strokeWidth="1.5"
                            initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1, delay: i * 0.2 }}
                        />
                        <rect x={node.x - 35} y="145" width="70" height="30" rx="8" fill="rgba(255,255,255,0.03)" stroke="white" strokeOpacity="0.1" />
                        <text x={node.x} y="165" textAnchor="middle" fill="white" fontSize="9" fontWeight="600" fontFamily="monospace">{node.label}</text>

                        <motion.circle
                            cx={node.x} cy="145" r="3" fill={brandSky}
                            animate={{ scale: [1, 1.5, 1], opacity: [0.3, 1, 0.3] }}
                            transition={{ duration: 2, repeat: Infinity, delay: i * 0.4 }}
                        />
                    </g>
                ))}

                <text x="160" y="215" textAnchor="middle" fill={whiteMuted} fontSize="10" fontWeight="500" letterSpacing="0.1em">VISUAL OPS CANVAS</text>
            </svg>
        </div>
    );
}

export function ChatVisual() {
    const id = 'chat-drawing';
    return (
        <div className="w-full h-full bg-[#050505] flex items-center justify-center p-8">
            <svg viewBox="0 0 320 240" className="w-full h-full" fill="none">
                <GlowDefs id={id} />

                {/* Abstract Chat Bubbles with Neon Glow */}
                <motion.g
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                >
                    {/* Left Bubble (AI) */}
                    <motion.rect
                        x="40" y="60" width="160" height="45" rx="16"
                        fill="rgba(24, 124, 244, 0.05)" stroke={`url(#${id}-grad)`} strokeWidth="1.5"
                        style={{ filter: `url(#${id}-neon)` }}
                        animate={{ x: [0, 5, 0] }}
                        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                    />
                    <rect x="60" y="78" width="80" height="4" rx="2" fill="white" fillOpacity="0.1" />
                    <rect x="60" y="88" width="50" height="4" rx="2" fill="white" fillOpacity="0.1" />

                    {/* Right Bubble (User) */}
                    <motion.rect
                        x="120" y="120" width="160" height="45" rx="16"
                        stroke="white" strokeOpacity="0.15" strokeWidth="1"
                        animate={{ x: [0, -5, 0] }}
                        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                    />
                    <rect x="140" y="138" width="70" height="4" rx="2" fill="white" fillOpacity="0.05" />
                    <rect x="140" y="148" width="100" height="4" rx="2" fill="white" fillOpacity="0.05" />

                    {/* Typing Indicator / Activity Dots */}
                    <g transform="translate(60, 115)">
                        {[0, 12, 24].map((x, i) => (
                            <motion.circle
                                key={i}
                                cx={x} cy="0" r="2.5"
                                fill={brandSky}
                                animate={{ opacity: [0.2, 1, 0.2], scale: [0.8, 1.1, 0.8] }}
                                transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
                            />
                        ))}
                    </g>
                </motion.g>

                <text x="160" y="215" textAnchor="middle" fill={whiteMuted} fontSize="10" fontWeight="500" letterSpacing="0.15em">WHITE-LABEL MESSAGING</text>
            </svg>
        </div>
    );
}

export function CloudVisual() {
    const id = 'cloud-drawing';
    return (
        <div className="w-full h-full bg-[#050505] flex items-center justify-center p-6">
            <svg viewBox="0 0 320 240" className="w-full h-full" fill="none">
                <GlowDefs id={id} />

                {/* Platform Base */}
                <ellipse cx="160" cy="185" rx="90" ry="25" fill="rgba(255,255,255,0.02)" stroke="white" strokeOpacity="0.05" />

                {/* Cloud Infrastructure visualization - communicating scale-to-zero */}
                {[
                    { x: 160, y: 100, label: 'API-A', active: true },
                    { x: 90, y: 140, label: 'DB-1', active: false },
                    { x: 230, y: 140, label: 'WEB-X', active: true }
                ].map((pod, i) => (
                    <motion.g
                        key={i}
                        animate={{ y: [0, -6, 0] }}
                        transition={{ duration: 4, repeat: Infinity, delay: i * 0.8, ease: "easeInOut" }}
                    >
                        <rect x={pod.x - 30} y={pod.y - 20} width="60" height="40" rx="10" fill="rgba(255,255,255,0.02)" stroke={pod.active ? `url(#${id}-grad)` : 'white'} strokeOpacity={pod.active ? 0.6 : 0.1} strokeWidth="1" />
                        <text x={pod.x} y={pod.y + 2} textAnchor="middle" fill="white" fillOpacity={pod.active ? 0.9 : 0.3} fontSize="9" fontWeight="700" fontFamily="monospace">{pod.label}</text>

                        {pod.active && (
                            <motion.circle cx={pod.x + 22} cy={pod.y - 12} r="2.5" fill={brandSky} animate={{ opacity: [0, 1, 0] }} transition={{ duration: 1.5, repeat: Infinity }} />
                        )}

                        <line x1={pod.x} y1={pod.y + 20} x2={pod.x} y2="175" stroke="white" strokeOpacity="0.05" strokeWidth="1" strokeDasharray="4 2" />
                    </motion.g>
                ))}

                <text x="160" y="228" textAnchor="middle" fill={whiteMuted} fontSize="10" fontWeight="500" letterSpacing="0.1em">SCALE-TO-ZERO SERVERLESS</text>
            </svg>
        </div>
    );
}

export function WidgetsVisual() {
    const id = 'widgets-drawing';
    return (
        <div className="w-full h-full bg-[#050505] flex items-center justify-center p-6">
            <svg viewBox="0 0 320 240" className="w-full h-full" fill="none">
                <GlowDefs id={id} />

                {/* Visualizing "Actionable Components" */}
                <g transform="translate(40, 50)">
                    <rect x="0" y="0" width="110" height="120" rx="14" fill="rgba(255,255,255,0.02)" stroke="white" strokeOpacity="0.1" />
                    <text x="12" y="20" fill="white" fillOpacity="0.4" fontSize="9" fontWeight="700">TELEMETRY</text>
                    <path d="M15 90 L35 70 L55 85 L75 55 L95 65" stroke={brandBlue} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    <motion.circle cx="75" cy="55" r="3" fill={brandSky} style={{ filter: `url(#${id}-glow)` }} animate={{ scale: [1, 1.5, 1] }} transition={{ duration: 2, repeat: Infinity }} />
                </g>

                <g transform="translate(170, 50)">
                    <rect x="0" y="0" width="110" height="120" rx="14" fill="rgba(255,255,255,0.02)" stroke={`url(#${id}-grad)`} strokeOpacity="0.3" style={{ filter: `url(#${id}-glow)` }} />
                    <text x="12" y="20" fill="white" fillOpacity="0.4" fontSize="9" fontWeight="700">ACTION</text>
                    <rect x="15" y="40" width="80" height="12" rx="4" fill="white" fillOpacity="0.05" />
                    <rect x="15" y="60" width="80" height="12" rx="4" fill="white" fillOpacity="0.05" />
                    <motion.rect x="15" y="85" width="80" height="24" rx="12" fill={`url(#${id}-grad)`} style={{ filter: `url(#${id}-neon)` }} />
                    <text x="55" y="101" textAnchor="middle" fill="white" fontSize="9" fontWeight="700">APPROVE</text>
                </g>

                <text x="160" y="215" textAnchor="middle" fill={whiteMuted} fontSize="10" fontWeight="500" letterSpacing="0.15em">RICH REACT WIDGETS</text>
            </svg>
        </div>
    );
}
