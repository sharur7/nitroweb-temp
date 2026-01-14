'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';

// Icons
const Icons = {
  GitHub: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  ),
  Menu: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  ),
  X: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  ),
  ArrowRight: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  ),
  Check: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  ),
  Download: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  ),
  Target: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="6" />
      <circle cx="12" cy="12" r="2" />
    </svg>
  ),
  Layers: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 2 7 12 12 22 7 12 2" />
      <polyline points="2 17 12 22 22 17" />
      <polyline points="2 12 12 17 22 12" />
    </svg>
  ),
  Mic: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
      <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
      <line x1="12" x2="12" y1="19" y2="22" />
    </svg>
  ),
  Activity: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
    </svg>
  ),
  FolderOpen: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2" />
    </svg>
  ),
  User: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  ),
  Users: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  ),
  Cpu: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <rect x="9" y="9" width="6" height="6" />
      <path d="M9 1v3" />
      <path d="M15 1v3" />
      <path d="M9 20v3" />
      <path d="M15 20v3" />
      <path d="M20 9h3" />
      <path d="M20 14h3" />
      <path d="M1 9h3" />
      <path d="M1 14h3" />
    </svg>
  ),
  Building: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="16" height="20" x="4" y="2" rx="2" ry="2" />
      <path d="M9 22v-4h6v4" />
      <path d="M8 6h.01" />
      <path d="M16 6h.01" />
      <path d="M12 6h.01" />
      <path d="M12 10h.01" />
      <path d="M12 14h.01" />
      <path d="M16 10h.01" />
      <path d="M16 14h.01" />
      <path d="M8 10h.01" />
      <path d="M8 14h.01" />
    </svg>
  ),
  MessageSquare: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  ),
  Zap: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  ),
  Shield: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
    </svg>
  ),
  Terminal: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="4 17 10 11 4 5" />
      <line x1="12" x2="20" y1="19" y2="19" />
    </svg>
  ),
  Settings: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ),
  Globe: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <line x1="2" x2="22" y1="12" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  ),
  Box: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
      <path d="m3.3 7 8.7 5 8.7-5" />
      <path d="M12 22V12" />
    </svg>
  ),
  Copy: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  ),
  ChevronDown: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m6 9 6 6 6-6" />
    </svg>
  ),
};

// Platform icons
function AppleIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
    </svg>
  );
}

function WindowsIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M3 12V6.75l6-1.32v6.48L3 12zm17-9v8.75l-10 .15V5.21L20 3zM3 13l6 .09v6.81l-6-1.15V13zm17 .25V22l-10-1.91V13.1l10 .15z" />
    </svg>
  );
}

function LinuxIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12.504 0c-.155 0-.315.008-.48.021-4.226.333-3.105 4.807-3.17 6.298-.076 1.092-.3 1.953-1.05 3.02-.885 1.051-2.127 2.75-2.716 4.521-.278.832-.41 1.684-.287 2.489a.424.424 0 00-.11.135c-.26.268-.45.6-.663.839-.199.199-.485.267-.797.4-.313.136-.658.269-.864.68-.09.189-.136.394-.132.602 0 .199.027.4.055.536.058.399.116.728.04.97-.249.68-.28 1.145-.106 1.484.174.334.535.47.94.601.81.2 1.91.135 2.774.6.926.466 1.866.67 2.616.47.526-.116.97-.464 1.208-.946.587-.003 1.23-.269 2.26-.334.699-.058 1.574.267 2.577.2.025.134.063.198.114.333l.003.003c.391.778 1.113 1.132 1.884 1.071.771-.06 1.592-.536 2.257-1.306.631-.765 1.683-1.084 2.378-1.503.348-.199.629-.469.649-.853.023-.4-.2-.811-.714-1.376v-.097l-.003-.003c-.17-.2-.25-.535-.338-.926-.085-.401-.182-.786-.492-1.046h-.003c-.059-.054-.123-.067-.188-.135a.357.357 0 00-.19-.064c.431-1.278.264-2.55-.173-3.694-.533-1.41-1.465-2.638-2.175-3.483-.796-1.005-1.576-1.957-1.56-3.368.026-2.152.236-6.133-3.544-6.139z" />
    </svg>
  );
}

// Navigation link components
function NavLink({ href, children, external }: { href: string; children: React.ReactNode; external?: boolean }) {
  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-[#B4B4CC] hover:text-white transition-colors duration-300 text-sm font-medium"
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className="text-[#B4B4CC] hover:text-white transition-colors duration-300 text-sm font-medium">
      {children}
    </Link>
  );
}

function MobileNavLink({ href, children, external, onClick }: { href: string; children: React.ReactNode; external?: boolean; onClick?: () => void }) {
  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
        className="block text-[#B4B4CC] hover:text-white transition-colors duration-300 text-base font-medium py-2"
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} onClick={onClick} className="block text-[#B4B4CC] hover:text-white transition-colors duration-300 text-base font-medium py-2">
      {children}
    </Link>
  );
}

// Custom hook for intersection observer animations
function useScrollAnimation(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [threshold]);

  return { ref, isVisible };
}

