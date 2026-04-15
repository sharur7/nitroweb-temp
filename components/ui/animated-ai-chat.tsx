"use client";

import { useEffect, useRef, useState } from "react";
import {
  SendIcon,
  Star,
  MapPin,
  Sparkles,
  Mic,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const SIGNAL_BLUE = "#187CF4";
const SKY_BLUE = "#05A3FD";

const TYPING_TEXT = "list of pizza outlets near me";

interface PizzaOutlet {
  name: string;
  image: string;
  price: string;
  rating: number;
  location: string;
  description: string;
}

const pizzaOutlets: PizzaOutlet[] = [
  {
    name: "Napoli Fire",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop",
    price: "$12–$28",
    rating: 4.8,
    location: "0.3 mi · Downtown",
    description: "Wood-fired Neapolitan pizza with San Marzano tomatoes and fresh mozzarella.",
  },
  {
    name: "Slice House",
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&h=300&fit=crop",
    price: "$8–$22",
    rating: 4.5,
    location: "0.7 mi · Midtown",
    description: "New York-style thin crust slices. Grab-and-go or dine in with craft beer.",
  },
  {
    name: "Crust & Co.",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=300&fit=crop",
    price: "$14–$32",
    rating: 4.9,
    location: "1.1 mi · Arts District",
    description: "Artisan sourdough crust, locally sourced toppings, and truffle-infused oils.",
  },
  {
    name: "Pizza Lab",
    image: "https://images.unsplash.com/photo-1588315029754-2dd089d39a1a?w=400&h=300&fit=crop",
    price: "$10–$26",
    rating: 4.6,
    location: "1.4 mi · Eastside",
    description: "Creative fusion pies , Korean BBQ, tikka masala, and more experimental flavors.",
  },
  {
    name: "Roma Brick Oven",
    image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=400&h=300&fit=crop",
    price: "$16–$35",
    rating: 4.7,
    location: "2.0 mi · Little Italy",
    description: "Family-run since 1987. Traditional Roman-style pizza al taglio.",
  },
];

function TypingDots() {
  return (
    <div className="flex items-center gap-1">
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="w-1.5 h-1.5 rounded-full"
          style={{ background: SKY_BLUE }}
          animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.1, 0.8] }}
          transition={{ duration: 1, repeat: Infinity, delay: i * 0.2, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className="w-3 h-3"
          fill={i < Math.floor(rating) ? "#F59E0B" : "transparent"}
          stroke={i < Math.floor(rating) ? "#F59E0B" : "#555"}
          strokeWidth={1.5}
        />
      ))}
      <span className="text-[10px] text-foreground/50 ml-1">{rating}</span>
    </div>
  );
}

