"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";

const PARTICLES = [
    { left: 12, xStart: 80, xEnd: -20, dur: 6.2 },
    { left: 28, xStart: -40, xEnd: 60, dur: 7.1 },
    { left: 45, xStart: 60, xEnd: -40, dur: 5.8 },
    { left: 63, xStart: -80, xEnd: 50, dur: 6.5 },
    { left: 78, xStart: 40, xEnd: -60, dur: 7.3 },
    { left: 91, xStart: -60, xEnd: 30, dur: 5.5 },
    { left: 8, xStart: 90, xEnd: -80, dur: 6.8 },
    { left: 35, xStart: -30, xEnd: 70, dur: 7.5 },
    { left: 55, xStart: 50, xEnd: -30, dur: 5.2 },
    { left: 70, xStart: -70, xEnd: 40, dur: 6.1 },
];

type Message = {
    sender: "ai" | "user";
    text: string;
    showFlights?: boolean;
};

const FULL_SEQUENCE: Message[] = [
    { sender: "ai", text: "Hi, welcome to Airline Chat! How can I help you today?" },
    { sender: "user", text: "Show me flights from LA to New York for today" },
    { sender: "ai", text: "Here are all flights from LA to New York:", showFlights: true },
];

const FLIGHTS = [
    { id: 1, time: "08:15 AM", flight: "AA-204", price: "$342", type: "Non-stop" },
    { id: 2, time: "11:30 AM", flight: "DL-452", price: "$289", type: "1 Stop" },
    { id: 3, time: "02:45 PM", flight: "UA-112", price: "$415", type: "Non-stop" },
    { id: 4, time: "05:10 PM", flight: "B6-891", price: "$275", type: "Non-stop" },
    { id: 5, time: "09:20 PM", flight: "AS-334", price: "$310", type: "1 Stop" },
];

// 9.66px × 1.15 = 11.109px
const HEADER_FONT_SIZE = "11.1px";
const POWERED_FONT_SIZE = "7.9px";

