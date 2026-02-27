'use client';

import React from 'react';

const white = '#ffffff';
const whiteMuted = 'rgba(255,255,255,0.55)';

// Strokes reduced by ~30%: 1→0.7, 1.2→0.85, 0.8→0.55, 0.5→0.35
const stroke = { main: 0.7, accent: 0.85, thin: 0.55, hair: 0.35 };

// BRANDING_GUIDE.md §5.2: linear-gradient(135deg, #187CF4 0%, #05A3FD 100%)
function Defs({ id }: { id: string }) {
    return (
        <defs>
            <linearGradient id={id} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#187CF4" />
                <stop offset="100%" stopColor="#05A3FD" />
            </linearGradient>
        </defs>
    );
}

export function SDKVisual() {
    const g = 'brandBlue-sdk';
    return (
        <div className="w-full h-full bg-black flex items-center justify-center">
            <svg viewBox="0 0 320 240" className="w-full h-full" fill="none">
                <Defs id={g} />
                <rect x="52" y="36" width="216" height="44" rx="10" fill="none" stroke={white} strokeWidth={stroke.main} />
                <text x="72" y="64" fill={`url(#${g})`} fontSize="17" fontWeight="600" fontFamily="monospace">@Tool</text>
                <circle cx="250" cy="56" r="3.5" fill={`url(#${g})`}>
                    <animate attributeName="opacity" values="0.85;1;0.85" dur="2.5s" repeatCount="indefinite" />
                </circle>

                <rect x="52" y="96" width="216" height="44" rx="10" fill="none" stroke={white} strokeWidth={stroke.main} />
                <text x="72" y="124" fill={`url(#${g})`} fontSize="17" fontWeight="600" fontFamily="monospace">@Resource</text>
                <circle cx="250" cy="116" r="3.5" fill={`url(#${g})`}>
                    <animate attributeName="opacity" values="0.85;1;0.85" dur="2.5s" begin="0.4s" repeatCount="indefinite" />
                </circle>

                <rect x="52" y="156" width="216" height="44" rx="10" fill="none" stroke={white} strokeWidth={stroke.main} />
                <text x="72" y="184" fill={`url(#${g})`} fontSize="17" fontWeight="600" fontFamily="monospace">@Prompt</text>
                <circle cx="250" cy="176" r="3.5" fill={`url(#${g})`}>
                    <animate attributeName="opacity" values="0.85;1;0.85" dur="2.5s" begin="0.8s" repeatCount="indefinite" />
                </circle>

                <text x="160" y="228" textAnchor="middle" fill={whiteMuted} fontSize="10" fontFamily="monospace">TypeScript</text>
            </svg>
        </div>
    );
}

export function AuthVisual() {
    const g = 'brandBlue-auth';
    return (
        <div className="w-full h-full bg-black flex items-center justify-center">
            <svg viewBox="0 0 320 240" className="w-full h-full" fill="none">
                <Defs id={g} />
                <path d="M160 26 L224 50 L224 120 Q224 172 160 196 Q96 172 96 120 L96 50 Z"
                    fill="none" stroke={`url(#${g})`} strokeWidth={stroke.accent} />

                <rect x="149" y="90" width="22" height="18" rx="4" fill="none" stroke={`url(#${g})`} strokeWidth={stroke.accent} />
                <path d="M154 90 L154 82 Q154 75 160 75 Q166 75 166 82 L166 90" fill="none" stroke={`url(#${g})`} strokeWidth={stroke.accent} strokeLinecap="round" />
                <circle cx="160" cy="101" r="2.5" fill={`url(#${g})`}>
                    <animate attributeName="opacity" values="0.9;1;0.9" dur="2.5s" repeatCount="indefinite" />
                </circle>

                <text x="44" y="72" fill={white} fontSize="13" fontWeight="600" fontFamily="monospace">JWT</text>
                <text x="44" y="120" fill={white} fontSize="13" fontWeight="600" fontFamily="monospace">OAuth</text>
                <text x="44" y="168" fill={white} fontSize="13" fontWeight="600" fontFamily="monospace">API Key</text>

                <line x1="76" y1="68" x2="96" y2="92" stroke={white} strokeWidth={stroke.thin} opacity="0.65">
                    <animate attributeName="opacity" values="0.45;0.75;0.45" dur="3s" repeatCount="indefinite" />
                </line>
                <line x1="76" y1="116" x2="96" y2="108" stroke={white} strokeWidth={stroke.thin} opacity="0.65">
                    <animate attributeName="opacity" values="0.45;0.75;0.45" dur="3s" begin="0.5s" repeatCount="indefinite" />
                </line>
                <line x1="76" y1="164" x2="96" y2="138" stroke={white} strokeWidth={stroke.thin} opacity="0.65">
                    <animate attributeName="opacity" values="0.45;0.75;0.45" dur="3s" begin="1s" repeatCount="indefinite" />
                </line>

                <text x="252" y="72" textAnchor="middle" fill={white} fontSize="11" fontFamily="monospace">Guard</text>
                <text x="252" y="120" textAnchor="middle" fill={white} fontSize="11" fontFamily="monospace">Pipe</text>
                <text x="252" y="168" textAnchor="middle" fill={white} fontSize="11" fontFamily="monospace">Filter</text>

                <line x1="224" y1="92" x2="244" y2="68" stroke={white} strokeWidth={stroke.thin} opacity="0.65">
                    <animate attributeName="opacity" values="0.45;0.75;0.45" dur="3s" repeatCount="indefinite" />
                </line>
                <line x1="224" y1="108" x2="244" y2="116" stroke={white} strokeWidth={stroke.thin} opacity="0.65">
                    <animate attributeName="opacity" values="0.45;0.75;0.45" dur="3s" begin="0.5s" repeatCount="indefinite" />
                </line>
                <line x1="224" y1="138" x2="244" y2="164" stroke={white} strokeWidth={stroke.thin} opacity="0.65">
                    <animate attributeName="opacity" values="0.45;0.75;0.45" dur="3s" begin="1s" repeatCount="indefinite" />
                </line>

                <text x="160" y="224" textAnchor="middle" fill={whiteMuted} fontSize="9" fontFamily="sans-serif">Compliant</text>
            </svg>
        </div>
    );
}