export function AnimatedAIChat() {
  const [typedText, setTypedText] = useState("");
  const [phase, setPhase] = useState<"idle" | "typing" | "sent" | "thinking" | "responding" | "done">("idle");
  const [visibleCards, setVisibleCards] = useState(0);
  const [loopKey, setLoopKey] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setTypedText("");
    setVisibleCards(0);
    setPhase("idle");
    const startDelay = setTimeout(() => setPhase("typing"), 1200);
    return () => clearTimeout(startDelay);
  }, [loopKey]);

  useEffect(() => {
    if (phase !== "typing") return;

    let i = 0;
    const interval = setInterval(() => {
      if (i < TYPING_TEXT.length) {
        setTypedText(TYPING_TEXT.slice(0, i + 1));
        i++;
      } else {
        clearInterval(interval);
        setTimeout(() => setPhase("sent"), 400);
      }
    }, 55);
    return () => clearInterval(interval);
  }, [phase]);

  useEffect(() => {
    if (phase === "sent") {
      const t = setTimeout(() => setPhase("thinking"), 300);
      return () => clearTimeout(t);
    }
    if (phase === "thinking") {
      const t = setTimeout(() => setPhase("responding"), 1600);
      return () => clearTimeout(t);
    }
  }, [phase]);

  useEffect(() => {
    if (phase !== "responding") return;

    let count = 0;
    const interval = setInterval(() => {
      count++;
      setVisibleCards(count);
      if (count >= pizzaOutlets.length) {
        clearInterval(interval);
        setTimeout(() => setPhase("done"), 600);
      }
    }, 300);
    return () => clearInterval(interval);
  }, [phase]);

  useEffect(() => {
    if (phase !== "done") return;
    const t = setTimeout(() => setLoopKey((k) => k + 1), 3500);
    return () => clearTimeout(t);
  }, [phase]);

  const showMessage = phase === "typing" || phase === "sent" || phase === "thinking" || phase === "responding" || phase === "done";
  const showThinking = phase === "thinking";
  const showCards = phase === "responding" || phase === "done";

  return (
    <div className="w-full h-full flex flex-col rounded-2xl overflow-hidden border border-white/[0.08] bg-card/90 backdrop-blur-xl shadow-2xl">
      {/* Header bar , fixed height */}
      <div className="flex-none flex items-center gap-2 px-4 py-3 border-b border-white/[0.06] bg-white/[0.02]">
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
        </div>
        <div className="flex-1 flex justify-center">
          <span
            className="text-xs font-semibold tracking-wide"
            style={{ color: SKY_BLUE }}
          >
            NitroChat
          </span>
        </div>
        <div className="w-12" />
      </div>

      {/* Chat area , fixed layout, overflow clipped */}
      <div className="flex-1 overflow-hidden relative" key={loopKey}>
        <div className="absolute inset-0 p-4 flex flex-col gap-3">
          {/* User message */}
          <AnimatePresence>
            {showMessage && (
              <motion.div
                className="flex justify-end flex-none"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <div
                  className="max-w-[80%] px-3.5 py-2 rounded-2xl rounded-br-md text-sm text-foreground"
                  style={{ background: `linear-gradient(135deg, ${SIGNAL_BLUE}, ${SKY_BLUE})` }}
                >
                  {typedText}
                  {phase === "typing" && (
                    <motion.span
                      className="inline-block w-[2px] h-3.5 ml-0.5 align-middle"
                      style={{ background: "white" }}
                      animate={{ opacity: [1, 0, 1] }}
                      transition={{ duration: 0.8, repeat: Infinity }}
                    />
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* AI thinking indicator */}
          <AnimatePresence>
            {showThinking && (
              <motion.div
                className="flex justify-start flex-none"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-2xl rounded-bl-md bg-white/[0.05] border border-white/[0.06]">
                  <Sparkles className="w-3.5 h-3.5" style={{ color: SKY_BLUE }} />
                  <span className="text-xs text-foreground/50">Searching nearby</span>
                  <TypingDots />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* AI response with pizza cards */}
          <AnimatePresence>
            {showCards && (
              <motion.div
                className="flex justify-start flex-1 min-h-0"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <div className="w-full flex flex-col gap-2 min-h-0">
                  <div className="flex items-center gap-2 px-1 flex-none">
                    <Sparkles className="w-3.5 h-3.5" style={{ color: SKY_BLUE }} />
                    <span className="text-xs text-foreground/60">
                      Found {pizzaOutlets.length} pizza outlets near you
                    </span>
                  </div>

                  {/* Scrollable cards */}
                  <div
                    ref={scrollRef}
                    className="flex gap-2.5 overflow-x-auto pb-2 scrollbar-thin flex-none"
                    style={{ scrollbarColor: `${SIGNAL_BLUE}40 transparent` }}
                  >
                    {pizzaOutlets.slice(0, visibleCards).map((outlet, idx) => (
                      <motion.div
                        key={outlet.name}
                        className="flex-shrink-0 w-[160px] rounded-xl overflow-hidden border border-white/[0.06] bg-white/[0.03] select-none"
                        initial={{ opacity: 0, x: 20, scale: 0.95 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        transition={{ duration: 0.35, delay: idx * 0.06 }}
                      >
                        <div className="relative w-full h-[90px] overflow-hidden">
                          <img
                            src={outlet.image}
                            alt={outlet.name}
                            className="w-full h-full object-cover"
                            loading="eager"
                          />
                          <div className="absolute top-1.5 right-1.5 px-1.5 py-0.5 rounded-md text-[9px] font-bold text-foreground bg-background/60 backdrop-blur-sm">
                            {outlet.price}
                          </div>
                        </div>
                        <div className="p-2.5 space-y-1">
                          <h4 className="text-xs font-semibold text-foreground truncate">{outlet.name}</h4>
                          <StarRating rating={outlet.rating} />
                          <div className="flex items-center gap-1 text-[10px] text-foreground/40">
                            <MapPin className="w-2.5 h-2.5" />
                            <span className="truncate">{outlet.location}</span>
                          </div>
                          <p className="text-[10px] leading-tight text-foreground/30 line-clamp-2">{outlet.description}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom input bar , decorative, non-functional */}
      <div className="flex-none px-3 py-2.5 border-t border-white/[0.06]">
        <div className="flex items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.02] px-3 py-2 pointer-events-none select-none">
          <span className="flex-1 text-xs text-foreground/25 truncate">Type a message...</span>
          <Mic className="w-3.5 h-3.5 text-foreground/20 flex-none" />
          <div
            className="w-6 h-6 rounded-lg flex items-center justify-center flex-none"
            style={{ background: `linear-gradient(135deg, ${SIGNAL_BLUE}, ${SKY_BLUE})`, opacity: 0.4 }}
          >
            <SendIcon className="w-3 h-3 text-foreground" />
          </div>
        </div>
      </div>
    </div>
  );
}
