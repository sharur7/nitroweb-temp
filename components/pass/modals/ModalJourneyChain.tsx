'use client';

import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import type { LucideIcon } from 'lucide-react';
import { Link2, Mail, Monitor, Smartphone, Terminal, Users } from 'lucide-react';
import { useEffect, useId, useRef, useState } from 'react';
import { EASE_OUT_EXPO, SPRING_MAGNETIC } from '@/components/creator-pass/motion-primitives';
import { cn } from '@/lib/utils';
import type { JourneyIconId, JourneyStep } from './ModalJourneyFlow';

const JOURNEY_ICONS: Record<JourneyIconId, LucideIcon> = {
  mobile: Smartphone,
  mail: Mail,
  desktop: Monitor,
  share: Link2,
  users: Users,
  build: Terminal,
};

function JourneyTokensIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden>
      <ellipse cx="12" cy="17" rx="7.5" ry="2.75" stroke="currentColor" strokeWidth="2" />
      <path
        d="M4.5 13.5c0-2.07 3.36-3.75 7.5-3.75s7.5 1.68 7.5 3.75"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M4.5 10c0-2.07 3.36-3.75 7.5-3.75s7.5 1.68 7.5 3.75"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M4.5 6.5c0-2.07 3.36-3.75 7.5-3.75s7.5 1.68 7.5 3.75"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path d="M12 3v3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

const VIEW_W = 300;
const TRACK_Y = 28;
const NODE_X = [46, 150, 254] as const;
const CURVE_CTRL = { x: 150, y: TRACK_Y + 10 } as const;

function pointOnCurve(t: number) {
  const tClamped = Math.min(1, Math.max(0, t));
  const x0 = NODE_X[0];
  const x2 = NODE_X[2];
  const { x: cx, y: cy } = CURVE_CTRL;
  const x =
    (1 - tClamped) * (1 - tClamped) * x0 +
    2 * (1 - tClamped) * tClamped * cx +
    tClamped * tClamped * x2;
  const y =
    (1 - tClamped) * (1 - tClamped) * TRACK_Y +
    2 * (1 - tClamped) * tClamped * cy +
    tClamped * tClamped * TRACK_Y;
  return { x, y };
}

const CURVE_PATH = `M ${NODE_X[0]} ${TRACK_Y} Q ${CURVE_CTRL.x} ${CURVE_CTRL.y} ${NODE_X[2]} ${TRACK_Y}`;

const TRAIL_OFFSETS = [0.07, 0.14, 0.22] as const;

function FlowTrail({
  flowT,
  offset,
  size,
  opacity,
}: {
  flowT: ReturnType<typeof useSpring<number>>;
  offset: number;
  size: number;
  opacity: number;
}) {
  const trailT = useTransform(flowT, (t) => Math.max(0, t - offset));
  const tx = useTransform(trailT, (t) => pointOnCurve(t).x);
  const ty = useTransform(trailT, (t) => pointOnCurve(t).y);

  return <motion.circle r={size} fill="#9BD0FF" style={{ cx: tx, cy: ty, opacity }} />;
}

function FlowSpine({
  flowT,
  focusIndex,
  reduce,
  gradientId,
}: {
  flowT: ReturnType<typeof useSpring<number>>;
  focusIndex: number;
  reduce: boolean;
  gradientId: string;
}) {
  const headX = useTransform(flowT, (t) => pointOnCurve(t).x);
  const headY = useTransform(flowT, (t) => pointOnCurve(t).y);

  return (
    <svg
      viewBox={`0 0 ${VIEW_W} 60`}
      className="pointer-events-none absolute inset-x-0 top-0 h-[3.75rem] w-full"
      aria-hidden
    >
      <defs>
        <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#05A3FD" stopOpacity="0.2" />
          <stop offset="50%" stopColor="#05A3FD" stopOpacity="1" />
          <stop offset="100%" stopColor="#9BD0FF" stopOpacity="0.9" />
        </linearGradient>
        <linearGradient id={`${gradientId}-track`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="rgba(255,255,255,0.14)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0.04)" />
        </linearGradient>
        <filter id={`${gradientId}-glow`} x="-30%" y="-300%" width="160%" height="700%">
          <feGaussianBlur stdDeviation="2.2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Track bed — depth under the line */}
      <path
        d={CURVE_PATH}
        fill="none"
        stroke={`url(#${gradientId}-track)`}
        strokeWidth="5"
        strokeLinecap="round"
        opacity="0.35"
      />
      <path
        d={CURVE_PATH}
        fill="none"
        stroke="rgba(255,255,255,0.07)"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Socket nodes along the curve */}
      {NODE_X.map((x, i) => (
        <g key={x}>
          <circle
            cx={x}
            cy={TRACK_Y + (i === 1 ? 5 : 0)}
            r="5"
            fill="#06070A"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="1"
          />
          <motion.circle
            cx={x}
            cy={TRACK_Y + (i === 1 ? 5 : 0)}
            r="3"
            fill="#05A3FD"
            initial={false}
            animate={{
              opacity: i <= focusIndex ? 0.85 : 0.12,
              scale: focusIndex === i ? 1.35 : 1,
            }}
            transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
          />
        </g>
      ))}

      <motion.path
        d={CURVE_PATH}
        fill="none"
        stroke={`url(#${gradientId})`}
        strokeWidth="2.5"
        strokeLinecap="round"
        pathLength={1}
        style={{ pathLength: flowT }}
        filter={`url(#${gradientId}-glow)`}
      />

      {!reduce && (
        <>
          <motion.path
            d={CURVE_PATH}
            fill="none"
            stroke="rgba(155,208,255,0.4)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="5 16"
            pathLength={1}
            style={{ pathLength: flowT }}
            animate={{ strokeDashoffset: [0, -21] }}
            transition={{ duration: 0.95, repeat: Infinity, ease: 'linear' }}
          />

          {TRAIL_OFFSETS.map((offset, i) => (
            <FlowTrail
              key={offset}
              flowT={flowT}
              offset={offset}
              size={3 - i * 0.6}
              opacity={0.55 - i * 0.15}
            />
          ))}

          <motion.circle
            r="4"
            fill="#9BD0FF"
            style={{ cx: headX, cy: headY }}
            filter={`url(#${gradientId}-glow)`}
          />
          <motion.circle r="2.25" fill="#fff" style={{ cx: headX, cy: headY }} />
          <motion.circle
            r="9"
            fill="none"
            stroke="#05A3FD"
            strokeWidth="1"
            style={{ cx: headX, cy: headY, opacity: 0.35 }}
            animate={{ r: [6, 14], opacity: [0.45, 0] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: 'easeOut' }}
          />
        </>
      )}
    </svg>
  );
}