export function StudioVisual() {
    const g = 'brandBlue-studio';
    return (
        <div className="w-full h-full bg-black flex items-center justify-center">
            <svg viewBox="0 0 320 240" className="w-full h-full" fill="none">
                <Defs id={g} />
                <rect x="100" y="28" width="120" height="52" rx="12" fill="none" stroke={`url(#${g})`} strokeWidth={stroke.accent} />
                <text x="160" y="52" textAnchor="middle" fill={`url(#${g})`} fontSize="11" fontWeight="500" fontFamily="monospace">AGENT</text>
                <text x="160" y="72" textAnchor="middle" fill={white} fontSize="14" fontWeight="600" fontFamily="sans-serif">MCP Server</text>

                <rect x="20" y="148" width="84" height="44" rx="10" fill="none" stroke={white} strokeWidth={stroke.main} />
                <text x="62" y="176" textAnchor="middle" fill={white} fontSize="13" fontWeight="500" fontFamily="monospace">get_data</text>

                <rect x="118" y="148" width="84" height="44" rx="10" fill="none" stroke={white} strokeWidth={stroke.main} />
                <text x="160" y="176" textAnchor="middle" fill={white} fontSize="13" fontWeight="500" fontFamily="monospace">run_query</text>

                <rect x="216" y="148" width="84" height="44" rx="10" fill="none" stroke={white} strokeWidth={stroke.main} />
                <text x="258" y="176" textAnchor="middle" fill={white} fontSize="13" fontWeight="500" fontFamily="monospace">send_msg</text>

                <line x1="130" y1="80" x2="62" y2="148" stroke={white} strokeWidth={stroke.thin} opacity="0.6" strokeDasharray="5 5">
                    <animate attributeName="stroke-dashoffset" from="10" to="0" dur="4s" repeatCount="indefinite" />
                </line>
                <line x1="160" y1="80" x2="160" y2="148" stroke={white} strokeWidth={stroke.thin} opacity="0.6" strokeDasharray="5 5">
                    <animate attributeName="stroke-dashoffset" from="10" to="0" dur="4s" begin="0.3s" repeatCount="indefinite" />
                </line>
                <line x1="190" y1="80" x2="258" y2="148" stroke={white} strokeWidth={stroke.thin} opacity="0.6" strokeDasharray="5 5">
                    <animate attributeName="stroke-dashoffset" from="10" to="0" dur="4s" begin="0.6s" repeatCount="indefinite" />
                </line>

                <circle cx="62" cy="144" r="2.5" fill={white}>
                    <animate attributeName="opacity" values="0.7;1;0.7" dur="2.5s" repeatCount="indefinite" />
                </circle>
                <circle cx="160" cy="144" r="2.5" fill={white}>
                    <animate attributeName="opacity" values="0.7;1;0.7" dur="2.5s" begin="0.3s" repeatCount="indefinite" />
                </circle>
                <circle cx="258" cy="144" r="2.5" fill={white}>
                    <animate attributeName="opacity" values="0.7;1;0.7" dur="2.5s" begin="0.6s" repeatCount="indefinite" />
                </circle>

                <text x="160" y="218" textAnchor="middle" fill={whiteMuted} fontSize="10" fontFamily="sans-serif">Ops Canvas</text>
            </svg>
        </div>
    );
}

