'use client';

import React from 'react';

const white = '#ffffff';
const strokeThin = 0.55;
const strokeMain = 0.7;

const products = [
    { id: 'sdk', label: 'SDK' },
    { id: 'studio', label: 'Studio' },
    { id: 'cloud', label: 'Cloud' },
    { id: 'chat', label: 'Chat' },
];

export default function PlatformDiagram() {
    return (
        <section className="w-full py-16 lg:py-24 bg-background" id="platform">
            <div className="container mx-auto px-4 max-w-5xl">
                <svg
                    viewBox="0 0 520 340"
                    className="w-full h-auto max-h-[340px]"
                    fill="none"
                >
                    <defs>
                        <linearGradient id="platformGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#187CF4" />
                            <stop offset="100%" stopColor="#05A3FD" />
                        </linearGradient>
                    </defs>

                    {/* Top row: 4 product nodes (SDK, Studio, Cloud, Chat) */}
                    {products.map((p, i) => {
                        const x = 80 + i * 120;
                        return (
                            <g key={p.id}>
                                <rect
                                    x={x}
                                    y="24"
                                    width="100"
                                    height="44"
                                    rx="12"
                                    fill="none"
                                    stroke={white}
                                    strokeWidth={strokeThin}
                                    opacity="0.9"
                                >
                                    <animate attributeName="opacity" values="0.75;0.95;0.75" dur="2.5s" begin={`${i * 0.2}s`} repeatCount="indefinite" />
                                </rect>
                                <text
                                    x={x + 50}
                                    y="54"
                                    textAnchor="middle"
                                    fill={white}
                                    fontSize="13"
                                    fontWeight="600"
                                    fontFamily="sans-serif"
                                >
                                    {p.label}
                                </text>
                                {/* Connector line down to center */}
                                <line
                                    x1={x + 50}
                                    y1="68"
                                    x2="260"
                                    y2="118"
                                    stroke={white}
                                    strokeWidth={strokeThin}
                                    opacity="0.5"
                                    strokeDasharray="4 4"
                                >
                                    <animate
                                        attributeName="stroke-dashoffset"
                                        from="8"
                                        to="0"
                                        dur={`${3 + i * 0.4}s`}
                                        repeatCount="indefinite"
                                    />
                                </line>
                            </g>
                        );
                    })}

                    {/* Middle: tagline container */}
                    <rect
                        x="120"
                        y="108"
                        width="280"
                        height="56"
                        rx="14"
                        fill="none"
                        stroke="url(#platformGrad)"
                        strokeWidth={strokeMain}
                    />
                    <path d="M258 120 L259.5 125 L265 125 L260 128 L261.5 133 L258 130 L254.5 133 L256 128 L251 125 L256.5 125 Z" fill="none" stroke={white} strokeWidth={strokeThin} opacity="0.85" transform="translate(-20, 0)" />
                    <text
                        x="260"
                        y="148"
                        textAnchor="middle"
                        fill={white}
                        fontSize="14"
                        fontWeight="500"
                        fontFamily="sans-serif"
                    >
                        Complete platform for building MCP apps
                    </text>

                    {/* Connectors from tagline down */}
                    <line x1="180" y1="164" x2="140" y2="208" stroke={white} strokeWidth={strokeThin} opacity="0.5" strokeDasharray="4 4">
                        <animate attributeName="stroke-dashoffset" from="8" to="0" dur="3.5s" repeatCount="indefinite" />
                    </line>
                    <line x1="260" y1="164" x2="260" y2="208" stroke={white} strokeWidth={strokeThin} opacity="0.5" strokeDasharray="4 4">
                        <animate attributeName="stroke-dashoffset" from="8" to="0" dur="3.2s" repeatCount="indefinite" />
                    </line>
                    <line x1="340" y1="164" x2="380" y2="208" stroke={white} strokeWidth={strokeThin} opacity="0.5" strokeDasharray="4 4">
                        <animate attributeName="stroke-dashoffset" from="8" to="0" dur="3.5s" begin="0.3s" repeatCount="indefinite" />
                    </line>

                    {/* Bottom left: Developers + heart */}
                    <rect
                        x="40"
                        y="208"
                        width="120"
                        height="48"
                        rx="12"
                        fill="none"
                        stroke={white}
                        strokeWidth={strokeThin}
                    />
                    <path d="M76 232 C76 228 80 225 84 225 C86 225 87 226 88 228 C88 225 92 222 96 222 C100 222 104 226 104 232 C104 238 88 244 88 244 C88 244 72 238 72 232 C72 226 76 228 76 232 Z" fill="none" stroke={white} strokeWidth={strokeThin} opacity="0.85" />
                    <text x="92" y="238" textAnchor="middle" fill={white} fontSize="13" fontWeight="500" fontFamily="sans-serif">
                        Developers
                    </text>

                    {/* Bottom center: NitroStack */}
                    <rect
                        x="200"
                        y="208"
                        width="120"
                        height="48"
                        rx="12"
                        fill="none"
                        stroke="url(#platformGrad)"
                        strokeWidth={strokeMain}
                    />
                    <text x="260" y="238" textAnchor="middle" fill="url(#platformGrad)" fontSize="14" fontWeight="700" fontFamily="sans-serif">
                        NitroStack
                    </text>

                    {/* Bottom right: Enterprise + folder */}
                    <rect
                        x="360"
                        y="208"
                        width="120"
                        height="48"
                        rx="12"
                        fill="none"
                        stroke={white}
                        strokeWidth={strokeThin}
                    />
                    <path d="M372 218 L372 214 L382 214 L386 218 L386 244 L372 244 Z" fill="none" stroke={white} strokeWidth={strokeThin} opacity="0.85" />
                    <text x="432" y="238" textAnchor="middle" fill={white} fontSize="13" fontWeight="500" fontFamily="sans-serif">
                        Enterprise
                    </text>

                    {/* Subtle arcs above NitroStack */}
                    <path
                        d="M 220 200 Q 260 188 300 200"
                        fill="none"
                        stroke={white}
                        strokeWidth={strokeThin}
                        opacity="0.25"
                    />
                    <path
                        d="M 215 208 Q 260 192 305 208"
                        fill="none"
                        stroke={white}
                        strokeWidth={strokeThin}
                        opacity="0.15"
                    />
                </svg>
            </div>
        </section>
    );
}