function ChainNode({
  step,
  index,
  focusIndex,
  reachedIndex,
  handoffIndex,
  onSelect,
  onHover,
}: {
  step: JourneyStep;
  index: number;
  focusIndex: number;
  reachedIndex: number;
  handoffIndex: number | null;
  onSelect: (index: number) => void;
  onHover: (index: number | null) => void;
}) {
  const Icon = step.icon === 'tokens' ? JourneyTokensIcon : JOURNEY_ICONS[step.icon];
  const isTokens = step.icon === 'tokens';
  const focused = focusIndex === index;
  const reached = index <= reachedIndex;
  const incoming = handoffIndex === index;
  const reduce = useReducedMotion();

  return (
    <motion.button
      type="button"
      onClick={() => onSelect(index)}
      onPointerEnter={() => onHover(index)}
      onPointerLeave={() => onHover(null)}
      onFocus={() => onHover(index)}
      onBlur={() => onHover(null)}
      className="group relative z-[2] flex flex-col items-center gap-3 border-none bg-transparent p-0 focus:outline-none"
      aria-label={`${step.label}: ${step.hint}`}
      aria-pressed={reachedIndex === index}
      whileTap={{ scale: 0.96 }}
      animate={{ y: focused ? -4 : reached ? -1 : 0 }}
      transition={{ duration: 0.48, ease: EASE_OUT_EXPO }}
    >
      <motion.span
        className="relative flex h-[50px] w-[50px] items-center justify-center"
        animate={
          focused && !reduce
            ? { scale: [1, 0.93, 1.06, 1] }
            : incoming && !reduce
              ? { scale: [1, 1.08, 1] }
              : { scale: 1 }
        }
        transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
      >
        {/* Ground shadow */}
        <span
          aria-hidden
          className={cn(
            'absolute -bottom-1.5 left-1/2 h-2 w-10 -translate-x-1/2 rounded-[100%] blur-[3px] transition-opacity duration-500',
            focused ? 'bg-[#05A3FD]/35 opacity-100' : 'bg-black/50 opacity-70',
          )}
        />

        {focused && (
          <motion.span
            layoutId="journey-node-halo"
            className="absolute -inset-1.5 rounded-[18px] border border-[#05A3FD]/40 bg-[#05A3FD]/[0.08]"
            transition={SPRING_MAGNETIC}
            aria-hidden
          />
        )}

        {/* Outer bezel */}
        <span
          aria-hidden
          className={cn(
            'absolute inset-0 rounded-[15px] border transition-colors duration-500',
            focused ? 'border-white/20' : reached ? 'border-[#05A3FD]/25' : 'border-white/[0.07]',
          )}
        />

        <motion.span
          className={cn(
            'relative flex h-[46px] w-[46px] items-center justify-center overflow-hidden rounded-[14px] border',
            focused
              ? 'border-white bg-white'
              : reached
                ? 'border-[#05A3FD]/35 bg-gradient-to-b from-[#11161F] via-[#0D1016] to-[#08090D]'
                : 'border-white/10 bg-gradient-to-b from-[#141820] via-[#0E1016] to-[#07080B]',
          )}
          style={{
            boxShadow: focused
              ? 'inset 0 1px 0 rgba(255,255,255,0.45), inset 0 -2px 4px rgba(0,0,0,0.06), 0 16px 32px -14px rgba(5,163,253,0.5)'
              : reached
                ? 'inset 0 1px 0 rgba(255,255,255,0.1), inset 0 -3px 8px rgba(0,0,0,0.35), 0 10px 24px -16px rgba(5,163,253,0.2)'
                : 'inset 0 1px 0 rgba(255,255,255,0.06), inset 0 -4px 10px rgba(0,0,0,0.45), 0 6px 16px -12px rgba(0,0,0,0.55)',
          }}
        >
          {/* Top highlight */}
          <span
            aria-hidden
            className="pointer-events-none absolute inset-x-2.5 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
          />
          {/* Inner vignette */}
          {!focused && (
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(5,163,253,0.08),transparent_68%)]"
            />
          )}
          {/* Bottom depth */}
          <span
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[45%] rounded-b-[14px] bg-gradient-to-t from-black/30 to-transparent"
          />

          {incoming && !reduce && (
            <motion.span
              className="pointer-events-none absolute inset-0 rounded-[14px] bg-[#05A3FD]/20"
              initial={{ opacity: 0.7 }}
              animate={{ opacity: 0 }}
              transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
              aria-hidden
            />
          )}

          <motion.span
            className="relative z-[1]"
            animate={{ scale: focused ? 1 : reached ? 0.97 : 0.9 }}
            transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
          >
            <Icon
              className={cn(
                isTokens ? 'h-[22px] w-[22px]' : 'h-[19px] w-[19px]',
                focused ? 'text-[#06070A]' : reached ? 'text-[#05A3FD]' : 'text-white/38 group-hover:text-white/58',
              )}
              strokeWidth={isTokens ? undefined : 2}
              aria-hidden
            />
          </motion.span>
        </motion.span>
      </motion.span>

      <motion.span
        className={cn(
          'font-poppins text-[11px] font-semibold leading-none tracking-[0.03em]',
          focused ? 'text-white' : reached ? 'text-white/60' : 'text-white/30 group-hover:text-white/46',
        )}
        animate={{ y: focused ? 0 : 1, opacity: focused ? 1 : reached ? 0.82 : 0.65 }}
        transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
      >
        {step.label}
      </motion.span>
    </motion.button>
  );
}