export function ChatVisual() {
    const g = 'brandBlue-chat';
    return (
        <div className="w-full h-full bg-black flex items-center justify-center">
            <svg viewBox="0 0 320 240" className="w-full h-full" fill="none">
                <Defs id={g} />
                <rect x="48" y="26" width="224" height="34" rx="12" fill="none" stroke={white} strokeWidth={stroke.thin} />
                <text x="68" y="50" fill={`url(#${g})`} fontSize="13" fontWeight="700" fontFamily="sans-serif">N</text>
                <text x="94" y="49" fill={white} fontSize="12" fontWeight="600" fontFamily="sans-serif">Your Brand</text>
                <circle cx="224" cy="42" r="4" fill={`url(#${g})`}>
                    <animate attributeName="opacity" values="0.85;1;0.85" dur="2.5s" repeatCount="indefinite" />
                </circle>
                <circle cx="244" cy="42" r="4" fill={white} opacity="0.65" />
                <circle cx="264" cy="42" r="4" fill={white} opacity="0.65" />

                <rect x="128" y="78" width="144" height="34" rx="12" fill="none" stroke={white} strokeWidth={stroke.thin} />
                <text x="148" y="100" fill={white} fontSize="10" fontFamily="sans-serif">Show quarterly revenue</text>

                <rect x="48" y="126" width="184" height="34" rx="12" fill="none" stroke={white} strokeWidth={stroke.thin} />
                <text x="68" y="149" fill={white} fontSize="10" fontFamily="sans-serif">Revenue is up 23% in Q4.</text>

                <rect x="48" y="174" width="184" height="46" rx="10" fill="none" stroke={`url(#${g})`} strokeWidth={stroke.thin} />
                <rect x="66" y="196" width="18" height="14" rx="4" fill={`url(#${g})`} opacity="0.85">
                    <animate attributeName="opacity" values="0.7;0.9;0.7" dur="2.5s" repeatCount="indefinite" />
                </rect>
                <rect x="92" y="190" width="18" height="20" rx="4" fill={`url(#${g})`} opacity="0.9">
                    <animate attributeName="opacity" values="0.75;1;0.75" dur="2.5s" begin="0.3s" repeatCount="indefinite" />
                </rect>
                <rect x="118" y="184" width="18" height="26" rx="4" fill={`url(#${g})`} opacity="0.95">
                    <animate attributeName="opacity" values="0.8;1;0.8" dur="2.5s" begin="0.6s" repeatCount="indefinite" />
                </rect>
                <rect x="144" y="176" width="18" height="34" rx="4" fill={`url(#${g})`}>
                    <animate attributeName="opacity" values="0.9;1;0.9" dur="2.5s" begin="0.9s" repeatCount="indefinite" />
                </rect>
                <text x="192" y="204" fill={whiteMuted} fontSize="8" fontFamily="sans-serif">Q1  Q2  Q3  Q4</text>
            </svg>
        </div>
    );
}

export function CloudVisual() {
    const g = 'brandBlue-cloud';
    // Text sizes reduced ~30% for spacious fit: 16→11, 10→7, 22→15
    return (
        <div className="w-full h-full bg-black flex items-center justify-center">
            <svg viewBox="0 0 320 240" className="w-full h-full" fill="none">
                <Defs id={g} />
                <rect x="28" y="52" width="76" height="68" rx="12" fill="none" stroke={white} strokeWidth={stroke.thin} />
                <text x="66" y="82" textAnchor="middle" fill={white} fontSize="11" fontWeight="600" fontFamily="monospace">git push</text>
                <text x="66" y="98" textAnchor="middle" fill={whiteMuted} fontSize="7" fontFamily="sans-serif">Source</text>

                <rect x="120" y="52" width="80" height="68" rx="12" fill="none" stroke={`url(#${g})`} strokeWidth={stroke.main} />
                <text x="160" y="82" textAnchor="middle" fill={`url(#${g})`} fontSize="11" fontWeight="600" fontFamily="monospace">Build</text>
                <text x="160" y="98" textAnchor="middle" fill={whiteMuted} fontSize="7" fontFamily="sans-serif">Container</text>

                <rect x="216" y="52" width="76" height="68" rx="12" fill="none" stroke={`url(#${g})`} strokeWidth={stroke.main} />
                <text x="254" y="82" textAnchor="middle" fill={`url(#${g})`} fontSize="11" fontWeight="600" fontFamily="monospace">Live</text>
                <text x="254" y="98" textAnchor="middle" fill={whiteMuted} fontSize="7" fontFamily="sans-serif">Edge</text>

                <line x1="104" y1="88" x2="118" y2="88" stroke={white} strokeWidth={stroke.thin} opacity="0.7">
                    <animate attributeName="opacity" values="0.5;0.85;0.5" dur="2.5s" repeatCount="indefinite" />
                </line>
                <polygon points="116,84 123,88 116,92" fill={white} opacity="0.9" />
                <line x1="200" y1="88" x2="214" y2="88" stroke={white} strokeWidth={stroke.thin} opacity="0.7">
                    <animate attributeName="opacity" values="0.5;0.85;0.5" dur="2.5s" begin="0.5s" repeatCount="indefinite" />
                </line>
                <polygon points="212,84 219,88 212,92" fill={white} opacity="0.9" />

                <text x="66" y="164" textAnchor="middle" fill={`url(#${g})`} fontSize="15" fontWeight="700" fontFamily="monospace">&lt;2s</text>
                <text x="66" y="182" textAnchor="middle" fill={whiteMuted} fontSize="7" fontFamily="sans-serif">Boot</text>

                <text x="160" y="164" textAnchor="middle" fill={`url(#${g})`} fontSize="15" fontWeight="700" fontFamily="monospace">0→∞</text>
                <text x="160" y="182" textAnchor="middle" fill={whiteMuted} fontSize="7" fontFamily="sans-serif">Scale</text>

                <text x="254" y="164" textAnchor="middle" fill={`url(#${g})`} fontSize="15" fontWeight="700" fontFamily="monospace">SSL</text>
                <text x="254" y="182" textAnchor="middle" fill={whiteMuted} fontSize="7" fontFamily="sans-serif">Certs</text>
            </svg>
        </div>
    );
}