// Stat Badge Component
function StatBadge({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col items-center p-4 bg-[#0E0F14]/80 backdrop-blur-sm border border-[#2A2A35]/50 rounded-lg group hover:border-[#2AB5A5]/30 transition-all duration-300">
      <span className="text-2xl md:text-3xl font-bold text-gradient">{value}</span>
      <span className="text-xs text-[#B4B4CC] mt-1">{label}</span>
    </div>
  );
}

// Differentiator Card Component
function DifferentiatorCard({ icon, title, description, delay }: { icon: React.ReactNode; title: string; description: string; delay: number }) {
  return (
    <div
      className="group relative p-6 bg-[#0E0F14] border border-[#2A2A35]/50 rounded-xl hover:border-[#2AB5A5]/50 transition-all duration-500 overflow-hidden animate-fade-in-up"
      style={{ animationDelay: `${delay}ms`, animationFillMode: 'forwards', opacity: 0 }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#3B82F6]/5 to-[#2AB5A5]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="relative z-10">
        <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#3B82F6]/20 to-[#2AB5A5]/20 flex items-center justify-center text-[#2AB5A5] mb-4 group-hover:scale-110 transition-transform duration-300">
          {icon}
        </div>
        <h3 className="text-lg font-semibold mb-2 font-[family-name:var(--font-heading)] group-hover:text-[#2AB5A5] transition-colors">{title}</h3>
        <p className="text-sm text-[#B4B4CC] leading-relaxed">{description}</p>
      </div>
    </div>
  );
}

// Value Proposition Card
function ValuePropCard({ icon, audience, value, delay }: { icon: React.ReactNode; audience: string; value: string; delay: number }) {
  return (
    <div
      className="group p-6 bg-gradient-to-br from-[#0E0F14] to-[#121217] border border-[#2A2A35]/50 rounded-xl hover:border-[#3B82F6]/50 transition-all duration-500 animate-fade-in-up"
      style={{ animationDelay: `${delay}ms`, animationFillMode: 'forwards', opacity: 0 }}
    >
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-lg bg-[#3B82F6]/10 flex items-center justify-center text-[#3B82F6] flex-shrink-0 group-hover:bg-[#3B82F6]/20 transition-colors">
          {icon}
        </div>
        <div>
          <h3 className="text-base font-semibold mb-1 text-white">{audience}</h3>
          <p className="text-sm text-[#B4B4CC]">{value}</p>
        </div>
      </div>
    </div>
  );
}

// Feature Section Component
function FeatureSection({ title, description, features, preview, reversed }: {
  title: string;
  description: string;
  features: string[];
  preview: React.ReactNode;
  reversed?: boolean;
}) {
  const { ref, isVisible } = useScrollAnimation(0.2);

  return (
    <div
      ref={ref}
      className={`flex flex-col ${reversed ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-12 py-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
    >
      <div className="flex-1 w-full">
        <h3 className="text-2xl md:text-3xl font-bold mb-4 font-[family-name:var(--font-heading)]">
          {title}
        </h3>
        <p className="text-[#B4B4CC] mb-6 leading-relaxed">
          {description}
        </p>
        <ul className="space-y-3">
          {features.map((feature, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="text-[#2AB5A5] mt-0.5"><Icons.Check /></span>
              <span className="text-[#E9E9F0] text-sm">{feature}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="flex-1 w-full">
        {preview}
      </div>
    </div>
  );
}

// Voice Orb Preview Component
function VoiceOrbPreview() {
  const [state, setState] = useState(0);
  const states = ['Idle', 'Listening', 'Thinking', 'Speaking'];

  useEffect(() => {
    const timer = setInterval(() => {
      setState(prev => (prev + 1) % 4);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative h-[300px] bg-[#0E0F14] rounded-xl border border-[#2A2A35]/50 flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#3B82F6]/5 to-transparent" />

      {/* Voice Orb */}
      <div className="relative">
        <div className={`w-32 h-32 rounded-full bg-gradient-to-br from-[#3B82F6] to-[#2AB5A5] flex items-center justify-center transition-all duration-500 ${state === 0 ? 'scale-100 animate-pulse' :
          state === 1 ? 'scale-110' :
            state === 2 ? 'scale-95 animate-spin-slow' :
              'scale-105'
          }`}>
          <Icons.Mic />
        </div>

        {/* Ripple effects */}
        {state === 1 && (
          <>
            <div className="absolute inset-0 rounded-full border-2 border-[#2AB5A5] animate-ping opacity-30" />
            <div className="absolute inset-[-20px] rounded-full border border-[#2AB5A5] animate-ping opacity-20" style={{ animationDelay: '0.5s' }} />
          </>
        )}

        {/* Sound waves for speaking */}
        {state === 3 && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className="w-1 bg-white/50 rounded-full animate-wave"
                  style={{
                    height: `${20 + Math.random() * 30}px`,
                    animationDelay: `${i * 0.1}s`
                  }}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* State label */}
      <div className="absolute bottom-6 left-0 right-0 text-center">
        <span className="px-4 py-2 bg-[#1B1B20] rounded-full text-sm text-[#2AB5A5] font-medium">
          {states[state]}
        </span>
      </div>

      {/* Language badges */}
      <div className="absolute top-4 right-4 flex gap-2">
        {['EN', 'ES', 'FR', 'DE', 'JA', 'ZH', 'HI'].map((lang, i) => (
          <span key={lang} className="px-2 py-1 bg-[#1B1B20] rounded text-[10px] text-[#B4B4CC]">{lang}</span>
        ))}
      </div>
    </div>
  );
}

// Ops Canvas Preview Component
function OpsCanvasPreview() {
  return (
    <div className="relative h-[300px] bg-[#0E0F14] rounded-xl border border-[#2A2A35]/50 overflow-hidden p-6">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(42,181,165,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(42,181,165,0.02)_1px,transparent_1px)] bg-[size:20px_20px]" />

      {/* Nodes */}
      <div className="relative h-full flex items-center justify-between gap-4">
        {/* User Prompt Node */}
        <div className="flex flex-col items-center gap-2 animate-fade-in" style={{ animationDelay: '0ms' }}>
          <div className="w-16 h-16 rounded-lg bg-[#3B82F6]/20 border border-[#3B82F6] flex items-center justify-center">
            <Icons.User />
          </div>
          <span className="text-[10px] text-[#B4B4CC]">User</span>
        </div>

        {/* Arrow */}
        <div className="flex-1 h-0.5 bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] animate-pulse" />

        {/* LLM Node */}
        <div className="flex flex-col items-center gap-2 animate-fade-in" style={{ animationDelay: '200ms' }}>
          <div className="w-16 h-16 rounded-lg bg-[#8B5CF6]/20 border border-[#8B5CF6] flex items-center justify-center">
            <Icons.Cpu />
          </div>
          <span className="text-[10px] text-[#B4B4CC]">LLM</span>
        </div>

        {/* Arrow */}
        <div className="flex-1 h-0.5 bg-gradient-to-r from-[#8B5CF6] to-[#F59E0B] animate-pulse" style={{ animationDelay: '100ms' }} />

        {/* Tool Node */}
        <div className="flex flex-col items-center gap-2 animate-fade-in" style={{ animationDelay: '400ms' }}>
          <div className="w-16 h-16 rounded-lg bg-[#F59E0B]/20 border border-[#F59E0B] flex items-center justify-center">
            <Icons.Zap />
          </div>
          <span className="text-[10px] text-[#B4B4CC]">Tool</span>
        </div>

        {/* Arrow */}
        <div className="flex-1 h-0.5 bg-gradient-to-r from-[#F59E0B] to-[#2AB5A5] animate-pulse" style={{ animationDelay: '200ms' }} />

        {/* Result Node */}
        <div className="flex flex-col items-center gap-2 animate-fade-in" style={{ animationDelay: '600ms' }}>
          <div className="w-16 h-16 rounded-lg bg-[#2AB5A5]/20 border border-[#2AB5A5] flex items-center justify-center">
            <Icons.Check />
          </div>
          <span className="text-[10px] text-[#B4B4CC]">Result</span>
        </div>
      </div>

      {/* Metrics bar */}
      <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center bg-[#1B1B20]/80 rounded-lg p-2 text-[10px]">
        <span className="text-[#B4B4CC]">Turn 3</span>
        <span className="text-[#2AB5A5]">1.2s latency</span>
        <span className="text-[#B4B4CC]">1,234 tokens</span>
      </div>
    </div>
  );
}

// Chat Preview Component
function ChatPreview() {
  const [showToolCall, setShowToolCall] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowToolCall(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="h-[350px] bg-[#0E0F14] rounded-xl border border-[#2A2A35]/50 flex flex-col overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between p-3 border-b border-[#2A2A35]">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#3B82F6] to-[#2AB5A5]" />
          <span className="text-sm font-medium">AI Chat</span>
        </div>
        <div className="flex gap-2">
          <span className="px-2 py-0.5 bg-[#8B5CF6]/20 text-[#8B5CF6] text-[10px] rounded">Gemini</span>
          <span className="px-2 py-0.5 bg-[#10B981]/20 text-[#10B981] text-[10px] rounded">OpenAI</span>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 p-4 space-y-3 overflow-hidden">
        <div className="flex gap-2">
          <div className="w-6 h-6 rounded-full bg-[#3B82F6] flex-shrink-0" />
          <div className="bg-[#3B82F6]/20 p-2 rounded-lg rounded-tl-none text-sm max-w-[80%]">
            Search for flights to Tokyo
          </div>
        </div>

        {showToolCall && (
          <div className="animate-fade-in">
            <div className="flex gap-2 ml-8">
              <div className="bg-[#F59E0B]/10 border border-[#F59E0B]/30 p-2 rounded-lg text-xs w-full">
                <div className="flex items-center gap-2 text-[#F59E0B] mb-1">
                  <Icons.Zap />
                  <span className="font-medium">Tool Call: search_flights</span>
                </div>
                <code className="text-[#B4B4CC] text-[10px]">{`{ "destination": "Tokyo" }`}</code>
              </div>
            </div>

            <div className="flex gap-2 mt-3">
              <div className="w-6 h-6 rounded-full bg-[#2A2A35] flex-shrink-0" />
              <div className="bg-[#1B1B20] border border-[#2A2A35] p-2 rounded-lg rounded-tl-none text-sm max-w-[80%]">
                Found 12 flights to Tokyo. The cheapest is $892 on ANA...
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="p-3 border-t border-[#2A2A35]">
        <div className="flex items-center gap-2 bg-[#1B1B20] rounded-lg p-2">
          <input
            type="text"
            placeholder="Type a message..."
            className="flex-1 bg-transparent text-sm outline-none placeholder:text-[#6B7280]"
            disabled
          />
          <button className="p-1.5 bg-gradient-to-r from-[#3B82F6] to-[#2AB5A5] rounded-lg">
            <Icons.ArrowRight />
          </button>
        </div>
      </div>
    </div>
  );
}

// MCP Inspector Preview
function MCPInspectorPreview() {
  return (
    <div className="h-[300px] bg-[#0E0F14] rounded-xl border border-[#2A2A35]/50 overflow-hidden">
      {/* Tabs */}
      <div className="flex border-b border-[#2A2A35]">
        {['Tools', 'Resources', 'Prompts'].map((tab, i) => (
          <button
            key={tab}
            className={`px-4 py-2 text-sm ${i === 0 ? 'text-[#2AB5A5] border-b-2 border-[#2AB5A5]' : 'text-[#B4B4CC]'}`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        {['search_flights', 'book_ticket', 'get_weather', 'send_email'].map((tool, i) => (
          <div
            key={tool}
            className="flex items-center justify-between p-3 bg-[#1B1B20] rounded-lg hover:bg-[#252530] transition-colors cursor-pointer group"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded bg-[#2AB5A5]/10 flex items-center justify-center text-[#2AB5A5]">
                <Icons.Zap />
              </div>
              <div>
                <div className="text-sm font-medium">{tool}</div>
                <div className="text-[10px] text-[#6B7280]">MCP Tool</div>
              </div>
            </div>
            <button className="px-2 py-1 bg-[#2AB5A5]/20 text-[#2AB5A5] text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity">
              Execute
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

// Random Fading Glows Background Component for Hero
function RandomFadingGlows() {
  const [glows, setGlows] = useState<Array<{
    id: number;
    x: number;
    y: number;
    size: number;
    color: string;
    opacity: number;
    duration: number;
  }>>([]);

  useEffect(() => {
    const colors = ['#3B82F6', '#2AB5A5', '#8B5CF6', '#F59E0B', '#EC4899'];
    let idCounter = 0;

    const createGlow = () => {
      const newGlow = {
        id: idCounter++,
        x: 10 + Math.random() * 80,
        y: 10 + Math.random() * 80,
        size: 100 + Math.random() * 400,
        color: colors[Math.floor(Math.random() * colors.length)],
        opacity: 0.08 + Math.random() * 0.12,
        duration: 3 + Math.random() * 4,
      };

      setGlows(prev => [...prev.slice(-5), newGlow]); // Keep max 6 glows
    };

    // Initial glows
    for (let i = 0; i < 3; i++) {
      setTimeout(() => createGlow(), i * 500);
    }

    // Create new glows periodically
    const interval = setInterval(() => {
      createGlow();
    }, 2000 + Math.random() * 1500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Subtle grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(42,181,165,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(42,181,165,0.01)_1px,transparent_1px)] bg-[size:60px_60px]" />

      {/* Floating glows */}
      {glows.map((glow) => (
        <div
          key={glow.id}
          className="absolute rounded-full blur-3xl"
          style={{
            left: `${glow.x}%`,
            top: `${glow.y}%`,
            width: `${glow.size}px`,
            height: `${glow.size}px`,
            backgroundColor: glow.color,
            transform: 'translate(-50%, -50%)',
            animation: `glowFade ${glow.duration}s ease-in-out forwards`,
            opacity: 0,
          }}
        />
      ))}

      {/* Static ambient glows for depth */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#3B82F6] rounded-full blur-3xl opacity-[0.03]" />
      <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-[#2AB5A5] rounded-full blur-3xl opacity-[0.03]" />
      <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-[#8B5CF6] rounded-full blur-3xl opacity-[0.02]" />

      {/* Radial fade for center focus */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,#0a0b0e_80%)]" />

      <style jsx>{`
        @keyframes glowFade {
          0% { opacity: 0; transform: translate(-50%, -50%) scale(0.8); }
          30% { opacity: var(--glow-opacity, 0.1); transform: translate(-50%, -50%) scale(1); }
          70% { opacity: var(--glow-opacity, 0.1); transform: translate(-50%, -50%) scale(1.1); }
          100% { opacity: 0; transform: translate(-50%, -50%) scale(1.2); }
        }
      `}</style>
    </div>
  );
}

// Workflow Nodes Background Component
function WorkflowNodesConnectingOtherWorkflowNodesPreview() {
  const [activeConnections, setActiveConnections] = useState<{ index: number; reverse: boolean; key: number }[]>([]);
  const [pulsingNodes, setPulsingNodes] = useState<string[]>([]);
  const keyRef = useRef(0);

  const nodes = [
    // Left cluster
    { id: 'tool1', x: 8, y: 25, label: 'Tool', color: '#F59E0B', icon: 'zap' },
    { id: 'tool2', x: 6, y: 50, label: 'Tool', color: '#F59E0B', icon: 'zap' },
    { id: 'resource1', x: 12, y: 75, label: 'Resource', color: '#2AB5A5', icon: 'box' },

    // Top cluster
    { id: 'prompt1', x: 30, y: 12, label: 'Prompt', color: '#8B5CF6', icon: 'message' },
    { id: 'llm1', x: 70, y: 10, label: 'LLM', color: '#3B82F6', icon: 'cpu' },

    // Right cluster
    { id: 'widget1', x: 88, y: 30, label: 'Widget', color: '#EC4899', icon: 'layers' },
    { id: 'tool3', x: 92, y: 55, label: 'Tool', color: '#F59E0B', icon: 'zap' },
    { id: 'resource2', x: 85, y: 78, label: 'Resource', color: '#2AB5A5', icon: 'box' },

    // Bottom cluster
    { id: 'prompt2', x: 25, y: 88, label: 'Prompt', color: '#8B5CF6', icon: 'message' },
    { id: 'llm2', x: 65, y: 90, label: 'LLM', color: '#3B82F6', icon: 'cpu' },
  ];

  const connections = [
    { from: 'tool1', to: 'prompt1', color: '#F59E0B', curve: 15 },
    { from: 'prompt1', to: 'llm1', color: '#8B5CF6', curve: -10 },
    { from: 'llm1', to: 'widget1', color: '#3B82F6', curve: 12 },
    { from: 'widget1', to: 'tool3', color: '#EC4899', curve: -8 },
    { from: 'tool3', to: 'resource2', color: '#F59E0B', curve: 10 },
    { from: 'resource2', to: 'llm2', color: '#2AB5A5', curve: -15 },
    { from: 'llm2', to: 'prompt2', color: '#3B82F6', curve: 12 },
    { from: 'prompt2', to: 'resource1', color: '#8B5CF6', curve: -10 },
    { from: 'resource1', to: 'tool2', color: '#2AB5A5', curve: 8 },
    { from: 'tool2', to: 'tool1', color: '#F59E0B', curve: -12 },
    // Cross connections
    { from: 'tool1', to: 'llm1', color: '#F59E0B', curve: 20 },
    { from: 'prompt1', to: 'widget1', color: '#8B5CF6', curve: -18 },
    { from: 'llm1', to: 'resource2', color: '#3B82F6', curve: 25 },
    { from: 'tool2', to: 'prompt2', color: '#F59E0B', curve: -20 },
    { from: 'resource1', to: 'llm2', color: '#2AB5A5', curve: 22 },
    { from: 'tool3', to: 'llm2', color: '#F59E0B', curve: -15 },
  ];

  // Random connection activation
  useEffect(() => {
    const triggerRandomConnection = () => {
      const randomIndex = Math.floor(Math.random() * connections.length);
      const reverse = Math.random() > 0.5; // 50% chance to go backwards
      keyRef.current += 1;

      setActiveConnections(prev => {
        const newConn = { index: randomIndex, reverse, key: keyRef.current };
        const updated = [...prev, newConn];
        // Keep only last 3 active connections
        if (updated.length > 3) updated.shift();
        return updated;
      });

      // Update pulsing nodes
      const conn = connections[randomIndex];
      setPulsingNodes(prev => {
        const newNodes = [...new Set([...prev, conn.from, conn.to])];
        return newNodes.slice(-4); // Keep max 4 pulsing nodes
      });
    };

    // Initial trigger
    triggerRandomConnection();

    // Random interval between 800-1500ms
    const scheduleNext = () => {
      const delay = 800 + Math.random() * 700;
      return setTimeout(() => {
        triggerRandomConnection();
        timeoutId = scheduleNext();
      }, delay);
    };

    let timeoutId = scheduleNext();

    return () => clearTimeout(timeoutId);
  }, []);

  // Clear old pulsing nodes
  useEffect(() => {
    const timeout = setTimeout(() => {
      setPulsingNodes(prev => prev.slice(Math.max(0, prev.length - 2)));
    }, 2000);

    return () => clearTimeout(timeout);
  }, [pulsingNodes]);

  const getNodePosition = (id: string) => {
    const node = nodes.find(n => n.id === id);
    return node ? { x: node.x, y: node.y } : { x: 50, y: 50 };
  };

  const getIconComponent = (icon: string) => {
    switch (icon) {
      case 'zap': return <Icons.Zap />;
      case 'box': return <Icons.Box />;
      case 'message': return <Icons.MessageSquare />;
      case 'cpu': return <Icons.Cpu />;
      case 'layers': return <Icons.Layers />;
      default: return <Icons.Zap />;
    }
  };

  // Calculate curved path between two points
  const getCurvedPath = (from: { x: number; y: number }, to: { x: number; y: number }, curve: number) => {
    const midX = (from.x + to.x) / 2;
    const midY = (from.y + to.y) / 2;

    // Perpendicular offset for curve
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    const len = Math.sqrt(dx * dx + dy * dy);

    // Control point perpendicular to the line
    const cx = midX + (-dy / len) * curve;
    const cy = midY + (dx / len) * curve;

    return { path: `M ${from.x} ${from.y} Q ${cx} ${cy} ${to.x} ${to.y}`, cx, cy };
  };

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" style={{ minHeight: '600px', opacity: 0.8 }}>
      {/* Grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(42,181,165,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(42,181,165,0.01)_1px,transparent_1px)] bg-[size:50px_50px]" />

      {/* SVG for connections */}
      <svg className="absolute inset-0 w-full h-full" style={{ minHeight: '600px' }} preserveAspectRatio="none" viewBox="0 0 100 100">
        <defs>
          <filter id="glowFilter" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="0.3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* All connection lines - base (very subtle dashed curves) */}
        {connections.map((conn, i) => {
          const from = getNodePosition(conn.from);
          const to = getNodePosition(conn.to);
          const { path } = getCurvedPath(from, to, conn.curve);

          return (
            <path
              key={`base-${i}`}
              d={path}
              fill="none"
              stroke="#1F1F25"
              strokeWidth="0.03"
              strokeDasharray="0.3 0.6"
              opacity="0.2"
            />
          );
        })}

        {/* Active connections - animated drawing curves */}
        {activeConnections.map((activeConn, idx) => {
          const conn = connections[activeConn.index];
          const fromPos = getNodePosition(conn.from);
          const toPos = getNodePosition(conn.to);

          // Reverse direction if needed
          const from = activeConn.reverse ? toPos : fromPos;
          const to = activeConn.reverse ? fromPos : toPos;
          const curveDir = activeConn.reverse ? -conn.curve : conn.curve;

          const { path } = getCurvedPath(from, to, curveDir);
          const age = activeConnections.length - 1 - idx;
          const isNewest = age === 0;

          return (
            <g key={`active-${activeConn.key}`}>
              {/* Animated drawing line - very thin */}
              <path
                d={path}
                fill="none"
                stroke={conn.color}
                strokeWidth={isNewest ? "0.06" : "0.03"}
                strokeLinecap="round"
                filter="url(#glowFilter)"
                style={{
                  strokeDasharray: 150,
                  opacity: isNewest ? 0.7 : age === 1 ? 0.25 : 0.1,
                  transition: 'opacity 1.2s ease-in-out',
                }}
              >
                <animate
                  attributeName="stroke-dashoffset"
                  from="150"
                  to="0"
                  dur="1.5s"
                  fill="freeze"
                  calcMode="spline"
                  keySplines="0.4 0 0.2 1"
                />
                <animate
                  attributeName="opacity"
                  values={isNewest ? "0;0.7" : "0.25;0.1"}
                  dur="1.5s"
                  fill="freeze"
                  calcMode="spline"
                  keySplines="0.4 0 0.2 1"
                />
              </path>

              {/* Fading trail line for older connections */}
              {!isNewest && (
                <path
                  d={path}
                  fill="none"
                  stroke={conn.color}
                  strokeWidth="0.02"
                  strokeLinecap="round"
                  opacity={age === 1 ? 0.15 : 0.05}
                  style={{
                    transition: 'opacity 1.5s ease-in-out'
                  }}
                />
              )}

              {/* Moving particle along curve - only for newest, dimmer */}
              {isNewest && (
                <circle
                  r="0.4"
                  fill={conn.color}
                  filter="url(#glowFilter)"
                >
                  <animateMotion
                    dur="1.5s"
                    repeatCount="1"
                    fill="freeze"
                    path={path}
                    calcMode="spline"
                    keySplines="0.4 0 0.2 1"
                  />
                  <animate
                    attributeName="r"
                    values="0.2;0.5;0.5;0.2"
                    dur="1.5s"
                    repeatCount="1"
                    calcMode="spline"
                    keySplines="0.4 0 0.6 1;0.4 0 0.6 1;0.4 0 0.2 1"
                  />
                  <animate
                    attributeName="opacity"
                    values="0;0.6;0.6;0"
                    dur="1.5s"
                    repeatCount="1"
                    calcMode="spline"
                    keySplines="0.4 0 0.6 1;0.4 0 0.6 1;0.4 0 0.2 1"
                  />
                </circle>
              )}

              {/* Small trailing particle - dimmer */}
              {isNewest && (
                <circle
                  r="0.2"
                  fill="white"
                  opacity="0.4"
                >
                  <animateMotion
                    dur="1.5s"
                    repeatCount="1"
                    fill="freeze"
                    path={path}
                    begin="0.1s"
                    calcMode="spline"
                    keySplines="0.4 0 0.2 1"
                  />
                  <animate
                    attributeName="opacity"
                    values="0;0.4;0.4;0"
                    dur="1.5s"
                    repeatCount="1"
                    begin="0.1s"
                    calcMode="spline"
                    keySplines="0.4 0 0.6 1;0.4 0 0.6 1;0.4 0 0.2 1"
                  />
                </circle>
              )}
            </g>
          );
        })}
    </svg>

      {/* Nodes */}
      {nodes.map((node) => {
        const isPulsing = pulsingNodes.includes(node.id);

        return (
          <div
            key={node.id}
            className="absolute transform -translate-x-1/2 -translate-y-1/2"
            style={{
              left: `${node.x}%`,
              top: `${node.y}%`,
            }}
          >
            <div className="relative">
              {/* Glow effect - subtle, enhanced when pulsing */}
              <div
                className="absolute -inset-2 rounded-xl blur-lg"
                style={{
                  backgroundColor: node.color,
                  opacity: isPulsing ? 0.25 : 0.08,
                  transition: 'opacity 1s ease-in-out',
                }}
              />

              {/* Pulse ring when active - subtle */}
              {isPulsing && (
                <div
                  className="absolute -inset-1 rounded-lg"
                  style={{
                    borderWidth: '1px',
                    borderStyle: 'solid',
                    borderColor: node.color,
                    opacity: 0.2,
                    animation: 'ping 2s cubic-bezier(0.4, 0, 0.2, 1) infinite',
                  }}
                />
              )}

              {/* Node - dimmer */}
              <div
                className="relative w-9 h-9 md:w-10 md:h-10 rounded-lg border backdrop-blur-sm"
                style={{
                  backgroundColor: isPulsing ? `${node.color}20` : `${node.color}08`,
                  borderColor: isPulsing ? `${node.color}60` : `${node.color}20`,
                  color: isPulsing ? node.color : `${node.color}80`,
                  transform: isPulsing ? 'scale(1.1)' : 'scale(1)',
                  boxShadow: isPulsing ? `0 0 12px ${node.color}30` : 'none',
                  transition: 'all 0.8s ease-in-out',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  {node.icon === 'zap' && <><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></>}
                  {node.icon === 'box' && <><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" /><path d="m3.3 7 8.7 5 8.7-5" /><path d="M12 22V12" /></>}
                  {node.icon === 'message' && <><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></>}
                  {node.icon === 'cpu' && <><rect width="16" height="16" x="4" y="4" rx="2" /><rect width="6" height="6" x="9" y="9" rx="1" /><path d="M15 2v2" /><path d="M15 20v2" /><path d="M2 15h2" /><path d="M2 9h2" /><path d="M20 15h2" /><path d="M20 9h2" /><path d="M9 2v2" /><path d="M9 20v2" /></>}
                  {node.icon === 'layers' && <><polygon points="12 2 2 7 12 12 22 7 12 2" /><polyline points="2 17 12 22 22 17" /><polyline points="2 12 12 17 22 12" /></>}
                </svg>
              </div>

              {/* Label - dimmer */}
              <div
                className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 text-[8px] md:text-[9px] font-medium whitespace-nowrap"
                style={{
                  color: node.color,
                  opacity: isPulsing ? 0.5 : 0.25,
                  transition: 'opacity 0.8s ease-in-out',
                }}
              >
                {node.label}
              </div>
            </div>
          </div>
        );
      })}

      {/* Radial fade overlay for center focus - less aggressive */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,#0a0b0e_75%)]" />
    </div>
  );
}

// Architecture Diagram Component - Both business-friendly and technical details
function ArchitectureDiagram() {
  const { ref, isVisible } = useScrollAnimation(0.2);

  return (
    <div
      ref={ref}
      className={`relative p-8 bg-[#0E0F14] rounded-xl border border-[#2A2A35]/50 overflow-hidden transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
    >
      <div className="absolute inset-0 bg-[linear-gradient(rgba(42,181,165,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(42,181,165,0.02)_1px,transparent_1px)] bg-[size:40px_40px]" />

      <div className="relative grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Frontend */}
        <div className="p-4 bg-[#3B82F6]/10 border border-[#3B82F6]/30 rounded-lg">
          <h4 className="text-sm font-semibold text-[#3B82F6] mb-1">Frontend</h4>
          <p className="text-[10px] text-[#6B7280] mb-3">User Interface Layer</p>
          <div className="space-y-2 text-xs text-[#B4B4CC]">
            <div className="p-2 bg-[#0E0F14] rounded flex justify-between">
              <span>Next.js 14</span>
              <span className="text-[#3B82F6]">React</span>
            </div>
            <div className="p-2 bg-[#0E0F14] rounded flex justify-between">
              <span>Tailwind CSS</span>
              <span className="text-[#3B82F6]">UI</span>
            </div>
            <div className="p-2 bg-[#0E0F14] rounded flex justify-between">
              <span>React Flow</span>
              <span className="text-[#3B82F6]">Canvas</span>
            </div>
          </div>
        </div>

        {/* API Layer */}
        <div className="p-4 bg-[#8B5CF6]/10 border border-[#8B5CF6]/30 rounded-lg">
          <h4 className="text-sm font-semibold text-[#8B5CF6] mb-1">API Layer</h4>
          <p className="text-[10px] text-[#6B7280] mb-3">MCP Integration</p>
          <div className="space-y-2 text-xs text-[#B4B4CC]">
            <div className="p-2 bg-[#0E0F14] rounded flex justify-between">
              <span>MCP SDK</span>
              <span className="text-[#8B5CF6]">Core</span>
            </div>
            <div className="p-2 bg-[#0E0F14] rounded flex justify-between">
              <span>SSE Streaming</span>
              <span className="text-[#8B5CF6]">Live</span>
            </div>
            <div className="p-2 bg-[#0E0F14] rounded flex justify-between">
              <span>OAuth 2.1</span>
              <span className="text-[#8B5CF6]">Auth</span>
            </div>
          </div>
        </div>

        {/* Desktop Shell */}
        <div className="p-4 bg-[#F59E0B]/10 border border-[#F59E0B]/30 rounded-lg">
          <h4 className="text-sm font-semibold text-[#F59E0B] mb-1">Desktop Shell</h4>
          <p className="text-[10px] text-[#6B7280] mb-3">Native Performance</p>
          <div className="space-y-2 text-xs text-[#B4B4CC]">
            <div className="p-2 bg-[#0E0F14] rounded flex justify-between">
              <span>Tauri</span>
              <span className="text-[#F59E0B]">Rust</span>
            </div>
            <div className="p-2 bg-[#0E0F14] rounded flex justify-between">
              <span>Deep Links</span>
              <span className="text-[#F59E0B]">IPC</span>
            </div>
            <div className="p-2 bg-[#0E0F14] rounded flex justify-between">
              <span>Auto Update</span>
              <span className="text-[#F59E0B]">CI/CD</span>
            </div>
          </div>
        </div>

        {/* Runtime */}
        <div className="p-4 bg-[#2AB5A5]/10 border border-[#2AB5A5]/30 rounded-lg">
          <h4 className="text-sm font-semibold text-[#2AB5A5] mb-1">Runtime</h4>
          <p className="text-[10px] text-[#6B7280] mb-3">State Management</p>
          <div className="space-y-2 text-xs text-[#B4B4CC]">
            <div className="p-2 bg-[#0E0F14] rounded flex justify-between">
              <span>Node.js 20</span>
              <span className="text-[#2AB5A5]">LTS</span>
            </div>
            <div className="p-2 bg-[#0E0F14] rounded flex justify-between">
              <span>Zustand</span>
              <span className="text-[#2AB5A5]">Store</span>
            </div>
            <div className="p-2 bg-[#0E0F14] rounded flex justify-between">
              <span>TypeScript</span>
              <span className="text-[#2AB5A5]">Types</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function StudioPage() {
  const [mounted, setMounted] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [copied, setCopied] = useState(false);
  const [downloadDropdownOpen, setDownloadDropdownOpen] = useState(false);

  const { ref: heroRef, isVisible: heroVisible } = useScrollAnimation();
  const { ref: diffRef, isVisible: diffVisible } = useScrollAnimation();
  const { ref: valueRef, isVisible: valueVisible } = useScrollAnimation();

  useEffect(() => {
    setMounted(true);
    
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const copyCommand = () => {
    navigator.clipboard.writeText('xattr -cr /Applications/NitroStudio.app');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const differentiators = [
    { icon: <Icons.Target />, title: "Purpose-Built for MCP", description: "Not a generic AI chat. Optimized specifically for Model Context Protocol development and testing." },
    { icon: <Icons.Layers />, title: "Widget System", description: "Live preview of custom UI components with hot reload and error boundaries." },
    { icon: <Icons.Mic />, title: "Voice-First Design", description: "Full voice interaction with speech-to-text and text-to-speech in 7 languages." },
    { icon: <Icons.Activity />, title: "Operations Canvas", description: "Visual flow diagram of AI reasoning with React Flow visualization." },
    { icon: <Icons.FolderOpen />, title: "Multi-Project Support", description: "Connect to multiple MCP servers simultaneously with independent sessions." },
  ];

  const valueProps = [
    { icon: <Icons.User />, audience: "Individual Developers", value: "Visual testing of MCP tools without writing test code" },
    { icon: <Icons.Users />, audience: "Teams", value: "Shared debugging environment for collaborative MCP projects" },
    { icon: <Icons.Cpu />, audience: "AI Builders", value: "Real-time chat interface to test AI tool integrations" },
    { icon: <Icons.Building />, audience: "Enterprise", value: "Governance and audit trail for AI tool usage" },
  ];

  return (
    <div className="min-h-screen bg-[#0a0b0e] text-[#E5E7EB] overflow-x-hidden">
      {/* Background effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(59,130,246,0.08)_0%,transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(42,181,165,0.05)_0%,transparent_50%)]" />
      </div>

      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
          ? 'bg-[#0a0b0e]/90 backdrop-blur-xl border-b border-[#2A2A35]/50' 
          : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative">
                <Image
                  src="/assets/nitrostack-logo.png"
                  alt="NitroStack"
                  width={40}
                  height={40}
                  className="transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute -inset-1 bg-gradient-to-r from-[#3B82F6] to-[#2AB5A5] rounded-lg opacity-0 group-hover:opacity-40 blur transition-all duration-300" />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold tracking-tight font-[family-name:var(--font-heading)]">
                  Nitro<span className="text-gradient">Stack</span>
                </span>
                <span className="text-[10px] uppercase tracking-wider text-[#B4B4CC] font-medium">
                  MCP Platform
                </span>
              </div>
            </Link>

            <div className="hidden md:flex items-center gap-8">
              <NavLink href="/#platform">Platform</NavLink>
              <NavLink href="/#features">Features</NavLink>
              <NavLink href="/#use-cases">Use Cases</NavLink>
              <NavLink href="https://docs.nitrostack.ai" external>Docs</NavLink>
              <NavLink href="https://blog.nitrostack.ai" external>Blog</NavLink>
            </div>

            <div className="hidden md:flex items-center gap-4">
              <a
                href="https://github.com/nitrostackai"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-[#B4B4CC] hover:text-white transition-colors duration-300 hover:scale-110"
                aria-label="GitHub"
              >
                <Icons.GitHub />
              </a>
              <a
                href="mailto:chetank@wekan.company?subject=Schedule%20a%20NitroStudio%20Demo"
                className="px-4 py-2 text-[#B4B4CC] hover:text-white font-medium rounded-[4px] border border-[#2A2A35] hover:border-[#2AB5A5]/50 transition-all duration-300 text-sm"
              >
                Schedule Demo
              </a>
              <a
                href="https://docs.nitrostack.ai"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative px-4 py-2 gradient-action text-white font-medium rounded-[4px] overflow-hidden text-sm"
              >
                <span className="relative z-10">Get Started</span>
                <div className="absolute inset-0 bg-gradient-to-r from-[#2AB5A5] to-[#3B82F6] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </a>
            </div>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-[#B4B4CC] hover:text-white transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <Icons.X /> : <Icons.Menu />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-[#0E0F14]/95 backdrop-blur-xl border-t border-[#2A2A35]/50 animate-slide-down">
            <div className="px-6 py-4 space-y-4">
              <MobileNavLink href="/#platform" onClick={() => setMobileMenuOpen(false)}>Platform</MobileNavLink>
              <MobileNavLink href="/#features" onClick={() => setMobileMenuOpen(false)}>Features</MobileNavLink>
              <MobileNavLink href="/#use-cases" onClick={() => setMobileMenuOpen(false)}>Use Cases</MobileNavLink>
              <MobileNavLink href="https://docs.nitrostack.ai" external onClick={() => setMobileMenuOpen(false)}>Docs</MobileNavLink>
              <MobileNavLink href="https://blog.nitrostack.ai" external onClick={() => setMobileMenuOpen(false)}>Blog</MobileNavLink>
              <div className="pt-4 border-t border-[#2A2A35] space-y-3">
                <a
                  href="mailto:chetank@wekan.company?subject=Schedule%20a%20NitroStudio%20Demo"
                  className="block w-full px-4 py-3 border border-[#2A2A35] text-white font-medium rounded-[4px] text-center hover:border-[#2AB5A5]/50 transition-colors"
                >
                  Schedule Demo
                </a>
                <a
                  href="https://docs.nitrostack.ai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full px-4 py-3 gradient-action text-white font-medium rounded-[4px] text-center"
                >
                  Get Started
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section ref={heroRef} className="relative pt-32 pb-20 overflow-hidden">
        {/* Random Fading Glows Background */}
        <RandomFadingGlows />
        
        {/* Giant Watermark Logo */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
          <div className="relative animate-breathe">
            <div className="absolute inset-0 bg-gradient-to-r from-[#3B82F6] to-[#2AB5A5] rounded-full opacity-5 blur-3xl scale-150" />
              <Image
                src="/assets/nitrostudio-logo.png"
              alt=""
              width={500}
              height={500}
              className="opacity-[0.04] blur-[1px]"
              />
            </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className={`text-center mb-12 transition-all duration-1000 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 font-[family-name:var(--font-heading)]">
              The <span className="text-gradient">MCP Platform</span> Powering
              <br />
              the Next Wave of AI Applications
            </h1>

            <p className="text-lg md:text-xl text-[#B4B4CC] max-w-3xl mx-auto mb-10 leading-relaxed">
              Build, test, and debug MCP servers with a purpose-built IDE featuring visual tools,
              voice interaction, and real-time AI chat integration.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              {/* Split Download Button */}
              <div className="relative flex">
                <a
                  href="/NitroStudio-1.0.0-macos-arm64.dmg"
                  download
                  className="group relative px-8 py-4 gradient-action text-white font-semibold rounded-l-[4px] overflow-hidden flex items-center gap-2 text-lg shadow-lg shadow-[#3B82F6]/20 hover:shadow-[#3B82F6]/40 transition-shadow duration-300"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    <Icons.Download />
                    Download for Mac
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-[#2AB5A5] to-[#5F5FFF] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </a>
                <button
                  onClick={() => setDownloadDropdownOpen(!downloadDropdownOpen)}
                  className="relative px-3 py-4 gradient-action text-white font-semibold rounded-r-[4px] border-l border-white/20 hover:bg-[#2AB5A5] transition-colors duration-300"
                >
                  <Icons.ChevronDown />
                </button>

                {/* Dropdown */}
                {downloadDropdownOpen && (
                  <div className="absolute top-full left-0 right-0 mt-2 bg-[#1B1B20] border border-[#2A2A35] rounded-lg overflow-hidden shadow-xl z-50 animate-fade-in">
                    <div className="p-1">
                      <div className="flex items-center gap-3 px-4 py-3 text-[#6B7280] cursor-not-allowed">
                        <WindowsIcon className="w-5 h-5" />
                        <div className="flex-1">
                          <div className="text-sm text-[#B4B4CC]">Windows</div>
                          <div className="text-xs">Coming Soon</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 px-4 py-3 text-[#6B7280] cursor-not-allowed">
                        <LinuxIcon className="w-5 h-5" />
                        <div className="flex-1">
                          <div className="text-sm text-[#B4B4CC]">Linux</div>
                          <div className="text-xs">Coming Soon</div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
              <a
                href="https://docs.nitrostack.ai/studio"
                target="_blank"
                rel="noopener noreferrer"
                className="group px-8 py-4 bg-[#1B1B20]/80 backdrop-blur-sm border border-[#2A2A35] text-white font-semibold rounded-[4px] hover:bg-[#252530] hover:border-[#2AB5A5]/50 transition-all duration-300 text-lg"
              >
                View Documentation
              </a>
          </div>

            {/* Feature Pills */}
            <div className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#0E0F14]/60 backdrop-blur-sm border border-[#2A2A35]/50 rounded-full text-sm">
                <span className="w-2 h-2 rounded-full bg-[#3B82F6]" />
                <span className="text-[#B4B4CC]">Desktop + Web</span>
              </div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#0E0F14]/60 backdrop-blur-sm border border-[#2A2A35]/50 rounded-full text-sm">
                <span className="w-2 h-2 rounded-full bg-[#8B5CF6]" />
                <span className="text-[#B4B4CC]">Voice-First</span>
              </div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#0E0F14]/60 backdrop-blur-sm border border-[#2A2A35]/50 rounded-full text-sm">
                <span className="w-2 h-2 rounded-full bg-[#F59E0B]" />
                <span className="text-[#B4B4CC]">Visual Workflows</span>
              </div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#0E0F14]/60 backdrop-blur-sm border border-[#2A2A35]/50 rounded-full text-sm">
                <span className="w-2 h-2 rounded-full bg-[#2AB5A5]" />
                <span className="text-[#B4B4CC]">Enterprise Ready</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Differentiators + Value Propositions with shared Workflow Background */}
      <div className="relative overflow-hidden">
        {/* Animated Workflow Nodes Background - spans both sections */}
        <WorkflowNodesConnectingOtherWorkflowNodesPreview />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0b0e]/90 via-transparent to-[#0a0b0e]/90" />

        {/* Key Differentiators */}
        <section ref={diffRef} className="py-20 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
            <div className={`text-center mb-12 transition-all duration-1000 ${diffVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <h2 className="text-3xl md:text-4xl font-bold mb-4 font-[family-name:var(--font-heading)]">
                What Makes NitroStudio <span className="text-gradient">Different</span>
              </h2>
              <p className="text-lg text-[#B4B4CC] max-w-2xl mx-auto">
                Purpose-built for MCP development with features you won&apos;t find anywhere else.
              </p>
            </div>

            <div className={`grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 transition-all duration-1000 ${diffVisible ? 'opacity-100' : 'opacity-0'}`}>
              {differentiators.map((diff, i) => (
                <DifferentiatorCard
                  key={diff.title}
                  icon={diff.icon}
                  title={diff.title}
                  description={diff.description}
                  delay={i * 100}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Value Propositions */}
        <section ref={valueRef} className="py-20 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
            <div className={`text-center mb-12 transition-all duration-1000 ${valueVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <h2 className="text-3xl md:text-4xl font-bold mb-4 font-[family-name:var(--font-heading)]">
                Built for <span className="text-gradient">Every Team</span>
              </h2>
              <p className="text-lg text-[#B4B4CC] max-w-2xl mx-auto">
                From solo developers to enterprise teams, NitroStudio accelerates your MCP workflow.
              </p>
            </div>

            <div className={`grid md:grid-cols-2 gap-6 max-w-4xl mx-auto transition-all duration-1000 ${valueVisible ? 'opacity-100' : 'opacity-0'}`}>
              {valueProps.map((prop, i) => (
                <ValuePropCard
                  key={prop.audience}
                  icon={prop.icon}
                  audience={prop.audience}
                  value={prop.value}
                  delay={i * 100}
                />
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* Feature Sections */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 font-[family-name:var(--font-heading)]">
              Complete <span className="text-gradient">Feature Set</span>
            </h2>
            <p className="text-lg text-[#B4B4CC] max-w-2xl mx-auto">
              Every tool you need to build production-ready MCP integrations.
            </p>
          </div>

          {/* MCP Inspector */}
          <FeatureSection
            title="MCP Inspector"
            description="Visual exploration of your MCP server's capabilities. Browse tools, resources, and prompts with rich schema visualization and one-click execution."
            features={[
              "Visual canvas with node-based view of MCP entities",
              "Tool executor with auto-generated forms from JSON schema",
              "Resource browser with content preview",
              "Prompt testing with argument forms"
            ]}
            preview={<MCPInspectorPreview />}
          />

          {/* AI Chat */}
          <FeatureSection
            title="AI Chat Interface"
            description="Conversational AI with native MCP tool calling. Test your tools in real conversations with streaming responses and context management."
            features={[
              "Multi-provider support (Gemini, OpenAI)",
              "Automatic tool calling with visual feedback",
              "Token optimization with sliding window",
              "Widget rendering for rich tool outputs"
            ]}
            preview={<ChatPreview />}
            reversed
          />

          {/* Voice Mode */}
          <FeatureSection
            title="Voice-First Interaction"
            description="Full voice control with speech-to-text and text-to-speech. Work hands-free with visual feedback and multi-language support."
            features={[
              "7 languages supported (EN, HI, ES, FR, DE, JA, ZH)",
              "ElevenLabs integration for natural speech",
              "Voice Orb UI with state animations",
              "Continuous listening with auto-send"
            ]}
            preview={<VoiceOrbPreview />}
          />

          {/* Operations Canvas */}
          <FeatureSection
            title="Operations Canvas"
            description="Visual debugging with React Flow visualization. Track every step of AI reasoning with latency metrics and token usage."
            features={[
              "Horizontal flow visualization",
              "Real-time node animation",
              "Turn tracking with duration",
              "Token usage analytics"
            ]}
            preview={<OpsCanvasPreview />}
            reversed
          />
        </div>
      </section>

      {/* Additional Features Grid */}
      <section className="py-20 relative bg-[#0A0B0F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 font-[family-name:var(--font-heading)]">
              And <span className="text-gradient">Much More</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: <Icons.Terminal />, title: "Real-Time Logs", description: "SSE-based log streaming with filtering" },
              { icon: <Icons.Shield />, title: "OAuth 2.1", description: "Full RFC-compliant authentication flow" },
              { icon: <Icons.Settings />, title: "LLM Config", description: "Provider and model selection" },
              { icon: <Icons.Globe />, title: "Web Support", description: "Full feature parity in browser" },
              { icon: <Icons.Box />, title: "Widget Gallery", description: "Browse and preview widgets" },
              { icon: <Icons.Zap />, title: "Health Checks", description: "Service monitoring dashboard" },
              { icon: <Icons.MessageSquare />, title: "Context Memory", description: "Multi-turn conversation history" },
              { icon: <Icons.FolderOpen />, title: "Project Tabs", description: "Multiple projects simultaneously" },
            ].map((feature, i) => (
              <div
                key={feature.title}
                className="p-5 bg-[#0E0F14] border border-[#2A2A35]/50 rounded-lg hover:border-[#2AB5A5]/30 transition-all duration-300 group"
              >
                <div className="w-10 h-10 rounded-lg bg-[#2AB5A5]/10 flex items-center justify-center text-[#2AB5A5] mb-3 group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="font-semibold mb-1">{feature.title}</h3>
                <p className="text-sm text-[#B4B4CC]">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Architecture */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 font-[family-name:var(--font-heading)]">
              Technical <span className="text-gradient">Architecture</span>
            </h2>
            <p className="text-lg text-[#B4B4CC] max-w-2xl mx-auto">
              Built on modern, proven technologies for reliability and performance.
            </p>
          </div>

          <ArchitectureDiagram />
        </div>
      </section>

      {/* Download Section */}
      <section className="py-20 relative bg-[#0A0B0F]">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#3B82F6]/5 to-transparent" />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 font-[family-name:var(--font-heading)]">
              Download <span className="text-gradient">NitroStudio</span>
            </h2>
            <p className="text-lg text-[#B4B4CC]">
              Available now for macOS. Windows and Linux coming soon.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
            {/* macOS */}
            <div className="relative group">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-[#3B82F6] to-[#2AB5A5] rounded-xl opacity-50 group-hover:opacity-100 blur transition-all duration-300" />
              <div className="relative bg-[#0E0F14] border border-[#2A2A35] rounded-xl p-8 h-full">
                <div className="flex flex-col items-center text-center h-full">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#3B82F6]/20 to-[#2AB5A5]/20 flex items-center justify-center mb-6 border border-[#2A2A35]">
                    <AppleIcon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2 font-[family-name:var(--font-heading)]">macOS</h3>
                  <p className="text-sm text-[#B4B4CC] mb-1">Apple Silicon (M1/M2/M3/M4)</p>
                  <p className="text-xs text-[#6B7280] mb-4">Version 1.0.0 • 85 MB</p>
                  
                  <div className="mt-auto w-full space-y-3">
                    <a
                      href="/NitroStudio-1.0.0-macos-arm64.dmg"
                      download
                      className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-r from-[#3B82F6] to-[#2AB5A5] text-white font-medium hover:shadow-lg hover:shadow-[#2AB5A5]/20 transition-all duration-300"
                    >
                      <Icons.Download />
                      Download for Mac
                    </a>
                    
                    <div className="text-left bg-[#0A0B0E] rounded-lg p-3 border border-[#2A2A35]/50">
                      <p className="text-[10px] text-[#6B7280] mb-1 uppercase tracking-wider">After installation, run:</p>
                      <div className="flex items-center justify-between gap-2">
                        <code className="text-[11px] text-[#2AB5A5] font-mono truncate flex-1">xattr -cr /Applications/NitroStudio.app</code>
                        <button
                          onClick={copyCommand}
                          className="p-1 text-[#6B7280] hover:text-[#2AB5A5] transition-colors flex-shrink-0"
                          title="Copy command"
                        >
                          {copied ? <Icons.Check /> : <Icons.Copy />}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Windows */}
            <div className="relative">
              <div className="bg-[#0E0F14] border border-[#2A2A35]/50 rounded-xl p-8 h-full opacity-60">
                <div className="flex flex-col items-center text-center h-full">
                  <div className="w-16 h-16 rounded-2xl bg-[#1B1B20] flex items-center justify-center mb-6 border border-[#2A2A35]/50">
                    <WindowsIcon className="w-8 h-8 text-[#6B7280]" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2 font-[family-name:var(--font-heading)] text-[#B4B4CC]">Windows</h3>
                  <p className="text-sm text-[#6B7280] mb-1">64-bit (x86_64)</p>
                  <p className="text-xs text-[#6B7280] mb-4">Coming Soon</p>
                  
                  <div className="mt-auto w-full">
                    <button
                      disabled
                      className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#1B1B20] text-[#6B7280] font-medium cursor-not-allowed border border-[#2A2A35]/50"
                    >
                      Coming Soon
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Linux */}
            <div className="relative">
              <div className="bg-[#0E0F14] border border-[#2A2A35]/50 rounded-xl p-8 h-full opacity-60">
                <div className="flex flex-col items-center text-center h-full">
                  <div className="w-16 h-16 rounded-2xl bg-[#1B1B20] flex items-center justify-center mb-6 border border-[#2A2A35]/50">
                    <LinuxIcon className="w-8 h-8 text-[#6B7280]" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2 font-[family-name:var(--font-heading)] text-[#B4B4CC]">Linux</h3>
                  <p className="text-sm text-[#6B7280] mb-1">AppImage / .deb</p>
                  <p className="text-xs text-[#6B7280] mb-4">Coming Soon</p>
                  
                  <div className="mt-auto w-full">
                    <button
                      disabled
                      className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#1B1B20] text-[#6B7280] font-medium cursor-not-allowed border border-[#2A2A35]/50"
                    >
                      Coming Soon
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* System Requirements */}
          <div className="bg-[#0E0F14] border border-[#2A2A35]/50 rounded-xl p-8">
            <h3 className="text-lg font-semibold mb-6 font-[family-name:var(--font-heading)]">
              System Requirements
              </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-sm">
                <div>
                <p className="text-[#6B7280] mb-1">Operating System</p>
                <p className="text-[#E5E7EB]">macOS 12.0+</p>
                </div>
                <div>
                <p className="text-[#6B7280] mb-1">Processor</p>
                <p className="text-[#E5E7EB]">Apple Silicon</p>
                </div>
                <div>
                <p className="text-[#6B7280] mb-1">Memory</p>
                <p className="text-[#E5E7EB]">4 GB RAM</p>
                </div>
                <div>
                <p className="text-[#6B7280] mb-1">Storage</p>
                <p className="text-[#E5E7EB]">200 MB</p>
                </div>
              </div>
            </div>
          </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#3B82F6]/10 via-transparent to-[#2AB5A5]/10" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(95,95,255,0.15)_0%,transparent_50%)]" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 font-[family-name:var(--font-heading)]">
            Ready to Build <span className="text-gradient">Better MCP Apps</span>?
          </h2>
          <p className="text-lg text-[#B4B4CC] mb-10 max-w-2xl mx-auto">
            Download NitroStudio and experience the most powerful MCP development environment.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="/NitroStudio-1.0.0-macos-arm64.dmg"
              download
              className="group relative px-8 py-4 gradient-action text-white font-semibold rounded-[4px] overflow-hidden flex items-center gap-2 text-lg shadow-lg shadow-[#3B82F6]/20 hover:shadow-[#3B82F6]/40 transition-all duration-300"
            >
              <span className="relative z-10 flex items-center gap-2">
                <Icons.Download />
                Download NitroStudio
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-[#2AB5A5] to-[#5F5FFF] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </a>
            <a
              href="https://docs.nitrostack.ai/studio"
              target="_blank"
              rel="noopener noreferrer"
              className="group px-8 py-4 bg-[#1B1B20] border border-[#2A2A35] text-white font-semibold rounded-[4px] hover:bg-[#252530] hover:border-[#2AB5A5]/50 transition-all duration-300 text-lg"
            >
              Read the Docs
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#2A2A35] py-8 bg-[#0A0B0F]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Image
                src="/assets/nitrostack-logo.png"
                alt="NitroStack"
                width={24}
                height={24}
              />
              <span className="text-sm text-[#6B7280]">© {new Date().getFullYear()} NitroStack Inc.</span>
            </div>
            <div className="flex items-center gap-6 text-sm text-[#6B7280]">
              <a href="https://docs.nitrostack.ai" className="hover:text-white transition-colors">Docs</a>
              <a href="https://github.com/nitrostackai" className="hover:text-white transition-colors">GitHub</a>
              <a href="https://x.com/nitrostackai" className="hover:text-white transition-colors">Twitter</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
