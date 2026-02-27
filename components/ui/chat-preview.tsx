"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send } from "lucide-react";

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
    { left: 22, xStart: 20, xEnd: -50, dur: 7.8 },
    { left: 50, xStart: -50, xEnd: 80, dur: 5.9 },
    { left: 38, xStart: 70, xEnd: -20, dur: 6.4 },
    { left: 82, xStart: -90, xEnd: 60, dur: 7.2 },
    { left: 15, xStart: 30, xEnd: -40, dur: 5.6 },
    { left: 60, xStart: -20, xEnd: 90, dur: 6.9 },
    { left: 42, xStart: 50, xEnd: -70, dur: 7.0 },
    { left: 75, xStart: -60, xEnd: 20, dur: 5.3 },
    { left: 18, xStart: 80, xEnd: -30, dur: 6.6 },
    { left: 88, xStart: -40, xEnd: 50, dur: 7.4 },
];

export default function ChatPreview() {
    const [messages, setMessages] = useState<{ sender: "ai" | "user"; text: string }[]>([
        { sender: "ai", text: "Hey, welcome to NitroStack! How can I help you today?" },
    ]);
    const [input, setInput] = useState("");
    const [isTyping, setIsTyping] = useState(false);

    const handleSend = () => {
        const trimmed = input.trim();
        if (!trimmed) return;
        setMessages((prev) => [...prev, { sender: "user", text: trimmed }]);
        setInput("");
        setIsTyping(true);

        setTimeout(() => {
            setMessages((prev) => [
                ...prev,
                { sender: "ai", text: "If you'd like to connect your MCP apps, you can install NitroStudio to visually test and debug them, or create a new server and deploy it to NitroCloud in one click!" },
            ]);
            setIsTyping(false);
        }, 1200);
    };

    return (
        <div className="relative w-full h-full overflow-hidden p-[2px]">
            {/* Animated outer border */}
            <motion.div
                className="absolute inset-0 rounded-2xl border-2 border-white/20"
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            />

            {/* Inner card */}
            <div className="relative flex flex-col w-full h-full rounded-xl border border-white/10 overflow-hidden bg-black/90 backdrop-blur-xl">
                {/* Animated background */}
                <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-gray-800 via-black to-gray-900"
                    animate={{ backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"] }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    style={{ backgroundSize: "200% 200%" }}
                />

                {/* Floating particles */}
                {PARTICLES.map((p, i) => (
                    <motion.div
                        key={i}
                        className="absolute w-1 h-1 rounded-full bg-white/10"
                        animate={{
                            y: ["0%", "-140%"],
                            x: [p.xStart, p.xEnd],
                            opacity: [0, 1, 0],
                        }}
                        transition={{
                            duration: p.dur,
                            repeat: Infinity,
                            delay: i * 0.5,
                            ease: "easeInOut",
                        }}
                        style={{ left: `${p.left}%`, bottom: "-10%" }}
                    />
                ))}

                {/* Header */}
                <div className="px-4 py-3 border-b border-white/10 relative z-10 flex items-center gap-2">
                    <div className="size-2 rounded-full bg-[#187CF4] animate-pulse" />
                    <h2 className="text-sm font-semibold text-white">NitroChat</h2>
                    <span className="text-[10px] text-white/30 ml-auto font-mono">White-Label</span>
                </div>

                {/* Messages */}
                <div className="flex-1 px-4 py-3 overflow-y-auto space-y-3 text-sm flex flex-col relative z-10">
                    {messages.map((msg, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4 }}
                            className={`px-3 py-2 rounded-xl max-w-[80%] ${
                                msg.sender === "ai"
                                    ? "bg-black text-white self-start border border-white/[0.06]"
                                    : "bg-[#187CF4]/30 text-white font-semibold self-end shadow-md backdrop-blur-md"
                            }`}
                        >
                            {msg.text}
                        </motion.div>
                    ))}

                    {isTyping && (
                        <motion.div
                            className="flex items-center gap-1 px-3 py-2 rounded-xl max-w-[30%] bg-black border border-white/[0.06] self-start"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: [0, 1, 0.6, 1] }}
                            transition={{ repeat: Infinity, duration: 1.2 }}
                        >
                            <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                            <span className="w-2 h-2 rounded-full bg-white animate-pulse delay-200" />
                            <span className="w-2 h-2 rounded-full bg-white animate-pulse delay-400" />
                        </motion.div>
                    )}
                </div>

                {/* Input */}
                <div className="flex items-center gap-2 p-3 border-t border-white/10 relative z-10">
                    <input
                        className="flex-1 px-3 py-2 text-sm bg-black/50 rounded-lg border border-white/10 text-white placeholder:text-white/30 focus:outline-none focus:ring-1 focus:ring-[#187CF4]/50"
                        placeholder="Type a message..."
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && handleSend()}
                    />
                    <button
                        onClick={handleSend}
                        className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
                    >
                        <Send className="w-4 h-4 text-white" />
                    </button>
                </div>
            </div>
        </div>
    );
}