export function WidgetsVisual() {
    const g = 'brandBlue-widgets';
    return (
        <div className="w-full h-full bg-black flex items-center justify-center">
            <svg viewBox="0 0 320 240" className="w-full h-full" fill="none">
                <Defs id={g} />
                <rect x="44" y="22" width="232" height="36" rx="12" fill="none" stroke={white} strokeWidth={stroke.thin} />
                <text x="64" y="45" fill={white} fontSize="11" fontFamily="sans-serif">Show me the sales dashboard</text>

                <rect x="44" y="72" width="108" height="140" rx="12" fill="none" stroke={`url(#${g})`} strokeWidth={stroke.main} />
                <text x="58" y="95" fill={`url(#${g})`} fontSize="11" fontWeight="600" fontFamily="sans-serif">Revenue</text>
                <rect x="58" y="164" width="18" height="30" rx="4" fill={`url(#${g})`} opacity="0.6">
                    <animate attributeName="opacity" values="0.45;0.7;0.45" dur="2.5s" repeatCount="indefinite" />
                </rect>
                <rect x="84" y="150" width="18" height="44" rx="4" fill={`url(#${g})`} opacity="0.8">
                    <animate attributeName="opacity" values="0.65;0.95;0.65" dur="2.5s" begin="0.3s" repeatCount="indefinite" />
                </rect>
                <rect x="110" y="134" width="18" height="60" rx="4" fill={`url(#${g})`}>
                    <animate attributeName="opacity" values="0.85;1;0.85" dur="2.5s" begin="0.6s" repeatCount="indefinite" />
                </rect>
                <text x="66" y="208" textAnchor="middle" fill={whiteMuted} fontSize="8" fontFamily="sans-serif">Q1</text>
                <text x="92" y="208" textAnchor="middle" fill={whiteMuted} fontSize="8" fontFamily="sans-serif">Q2</text>
                <text x="118" y="208" textAnchor="middle" fill={whiteMuted} fontSize="8" fontFamily="sans-serif">Q3</text>
                <text x="92" y="220" textAnchor="middle" fill={whiteMuted} fontSize="8" fontFamily="sans-serif">Q4</text>

                <rect x="164" y="72" width="108" height="140" rx="12" fill="none" stroke={white} strokeWidth={stroke.main} />
                <text x="180" y="95" fill={white} fontSize="11" fontWeight="600" fontFamily="sans-serif">Action</text>
                <rect x="180" y="108" width="76" height="22" rx="8" fill="none" stroke={white} strokeWidth={stroke.hair} />
                <text x="190" y="123" fill={whiteMuted} fontSize="9" fontFamily="sans-serif">Customer</text>
                <rect x="180" y="138" width="76" height="22" rx="8" fill="none" stroke={white} strokeWidth={stroke.hair} />
                <text x="190" y="153" fill={whiteMuted} fontSize="9" fontFamily="sans-serif">Amount</text>
                <rect x="180" y="174" width="76" height="26" rx="13" fill="none" stroke={white} strokeWidth={stroke.main} />
                <text x="218" y="191" textAnchor="middle" fill={white} fontSize="10" fontWeight="500" fontFamily="sans-serif">Submit</text>

                <text x="160" y="230" textAnchor="middle" fill={whiteMuted} fontSize="8" fontFamily="sans-serif">React widgets in AI chat</text>
            </svg>
        </div>
    );
}