export default function ChatPreview() {
    const [messages, setMessages] = useState<Message[]>([]);
    const [isTyping, setIsTyping] = useState(false);
    const [isVisible, setIsVisible] = useState(false);

    const containerRef = useRef<HTMLDivElement>(null);
    const cancelRef = useRef(false);
    const runningRef = useRef(false);

    /* ── Intersection Observer: start / stop based on viewport visibility ── */
    useEffect(() => {
        const el = containerRef.current;
        if (!el) return;

        const observer = new IntersectionObserver(
            ([entry]) => setIsVisible(entry.isIntersecting),
            { threshold: 0.3 }   // trigger when 30 % of the card is visible
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    /* ── Chat animation loop , runs only while section is visible ── */
    useEffect(() => {
        if (!isVisible) {
            // Section left viewport → cancel any running sequence
            cancelRef.current = true;
            runningRef.current = false;
            setMessages([]);
            setIsTyping(false);
            return;
        }

        if (runningRef.current) return;   // already running, don't double-start
        runningRef.current = true;
        cancelRef.current = false;

        const delay = (ms: number) =>
            new Promise<void>((resolve, reject) => {
                const id = setTimeout(() => {
                    if (cancelRef.current) reject(new Error("cancelled"));
                    else resolve();
                }, ms);
                // store so we could clear , not strictly needed with the flag
                return id;
            });

        const run = async () => {
            while (!cancelRef.current) {
                try {
                    setMessages([]);
                    setIsTyping(false);

                    await delay(600);
                    setMessages([FULL_SEQUENCE[0]]);

                    await delay(1400);
                    setMessages((p) => [...p, FULL_SEQUENCE[1]]);

                    await delay(1000);
                    setIsTyping(true);

                    await delay(1600);
                    setIsTyping(false);
                    setMessages((p) => [...p, FULL_SEQUENCE[2]]);

                    // pause showing the full result before restarting
                    await delay(14000);
                } catch {
                    break;   // cancelled
                }
            }
            runningRef.current = false;
        };

        run();

        return () => {
            cancelRef.current = true;
            runningRef.current = false;
        };
    }, [isVisible]);

    return (
        <div ref={containerRef} className="relative w-full h-full overflow-hidden p-[2px]">
            {/* Animated outer border */}
            <motion.div
                className="absolute inset-0 rounded-2xl border-2 border-[#187CF4]/20"
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            />

            {/* Inner card */}
            <div className="relative flex flex-col w-full h-full rounded-xl border border-border overflow-hidden bg-background/90 backdrop-blur-xl">
                {/* Animated background */}
                <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-gray-900 via-background to-gray-800"
                    animate={{ backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"] }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    style={{ backgroundSize: "200% 200%" }}
                />

                {/* Floating particles */}
                {PARTICLES.map((p, i) => (
                    <motion.div
                        key={i}
                        className="absolute w-1 h-1 rounded-full bg-muted/70"
                        animate={{ y: ["0%", "-140%"], x: [p.xStart, p.xEnd], opacity: [0, 1, 0] }}
                        transition={{ duration: p.dur, repeat: Infinity, delay: i * 0.5, ease: "easeInOut" }}
                        style={{ left: `${p.left}%`, bottom: "-10%" }}
                    />
                ))}

                {/* Header */}
                <div className="px-4 py-2 border-b border-border relative z-10 flex items-center gap-2 bg-background/40">
                    <div className="size-1.5 rounded-full bg-[#187CF4] animate-pulse" />
                    <h2 style={{ fontSize: HEADER_FONT_SIZE }} className="font-semibold text-foreground uppercase tracking-wider">
                        Airline Chat
                    </h2>
                    <span style={{ fontSize: POWERED_FONT_SIZE }} className="text-foreground/30 ml-auto font-mono">
                        powered by NitroStack
                    </span>
                </div>

                {/* Messages */}
                <div className="flex-1 px-4 py-4 overflow-y-auto space-y-3 text-sm flex flex-col relative z-10">
                    {messages.map((msg, i) => (
                        <motion.div
                            key={`${i}-${msg.sender}-${msg.text.slice(0, 8)}`}
                            initial={{ opacity: 0, y: 12, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            transition={{ duration: 0.35, ease: "easeOut" }}
                            className={`px-4 py-2.5 rounded-2xl shadow-sm ${msg.sender === "ai"
                                    ? "bg-muted/70 text-foreground/90 self-start border border-border backdrop-blur-sm rounded-tl-sm"
                                    : "bg-[#187CF4] text-foreground font-medium self-end rounded-tr-sm"
                                }`}
                            style={{ maxWidth: "85%" }}
                        >
                            {msg.text}

                            {/* Flight list , keyed to message data, not array index */}
                            {msg.showFlights && (
                                <div className="mt-3 space-y-2 overflow-y-auto max-h-[160px] pr-1">
                                    {FLIGHTS.map((f) => (
                                        <motion.div
                                            key={f.id}
                                            initial={{ opacity: 0, x: -8 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ duration: 0.3, delay: f.id * 0.08 }}
                                            className="p-2.5 bg-muted/70 rounded-xl border border-border flex items-center justify-between gap-3"
                                        >
                                            <div className="flex flex-col">
                                                <span className="text-xs font-bold text-foreground">{f.time}</span>
                                                <span className="text-[10px] text-foreground/40">{f.flight}</span>
                                            </div>
                                            <div className="text-right">
                                                <span className="text-xs font-bold text-[#187CF4]">{f.price}</span>
                                                <div className="text-[8px] text-foreground/30 uppercase tracking-wider">{f.type}</div>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            )}
                        </motion.div>
                    ))}

                    {isTyping && (
                        <motion.div
                            className="flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-muted/70 border border-border self-start rounded-tl-sm"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                        >
                            <div className="w-1.5 h-1.5 rounded-full bg-white/40 animate-bounce [animation-delay:-0.3s]" />
                            <div className="w-1.5 h-1.5 rounded-full bg-white/40 animate-bounce [animation-delay:-0.15s]" />
                            <div className="w-1.5 h-1.5 rounded-full bg-white/40 animate-bounce" />
                        </motion.div>
                    )}
                </div>

                {/* Input placeholder (visual only) */}
                <div className="p-3 border-t border-border relative z-10 bg-background/20 mt-auto">
                    <div className="w-full h-9 rounded-xl bg-muted/70 border border-border flex items-center px-4">
                        <span className="text-xs text-foreground/20 font-sans">NitroChat is active...</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