export default function ModalJourneyChain({ steps }: { steps: JourneyStep[] }) {
  const reduce = useReducedMotion();
  const gradientId = useId().replace(/:/g, '');
  const [committed, setCommitted] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const [userTouched, setUserTouched] = useState(false);
  const [handoffIndex, setHandoffIndex] = useState<number | null>(null);
  const prevFocus = useRef(0);

  const focusIndex = hovered ?? committed;
  const maxIndex = Math.max(steps.length - 1, 1);
  const targetT = focusIndex / maxIndex;

  const flowT = useSpring(targetT, {
    stiffness: reduce ? 480 : 130,
    damping: reduce ? 42 : 19,
    mass: 0.75,
  });

  useEffect(() => {
    flowT.set(targetT);
  }, [flowT, targetT]);

  useEffect(() => {
    if (prevFocus.current === focusIndex) return;
    setHandoffIndex(focusIndex);
    const timer = window.setTimeout(() => setHandoffIndex(null), 680);
    prevFocus.current = focusIndex;
    return () => clearTimeout(timer);
  }, [focusIndex]);

  useEffect(() => {
    if (reduce || userTouched || steps.length < 2) return;

    const timers = steps.map((_, i) =>
      window.setTimeout(() => setCommitted(i), 700 + i * 1400),
    );

    return () => timers.forEach(clearTimeout);
  }, [reduce, steps, userTouched]);

  const handleSelect = (index: number) => {
    setUserTouched(true);
    setHovered(null);
    setCommitted(index);
  };

  return (
    <div className="px-6 pb-1 pt-2 sm:px-8 sm:pb-2 sm:pt-3">
      <div className="mx-auto w-full max-w-[21rem] pt-6 pb-5 sm:max-w-[23rem] sm:pt-7 sm:pb-6">
        <div className="relative px-1">
          <FlowSpine
            flowT={flowT}
            focusIndex={focusIndex}
            reduce={!!reduce}
            gradientId={gradientId}
          />

          <div className="relative grid grid-cols-3 items-start">
            {steps.map((step, i) => (
              <div key={step.label} className="flex justify-center">
                <ChainNode
                  step={step}
                  index={i}
                  focusIndex={focusIndex}
                  reachedIndex={committed}
                  handoffIndex={handoffIndex}
                  onSelect={handleSelect}
                  onHover={setHovered}
                />
              </div>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={focusIndex}
            role="status"
            initial={{ opacity: 0, y: 8, filter: 'blur(5px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -5, filter: 'blur(4px)' }}
            transition={{ duration: 0.42, ease: EASE_OUT_EXPO }}
            className="mt-7 min-h-[1.25rem] text-center font-poppins text-[12px] font-medium leading-relaxed text-white/48 sm:text-[13px]"
          >
            {steps[focusIndex]?.hint}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
}
