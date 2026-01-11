'use client';

import { useEffect, useState, useRef, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import dynamic from 'next/dynamic';

// Dynamic import for Three.js scene to avoid SSR issues
const HeroScene = dynamic(() => import('./components/HeroScene'), {
  ssr: false,
  loading: () => <div className="absolute inset-0 -z-10 bg-[#0E0F14]" />,
});

// Icons - Custom SVG components for clean, professional look
const Icons = {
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
  Terminal: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="4 17 10 11 4 5" />
      <line x1="12" x2="20" y1="19" y2="19" />
    </svg>
  ),
  Code: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  ),
  Cloud: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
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
  Layers: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 2 7 12 12 22 7 12 2" />
      <polyline points="2 17 12 22 22 17" />
      <polyline points="2 12 12 17 22 12" />
    </svg>
  ),
  GitBranch: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="6" x2="6" y1="3" y2="15" />
      <circle cx="18" cy="6" r="3" />
      <circle cx="6" cy="18" r="3" />
      <path d="M18 9a9 9 0 0 1-9 9" />
    </svg>
  ),
  Box: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
      <path d="m3.3 7 8.7 5 8.7-5" />
      <path d="M12 22V12" />
    </svg>
  ),
  MessageSquare: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  ),
  Activity: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
    </svg>
  ),
  Globe: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <line x1="2" x2="22" y1="12" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  ),
  Server: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="8" x="2" y="2" rx="2" ry="2" />
      <rect width="20" height="8" x="2" y="14" rx="2" ry="2" />
      <line x1="6" x2="6.01" y1="6" y2="6" />
      <line x1="6" x2="6.01" y1="18" y2="18" />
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
  Workflow: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="8" height="8" x="3" y="3" rx="2" />
      <path d="M7 11v4a2 2 0 0 0 2 2h4" />
      <rect width="8" height="8" x="13" y="13" rx="2" />
    </svg>
  ),
  Menu: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="4" x2="20" y1="12" y2="12" />
      <line x1="4" x2="20" y1="6" y2="6" />
      <line x1="4" x2="20" y1="18" y2="18" />
    </svg>
  ),
  X: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  ),
  ExternalLink: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" x2="21" y1="14" y2="3" />
    </svg>
  ),
  GitHub: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
    </svg>
  ),
  YouTube: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
    </svg>
  ),
  X: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
  ),
  Discord: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189z"/>
    </svg>
  ),
  LinkedIn: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  ),
  Sparkles: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>
      <path d="M5 3v4"/>
      <path d="M19 17v4"/>
      <path d="M3 5h4"/>
      <path d="M17 19h4"/>
    </svg>
  ),
};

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

// Animated counter hook
function useCounter(end: number, duration: number = 2000, isVisible: boolean) {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    if (!isVisible) return;
    
    let startTime: number;
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      setCount(Math.floor(progress * end));
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    
    requestAnimationFrame(animate);
  }, [end, duration, isVisible]);

  return count;
}

// Floating orb decoration component
function FloatingOrb({ className, delay = 0 }: { className: string; delay?: number }) {
  return (
    <div 
      className={`absolute rounded-full blur-3xl animate-float pointer-events-none ${className}`}
      style={{ animationDelay: `${delay}s` }}
    />
  );
}

// Rotating text component for hero
function RotatingText() {
  const statements = [
    "AI Agents",
    "MCP Servers",
    "Intelligent Tools",
    "Agentic Apps",
  ];
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % statements.length);
        setIsAnimating(false);
      }, 500);
    }, 3000);
    
    return () => clearInterval(interval);
  }, [statements.length]);
  
  return (
    <span 
      className="inline-block opacity-0 animate-slide-up"
      style={{ animationDelay: '450ms', animationFillMode: 'forwards' }}
    >
      <span className="relative inline-block">
        <span 
          className={`text-gradient transition-all duration-500 whitespace-nowrap ${
            isAnimating ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'
          }`}
        >
          {statements[currentIndex]}
        </span>
        <span className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-[#3B82F6] via-[#2AB5A5] to-[#3B82F6] rounded-full opacity-60" />
      </span>
    </span>
  );
}

// Animated grid background
function GridBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(42,181,165,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(42,181,165,0.03)_1px,transparent_1px)] bg-[size:60px_60px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />
    </div>
  );
}

// Glowing line decoration
function GlowingLine({ className }: { className: string }) {
  return (
    <div className={`absolute h-px bg-gradient-to-r from-transparent via-[#2AB5A5] to-transparent animate-pulse ${className}`} />
  );
}

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    setMounted(true);
    
    // Track scroll for header background
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    
    // Track mouse for parallax effects
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      });
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0b0e] text-[#E5E7EB] overflow-x-hidden overflow-y-auto">
      {/* Global decorative elements - subtle, hidden on mobile to prevent overflow */}
      <FloatingOrb className="hidden md:block w-[500px] h-[500px] bg-[#3B82F6]/5 top-[-200px] left-[-200px]" />
      <FloatingOrb className="hidden md:block w-[300px] h-[300px] bg-[#2AB5A5]/5 top-[60%] right-[-100px]" delay={2} />

      {/* Navigation - transparent at top, semi-transparent black on scroll */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-[#0a0b0e]/90 backdrop-blur-xl border-b border-[#2A2A35]/50' 
          : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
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

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              <NavLink href="#platform">Platform</NavLink>
              <NavLink href="#features">Features</NavLink>
              <NavLink href="#use-cases">Use Cases</NavLink>
              <NavLink href="https://docs.nitrostack.ai" external>Docs</NavLink>
              <NavLink href="https://blog.nitrostack.ai" external>Blog</NavLink>
            </div>

            {/* CTA Buttons */}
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
                href="https://docs.nitrostack.ai"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative px-4 py-2 gradient-action text-white font-medium rounded-[4px] overflow-hidden text-sm"
              >
                <span className="relative z-10">Get Started</span>
                <div className="absolute inset-0 bg-gradient-to-r from-[#2AB5A5] to-[#3B82F6] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-[#B4B4CC] hover:text-white transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <Icons.X /> : <Icons.Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#0E0F14]/95 backdrop-blur-xl border-t border-[#2A2A35]/50 animate-slide-down">
            <div className="px-6 py-4 space-y-4">
              <MobileNavLink href="#platform" onClick={() => setMobileMenuOpen(false)}>Platform</MobileNavLink>
              <MobileNavLink href="#features" onClick={() => setMobileMenuOpen(false)}>Features</MobileNavLink>
              <MobileNavLink href="#use-cases" onClick={() => setMobileMenuOpen(false)}>Use Cases</MobileNavLink>
              <MobileNavLink href="https://docs.nitrostack.ai" external onClick={() => setMobileMenuOpen(false)}>Docs</MobileNavLink>
              <MobileNavLink href="https://blog.nitrostack.ai" external onClick={() => setMobileMenuOpen(false)}>Blog</MobileNavLink>
              <div className="pt-4 border-t border-[#2A2A35]">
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

      {/* Hero Section - extends under navigation */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-[#0a0b0e]">
        <HeroScene />
        
        {/* Subtle background gradient */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(42,181,165,0.08)_0%,transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(59,130,246,0.06)_0%,transparent_40%)]" />
        
        {/* Refined grid background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(42,181,165,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(42,181,165,0.02)_1px,transparent_1px)] bg-[size:80px_80px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_70%)]" />
        </div>
        
        {/* CSS Animated Decorations - subtle and refined, contained to prevent overflow */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Subtle central glow - responsive sizing */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] md:w-[600px] md:h-[600px] lg:w-[800px] lg:h-[800px]">
            <div className="absolute inset-0 rounded-full bg-gradient-radial from-[#2AB5A5]/8 via-transparent to-transparent" />
          </div>
          
          {/* Single subtle orbiting ring - hidden on mobile */}
          <div className="hidden md:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] lg:w-[500px] lg:h-[500px] animate-spin-slow opacity-20">
            <div className="absolute inset-0 rounded-full border border-[#2AB5A5]/20" style={{ transform: 'rotateX(70deg)' }} />
          </div>
          
          {/* Minimal floating particles - hidden on mobile */}
          <div className="hidden sm:block absolute top-[25%] left-[20%] w-1.5 h-1.5 rounded-full bg-[#2AB5A5] animate-float opacity-30" style={{ animationDelay: '0s' }} />
          <div className="hidden sm:block absolute top-[35%] right-[25%] w-1 h-1 rounded-full bg-[#3B82F6] animate-float opacity-25" style={{ animationDelay: '1.5s' }} />
          <div className="hidden sm:block absolute bottom-[30%] left-[30%] w-1 h-1 rounded-full bg-[#2AB5A5] animate-float opacity-20" style={{ animationDelay: '3s' }} />
          <div className="hidden sm:block absolute bottom-[35%] right-[20%] w-1.5 h-1.5 rounded-full bg-[#3B82F6] animate-float opacity-25" style={{ animationDelay: '2s' }} />
        </div>
        
        <div 
          className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center w-full"
        >
          {/* Version Badge */}
          <div 
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#14151a]/80 backdrop-blur-sm border border-[#1f2028] mb-8 opacity-0 animate-fade-in group hover:border-[#2AB5A5]/40 transition-colors cursor-default"
            style={{ animationDelay: '200ms', animationFillMode: 'forwards' }}
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#2AB5A5] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#2AB5A5]"></span>
            </span>
            <span className="text-sm text-[#9CA3AF] group-hover:text-white transition-colors">v1.0 Now Available</span>
          </div>

          {/* Main Heading with rotating statements */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 font-[family-name:var(--font-heading)]">
            <span 
              className="inline-block opacity-0 animate-slide-up text-[#E5E7EB]"
              style={{ animationDelay: '300ms', animationFillMode: 'forwards' }}
            >
              Build the Future of
            </span>
            <br />
            <RotatingText />
          </h1>

          {/* Subheading */}
          <p 
            className="text-lg md:text-xl text-[#9CA3AF] max-w-3xl mx-auto mb-10 leading-relaxed opacity-0 animate-fade-in-up font-[family-name:var(--font-body)]"
            style={{ animationDelay: '600ms', animationFillMode: 'forwards' }}
          >
            The complete platform to build, test, deploy, and serve{' '}
            <span className="text-[#E5E7EB] font-medium">Model Context Protocol</span>{' '}
            applications. Production-ready from day one.
          </p>

          {/* CTA Buttons */}
          <div 
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 opacity-0 animate-fade-in-up"
            style={{ animationDelay: '750ms', animationFillMode: 'forwards' }}
          >
            <a
              href="https://docs.nitrostack.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative px-8 py-4 gradient-action text-white font-semibold rounded-[4px] overflow-hidden flex items-center gap-2 text-lg shadow-lg shadow-[#3B82F6]/20 hover:shadow-[#3B82F6]/40 transition-shadow duration-300"
            >
              <span className="relative z-10 flex items-center gap-2">
                Start Building
                <span className="group-hover:translate-x-1 transition-transform duration-300">
                  <Icons.ArrowRight />
                </span>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-[#2AB5A5] to-[#5F5FFF] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </a>
            <a
              href="https://nitrochat-nitro-chat-5-693a4a06.default.nitrocloud.ai/"
              target="_blank"
              rel="noopener noreferrer"
              className="group px-8 py-4 bg-[#1B1B20]/80 backdrop-blur-sm border border-[#2A2A35] text-white font-semibold rounded-[4px] hover:bg-[#252530] hover:border-[#2AB5A5]/50 transition-all duration-300 text-lg relative overflow-hidden"
            >
              <span className="relative z-10">View Live Demo</span>
              <div className="absolute inset-0 bg-gradient-to-r from-[#2AB5A5]/10 to-[#3B82F6]/10 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500" />
            </a>
          </div>

          {/* Pipeline Steps with stagger */}
          <div 
            className="max-w-4xl mx-auto opacity-0 animate-fade-in-up"
            style={{ animationDelay: '900ms', animationFillMode: 'forwards' }}
          >
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 glass rounded-lg relative">
              {/* Connection lines between steps */}
              <div className="hidden md:block absolute top-1/2 left-[25%] right-[75%] h-px bg-gradient-to-r from-transparent via-[#2AB5A5]/30 to-transparent" />
              <div className="hidden md:block absolute top-1/2 left-[50%] right-[50%] w-[25%] h-px bg-gradient-to-r from-transparent via-[#3B82F6]/30 to-transparent" />
              <div className="hidden md:block absolute top-1/2 right-[25%] left-[75%] h-px bg-gradient-to-r from-transparent via-[#2AB5A5]/30 to-transparent" />
              
              <PipelineStep logo="/assets/nitrostack-logo.png" label="Build" sub="NitroStack SDK" delay={0} />
              <PipelineStep logo="/assets/nitrostudio-logo.png" label="Test" sub="NitroStudio" delay={0.1} />
              <PipelineStep logo="/assets/nitrocloud-logo.png" label="Deploy" sub="NitroCloud" delay={0.2} />
              <PipelineStep logo="/assets/nitrochat-logo.png" label="Serve" sub="NitroChat" delay={0.3} />
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 opacity-0 animate-fade-in" style={{ animationDelay: '1200ms', animationFillMode: 'forwards' }}>
          <div className="w-6 h-10 border-2 border-[#2A2A35] rounded-full flex justify-center p-2 group hover:border-[#2AB5A5]/50 transition-colors cursor-pointer">
            <div className="w-1 h-3 bg-[#2AB5A5] rounded-full animate-bounce" />
          </div>
        </div>
      </section>

      {/* What is MCP Section */}
      <MCPSection />

      {/* Platform Section */}
      <PlatformSection />

      {/* Stats Section */}
      <StatsSection />

      {/* Features Section */}
      <FeaturesSection />

      {/* Use Cases Section */}
      <UseCasesSection />

      {/* CTA Section */}
      <CTASection />

      {/* Footer */}
      <Footer />
    </div>
  );
}

// MCP Explanation Section
function MCPSection() {
  const { ref, isVisible } = useScrollAnimation();
  
  return (
    <section ref={ref} className="py-20 md:py-32 relative overflow-hidden">
      <GridBackground />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0E0F14] via-[#0E0F14] to-[#121217]" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 font-[family-name:var(--font-heading)]">
            The <span className="text-gradient">Missing Link</span> for AI Applications
          </h2>
          <p className="text-lg text-[#B4B4CC] font-[family-name:var(--font-body)]">
            Large Language Models are powerful but isolated. MCP gives them the ability to interact with your data, tools, and the real world.
          </p>
        </div>

        {/* MCP Connection Diagram */}
        <div className={`max-w-4xl mx-auto transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="glass rounded-lg p-8 md:p-12 relative overflow-hidden">
            {/* Animated background effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#3B82F6]/5 via-transparent to-[#2AB5A5]/5 animate-gradient-shift" />
            
            <div className="grid md:grid-cols-3 items-center gap-8 relative z-10">
              {/* LLM Side */}
              <div className="flex flex-col items-center text-center group">
                <div className="w-20 h-20 rounded-lg gradient-action flex items-center justify-center mb-4 shadow-lg shadow-[#3B82F6]/20 group-hover:scale-110 group-hover:shadow-[#3B82F6]/40 transition-all duration-300">
                  <Icons.Cpu />
                </div>
                <h3 className="text-xl font-semibold mb-2 font-[family-name:var(--font-heading)]">Intelligence</h3>
                <p className="text-sm text-[#B4B4CC]">Claude, GPT, Gemini</p>
              </div>

              {/* MCP Bridge */}
              <div className="flex flex-col items-center">
                <div className="hidden md:flex items-center justify-center w-full mb-4">
                  <div className="flex-1 h-px bg-gradient-to-r from-transparent via-[#3B82F6] to-transparent animate-pulse" />
                  <div className="px-4 py-2 rounded-full bg-[#1B1B20] border border-[#2AB5A5] text-xs font-mono text-[#2AB5A5] animate-glow">
                    MCP
                  </div>
                  <div className="flex-1 h-px bg-gradient-to-r from-transparent via-[#2AB5A5] to-transparent animate-pulse" />
                </div>
                <a
                  href="https://nitrochat-nitro-chat-5-693a4a06.default.nitrocloud.ai/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2 px-6 py-3 bg-white text-[#121217] rounded-[4px] font-semibold shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300"
                >
                  <Icons.Zap />
                  <span>Try FlyTicket.ai</span>
                  <span className="group-hover:translate-x-1 transition-transform">
                    <Icons.ArrowRight />
                  </span>
                </a>
                <p className="text-xs text-[#2AB5A5] mt-2">Live Full-Stack MCP Demo</p>
              </div>

              {/* Capability Side */}
              <div className="flex flex-col items-center text-center group">
                <div className="w-20 h-20 rounded-lg bg-gradient-to-br from-[#2AB5A5] to-[#0A9CA9] flex items-center justify-center mb-4 shadow-lg shadow-[#2AB5A5]/20 group-hover:scale-110 group-hover:shadow-[#2AB5A5]/40 transition-all duration-300">
                  <Icons.Server />
                </div>
                <h3 className="text-xl font-semibold mb-2 font-[family-name:var(--font-heading)]">Capability</h3>
                <p className="text-sm text-[#B4B4CC]">Data, APIs, Actions</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Platform Section
function PlatformSection() {
  const { ref, isVisible } = useScrollAnimation();
  
  return (
    <section id="platform" ref={ref} className="py-24 md:py-32 relative">
      <GridBackground />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className={`text-center mb-20 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1B1B20] border border-[#2A2A35] mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#3B82F6] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#3B82F6]"></span>
            </span>
            <span className="text-sm text-[#B4B4CC]">The Complete Solution</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 font-[family-name:var(--font-heading)]">
            Four Products. <span className="text-gradient">One Platform.</span>
          </h2>
          <p className="text-lg text-[#B4B4CC] max-w-2xl mx-auto font-[family-name:var(--font-body)]">
            From your first line of code to serving millions of users, NitroStack has you covered.
          </p>
        </div>

        <div className="space-y-32">
          {/* SDK */}
          <ProductBlock
            title="NitroStack SDK"
            subtitle="The Framework"
            description="Build scalable, production-ready MCP servers with a modular, decorator-based architecture. Type-safe, extensible, and designed for teams."
            logo="/assets/nitrostack-logo.png"
            features={[
              "Decorator-based API (@Tool, @Widget, @Resource)",
              "Built-in authentication (JWT, OAuth 2.1)",
              "Type-safe with Zod schema validation",
              "First-class Next.js widget integration"
            ]}
            ctaText="Read the Docs"
            ctaLink="https://docs.nitrostack.ai"
            secondaryCtaText="View Templates"
            secondaryCtaLink="https://docs.nitrostack.ai/templates/starter"
            align="left"
          >
            <AnimatedCodePreview />
          </ProductBlock>

          {/* Studio */}
          <ProductBlock
            title="NitroStudio"
            subtitle="The Workbench"
            description="A dedicated development environment for building and testing MCP tools and widgets. See your changes in real-time, test authentication flows, and debug with confidence."
            logo="/assets/nitrostudio-logo.png"
            features={[
              "Browser-based widget preview",
              "Built-in MCP client for testing",
              "Real-time tool and resource inspection",
              "Integrated authentication testing"
            ]}
            ctaText="Download Studio"
            ctaLink="/studio"
            secondaryCtaText="Documentation"
            secondaryCtaLink="https://docs.nitrostack.ai/studio"
            align="right"
          >
            <AnimatedStudioPreview />
          </ProductBlock>

          {/* Cloud */}
          <ProductBlock
            title="NitroCloud"
            subtitle="The Platform"
            description="Deploy your MCP servers with one click. Auto-scaling infrastructure, real-time logs, custom domains, and enterprise-grade security out of the box."
            logo="/assets/nitrocloud-logo.png"
            features={[
              "One-click GitHub deployment",
              "Auto-scaling managed infrastructure",
              "Real-time logs and monitoring",
              "Custom domains with SSL"
            ]}
            ctaText="Open NitroCloud"
            ctaLink="https://nitrocloud.ai"
            secondaryCtaText="See Live Demo"
            secondaryCtaLink="https://pizzaz-693abea0.default.nitrocloud.ai/"
            align="left"
          >
            <AnimatedCloudPreview />
          </ProductBlock>

          {/* Chat */}
          <ProductBlock
            title="NitroChat"
            subtitle="The Client"
            description="A managed, web-based SSE client for your MCP servers. Share your AI agents with anyone via a simple link. Embeddable, customizable, and mobile responsive."
            logo="/assets/nitrochat-logo.png"
            features={[
              "Zero-setup web client",
              "Embeddable and shareable",
              "Built-in auth and persistence",
              "Mobile responsive design"
            ]}
            ctaText="Try FlyTicket.ai"
            ctaLink="https://nitrochat-nitro-chat-5-693a4a06.default.nitrocloud.ai/"
            secondaryCtaText="Try Pizzaz.ai embed"
            secondaryCtaLink="https://nitrochat-pizzaz-chat-693ac0af.default.nitrocloud.ai/ty-embed"
            align="right"
          >
            <AnimatedChatPreview />
          </ProductBlock>
        </div>
      </div>
    </section>
  );
}

// Stats Section
function StatsSection() {
  const { ref, isVisible } = useScrollAnimation();
  
  const requests = useCounter(1200000, 2000, isVisible);
  const latency = useCounter(45, 1500, isVisible);
  const uptime = useCounter(99, 1000, isVisible);
  const regions = useCounter(12, 1000, isVisible);

  return (
    <section ref={ref} className="py-24 relative bg-[#0A0B0F]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.08)_0%,transparent_60%)]" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className={`grid grid-cols-2 md:grid-cols-4 gap-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <StatCard label="Monthly Requests" value={`${(requests / 1000000).toFixed(1)}M+`} />
          <StatCard label="Avg Latency" value={`${latency}ms`} />
          <StatCard label="Uptime SLA" value={`${uptime}.99%`} />
          <StatCard label="Global Regions" value={regions.toString()} />
        </div>
      </div>
    </section>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="text-center group">
      <div className="text-3xl md:text-4xl lg:text-5xl font-bold text-gradient mb-2 group-hover:scale-110 transition-transform duration-300">{value}</div>
      <div className="text-sm text-[#B4B4CC]">{label}</div>
    </div>
  );
}

// Features Section
function FeaturesSection() {
  const { ref, isVisible } = useScrollAnimation();
  
  return (
    <section id="features" ref={ref} className="py-20 md:py-32 relative bg-[#0A0B0F]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(42,181,165,0.08)_0%,transparent_70%)]" />
      <GridBackground />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 font-[family-name:var(--font-heading)]">
            Built for <span className="text-gradient">Production</span>
          </h2>
          <p className="text-lg text-[#B4B4CC] max-w-2xl mx-auto">
            Every feature designed with enterprise requirements in mind.
          </p>
        </div>

        <div className={`grid md:grid-cols-2 lg:grid-cols-3 gap-6 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
          <FeatureCard icon={<Icons.Shield />} title="Enterprise Security" description="OAuth 2.1, JWT authentication, role-based access control, and audit logging built-in from day one." delay={0} />
          <FeatureCard icon={<Icons.Zap />} title="Blazing Fast" description="Optimized for performance with SSE streaming, connection pooling, and intelligent caching strategies." delay={0.1} />
          <FeatureCard icon={<Icons.Layers />} title="Modular Architecture" description="Decorator-based design enables clean separation of concerns and easy testing at every layer." delay={0.2} />
          <FeatureCard icon={<Icons.Activity />} title="Observable" description="Comprehensive metrics, distributed tracing, and structured logging for full system visibility." delay={0.3} />
          <FeatureCard icon={<Icons.GitBranch />} title="Version Control" description="Git-native deployments with preview environments, rollbacks, and branch-based staging." delay={0.4} />
          <FeatureCard icon={<Icons.Globe />} title="Global Edge" description="Deploy to regions worldwide with automatic failover and intelligent traffic routing." delay={0.5} />
        </div>
      </div>
    </section>
  );
}

// Use Cases Section
function UseCasesSection() {
  const { ref, isVisible } = useScrollAnimation();
  
  return (
    <section id="use-cases" ref={ref} className="py-20 md:py-32 relative">
      <GridBackground />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 font-[family-name:var(--font-heading)]">
            Build <span className="text-gradient">What&apos;s Next</span>
          </h2>
          <p className="text-lg text-[#B4B4CC] max-w-2xl mx-auto">
            From autonomous agents to enterprise integrations, accelerate your AI development.
          </p>
        </div>

        <div className={`grid md:grid-cols-2 lg:grid-cols-3 gap-6 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
          <UseCaseCard icon={<Icons.Cpu />} title="Full-Stack AI Apps" description="Deploy interactive applications that run natively inside LLM contexts like Claude and ChatGPT." delay={0} />
          <UseCaseCard icon={<Icons.Server />} title="Data Connectors" description="Create robust connectors that bridge proprietary systems with modern AI models." delay={0.1} />
          <UseCaseCard icon={<Icons.Shield />} title="Secure Internal Tools" description="Build protected dashboards and workflows accessible only to your organization." delay={0.2} />
          <UseCaseCard icon={<Icons.Activity />} title="Monitoring Dashboards" description="Develop real-time monitoring interfaces for AI systems and infrastructure." delay={0.3} />
          <UseCaseCard icon={<Icons.MessageSquare />} title="Intelligent Assistants" description="Launch context-aware assistants with built-in memory and domain expertise." delay={0.4} />
          <UseCaseCard icon={<Icons.Workflow />} title="Agentic Workflows" description="Compose autonomous multi-step agents that reason, plan, and execute complex tasks." delay={0.5} />
        </div>
      </div>
    </section>
  );
}

// CTA Section
function CTASection() {
  const { ref, isVisible } = useScrollAnimation();
  
  return (
    <section ref={ref} className="py-24 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#3B82F6]/10 via-transparent to-[#2AB5A5]/10" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(95,95,255,0.15)_0%,transparent_50%)]" />
      <FloatingOrb className="hidden md:block w-[300px] h-[300px] bg-[#3B82F6]/20 top-[10%] right-[10%]" />
      <FloatingOrb className="hidden md:block w-[200px] h-[200px] bg-[#2AB5A5]/20 bottom-[10%] left-[10%]" delay={1} />
      
      <div className={`max-w-4xl mx-auto px-4 sm:px-6 relative z-10 text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 font-[family-name:var(--font-heading)]">
          Ready to Build the <span className="text-gradient">Future</span>?
        </h2>
        <p className="text-lg text-[#B4B4CC] mb-10 max-w-2xl mx-auto">
          Join developers building the next generation of AI applications with the only full-stack MCP platform.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="https://docs.nitrostack.ai"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative px-8 py-4 gradient-action text-white font-semibold rounded-[4px] overflow-hidden flex items-center gap-2 text-lg shadow-lg shadow-[#3B82F6]/20 hover:shadow-[#3B82F6]/40 transition-all duration-300"
          >
            <span className="relative z-10 flex items-center gap-2">
              Start Building Now
              <span className="group-hover:translate-x-1 transition-transform">
                <Icons.ArrowRight />
              </span>
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-[#2AB5A5] to-[#5F5FFF] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </a>
          <a
            href="https://nitrocloud.ai"
            target="_blank"
            rel="noopener noreferrer"
            className="group px-8 py-4 bg-[#1B1B20] border border-[#2A2A35] text-white font-semibold rounded-[4px] hover:bg-[#252530] hover:border-[#2AB5A5]/50 transition-all duration-300 text-lg relative overflow-hidden"
          >
            <span className="relative z-10">Deploy to Cloud</span>
            <div className="absolute inset-0 bg-gradient-to-r from-[#2AB5A5]/10 to-[#3B82F6]/10 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500" />
          </a>
        </div>
      </div>
    </section>
  );
}

// Footer
function Footer() {
  return (
    <footer className="border-t border-[#2A2A35] py-16 bg-[#0A0B0F]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-4 group">
              <Image
                src="/assets/nitrostack-logo.png"
                alt="NitroStack"
                width={32}
                height={32}
                className="group-hover:scale-110 transition-transform duration-300"
              />
              <span className="text-lg font-bold font-[family-name:var(--font-heading)]">
                Nitro<span className="text-gradient">Stack</span>
              </span>
            </Link>
            <p className="text-sm text-[#B4B4CC] max-w-sm leading-relaxed mb-6">
              The complete platform for Model Context Protocol development. Build, test, deploy, and serve AI applications with confidence.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://github.com/nitrostackai"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#B4B4CC] hover:text-white hover:scale-110 transition-all duration-300"
                aria-label="GitHub"
              >
                <Icons.GitHub />
              </a>
              <a
                href="https://www.youtube.com/@nitrostackai"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#B4B4CC] hover:text-white hover:scale-110 transition-all duration-300"
                aria-label="YouTube"
              >
                <Icons.YouTube />
              </a>
              <a
                href="https://x.com/nitrostackai"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#B4B4CC] hover:text-white hover:scale-110 transition-all duration-300"
                aria-label="X"
              >
                <Icons.X />
              </a>
              <a
                href="https://discord.com/users/1454065732751986851"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#B4B4CC] hover:text-white hover:scale-110 transition-all duration-300"
                aria-label="Discord"
              >
                <Icons.Discord />
              </a>
              <a
                href="https://linkedin.com/company/nitrostack-ai"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#B4B4CC] hover:text-white hover:scale-110 transition-all duration-300"
                aria-label="LinkedIn"
              >
                <Icons.LinkedIn />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-sm uppercase tracking-wider text-[#B4B4CC]">Platform</h3>
            <ul className="space-y-3 text-sm">
              <li><FooterLink href="https://docs.nitrostack.ai">NitroStack SDK</FooterLink></li>
              <li><FooterLink href="/studio">NitroStudio</FooterLink></li>
              <li><FooterLink href="https://nitrocloud.ai">NitroCloud</FooterLink></li>
              <li><FooterLink href="https://nitrocloud.ai/products/nitrochat">NitroChat</FooterLink></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-sm uppercase tracking-wider text-[#B4B4CC]">Resources</h3>
            <ul className="space-y-3 text-sm">
              <li><FooterLink href="https://docs.nitrostack.ai">Documentation</FooterLink></li>
              <li><FooterLink href="https://docs.nitrostack.ai/templates/starter">Templates</FooterLink></li>
              <li><FooterLink href="https://github.com/nitrostackai">GitHub</FooterLink></li>
              <li><FooterLink href="https://modelcontextprotocol.io">MCP Protocol</FooterLink></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-[#2A2A35] text-center text-sm text-[#B4B4CC]">
          <p>&copy; {new Date().getFullYear()} NitroStack. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

// Component: Navigation Link
function NavLink({ href, children, external }: { href: string; children: React.ReactNode; external?: boolean }) {
  const linkProps = external ? { target: "_blank", rel: "noopener noreferrer" } : {};
  return (
    <a
      href={href}
      className="text-sm text-[#B4B4CC] hover:text-white transition-colors duration-300 relative group"
      {...linkProps}
    >
      {children}
      <span className="absolute -bottom-1 left-0 w-0 h-px bg-gradient-to-r from-[#3B82F6] to-[#2AB5A5] group-hover:w-full transition-all duration-300" />
    </a>
  );
}

// Component: Mobile Navigation Link
function MobileNavLink({ href, children, onClick, external }: { href: string; children: React.ReactNode; onClick: () => void; external?: boolean }) {
  const linkProps = external ? { target: "_blank", rel: "noopener noreferrer" } : {};
  return (
    <a
      href={href}
      onClick={onClick}
      className="block text-[#B4B4CC] hover:text-white transition-colors py-2"
      {...linkProps}
    >
      {children}
    </a>
  );
}

// Component: Footer Link
function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  const isInternal = href.startsWith('/');
  
  if (isInternal) {
    return (
      <Link
        href={href}
        className="text-[#B4B4CC] hover:text-[#2AB5A5] transition-colors duration-300"
      >
        {children}
      </Link>
    );
  }
  
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-[#B4B4CC] hover:text-[#2AB5A5] transition-colors duration-300"
    >
      {children}
    </a>
  );
}

// Component: Pipeline Step with animation
function PipelineStep({ logo, label, sub, delay }: { logo: string; label: string; sub: string; delay: number }) {
  return (
    <div 
      className="flex flex-col items-center p-4 rounded-[4px] bg-[#1B1B20]/50 border border-[#2A2A35] hover:border-[#2AB5A5]/50 transition-all duration-300 group cursor-default animate-fade-in-up relative overflow-hidden"
      style={{ animationDelay: `${1000 + delay * 1000}ms`, animationFillMode: 'forwards' }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#3B82F6]/5 to-[#2AB5A5]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <div className="w-12 h-12 mb-3 group-hover:scale-110 transition-all duration-300 relative z-10">
        <Image
          src={logo}
          alt={label}
          width={48}
          height={48}
          className="object-contain"
        />
      </div>
      <div className="font-semibold text-sm relative z-10 group-hover:text-[#2AB5A5] transition-colors">{label}</div>
      <div className="text-xs text-[#B4B4CC] font-mono mt-1 relative z-10">{sub}</div>
    </div>
  );
}

// Component: Product Block
function ProductBlock({ 
  title, 
  subtitle, 
  description, 
  logo,
  features, 
  ctaText, 
  ctaLink, 
  secondaryCtaText, 
  secondaryCtaLink, 
  align, 
  children 
}: {
  title: string;
  subtitle: string;
  description: string;
  logo: string;
  features: string[];
  ctaText: string;
  ctaLink: string;
  secondaryCtaText?: string;
  secondaryCtaLink?: string;
  align: 'left' | 'right';
  children: React.ReactNode;
}) {
  const { ref, isVisible } = useScrollAnimation(0.2);
  
  return (
    <div 
      ref={ref}
      className={`flex flex-col lg:flex-row items-center gap-12 ${align === 'right' ? 'lg:flex-row-reverse' : ''} transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
    >
      <div className="flex-1 w-full">
        <div className="flex items-center gap-4 mb-6">
          <div className="relative w-14 h-14 hover:scale-110 transition-all duration-300 cursor-default">
            <Image
              src={logo}
              alt={title}
              width={56}
              height={56}
              className="object-contain"
            />
          </div>
          <div>
            <h3 className="text-2xl md:text-3xl font-bold font-[family-name:var(--font-heading)]">{title}</h3>
            <p className="text-[#2AB5A5] font-medium text-sm">{subtitle}</p>
          </div>
        </div>

        <p className="text-[#B4B4CC] text-lg mb-6 leading-relaxed">
          {description}
        </p>

        <ul className="space-y-3 mb-8">
          {features.map((feature, i) => (
            <li 
              key={i} 
              className="flex items-start gap-3 opacity-0 animate-fade-in-left"
              style={{ animationDelay: `${(isVisible ? i * 100 : 0)}ms`, animationFillMode: 'forwards' }}
            >
              <span className="text-[#2AB5A5] mt-0.5"><Icons.Check /></span>
              <span className="text-[#E9E9F0]">{feature}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-4">
          {ctaLink.startsWith('/') ? (
            <Link
              href={ctaLink}
              className="group relative px-6 py-3 gradient-action text-white font-medium rounded-[4px] overflow-hidden flex items-center gap-2 shadow-lg shadow-[#3B82F6]/10 hover:shadow-[#3B82F6]/30 transition-all duration-300"
            >
              <span className="relative z-10 flex items-center gap-2">
                {ctaText}
                <span className="group-hover:translate-x-1 transition-transform">
                  <Icons.ArrowRight />
                </span>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-[#2AB5A5] to-[#5F5FFF] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </Link>
          ) : (
            <a
              href={ctaLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative px-6 py-3 gradient-action text-white font-medium rounded-[4px] overflow-hidden flex items-center gap-2 shadow-lg shadow-[#3B82F6]/10 hover:shadow-[#3B82F6]/30 transition-all duration-300"
            >
              <span className="relative z-10 flex items-center gap-2">
                {ctaText}
                <span className="group-hover:translate-x-1 transition-transform">
                  <Icons.ArrowRight />
                </span>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-[#2AB5A5] to-[#5F5FFF] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </a>
          )}
          {secondaryCtaText && secondaryCtaLink && (
            <a
              href={secondaryCtaLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group px-6 py-3 bg-[#1B1B20] border border-[#2A2A35] text-white font-medium rounded-[4px] hover:bg-[#252530] hover:border-[#2AB5A5]/30 transition-all duration-300 relative overflow-hidden"
            >
              <span className="relative z-10">{secondaryCtaText}</span>
              <div className="absolute inset-0 bg-gradient-to-r from-[#2AB5A5]/5 to-[#3B82F6]/5 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500" />
            </a>
          )}
        </div>
      </div>

      <div className="flex-1 w-full">
        <div className="glass rounded-lg p-1.5 shadow-2xl hover:shadow-[#2AB5A5]/10 transition-shadow duration-500 group">
          <div className="bg-[#1B1B20] rounded-[4px] overflow-hidden min-h-[320px] relative">
            <div className="absolute inset-0 bg-gradient-to-br from-[#3B82F6]/5 to-[#2AB5A5]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

// Component: Animated Code Preview with typing effect
function AnimatedCodePreview() {
  const [displayedLines, setDisplayedLines] = useState(0);
  const { ref, isVisible } = useScrollAnimation();
  
  useEffect(() => {
    if (!isVisible) return;
    
    const timer = setInterval(() => {
      setDisplayedLines(prev => {
        if (prev < 12) return prev + 1;
        return prev;
      });
    }, 100);
    
    return () => clearInterval(timer);
  }, [isVisible]);

  const codeLines = [
    { text: '@Tool', color: '#8B5CF6' },
    { text: '({ name: ', color: '#E9E9F0' },
    { text: "'analyze'", color: '#2AB5A5' },
    { text: ' })', color: '#E9E9F0' },
    { text: '@Widget', color: '#8B5CF6' },
    { text: '(', color: '#E9E9F0' },
    { text: "'dashboard'", color: '#2AB5A5' },
    { text: ')', color: '#E9E9F0' },
    { text: '@UseGuards', color: '#8B5CF6' },
    { text: '(AuthGuard)', color: '#E9E9F0' },
    { text: 'async ', color: '#3B82F6' },
    { text: 'analyze', color: '#F59E0B' },
  ];

  return (
    <div ref={ref} className="p-6 font-mono text-sm h-full relative">
      <div className="flex gap-1.5 mb-4">
        <div className="w-3 h-3 rounded-full bg-[#EF4444] animate-pulse" style={{ animationDelay: '0ms' }} />
        <div className="w-3 h-3 rounded-full bg-[#F59E0B] animate-pulse" style={{ animationDelay: '200ms' }} />
        <div className="w-3 h-3 rounded-full bg-[#2AB5A5] animate-pulse" style={{ animationDelay: '400ms' }} />
      </div>
      <pre className="text-[#B4B4CC] leading-relaxed overflow-hidden">
        <code>
          <span className="text-[#8B5CF6]">@Tool</span>({'{'} name: <span className="text-[#2AB5A5]">&apos;analyze&apos;</span> {'}'}){'\n'}
          <span className="text-[#8B5CF6]">@Widget</span>(<span className="text-[#2AB5A5]">&apos;dashboard&apos;</span>){'\n'}
          <span className="text-[#8B5CF6]">@UseGuards</span>(AuthGuard){'\n'}
          <span className="text-[#3B82F6]">async</span> <span className="text-[#F59E0B]">analyze</span>(input: Input) {'{'}{'\n'}
          {'  '}<span className="text-[#8B5CF6]">const</span> result = <span className="text-[#3B82F6]">await</span> <span className="text-[#3B82F6]">this</span>.service{'\n'}
          {'    '}.process(input);{'\n'}
          {'\n'}
          {'  '}<span className="text-[#8B5CF6]">return</span> {'{'}{'\n'}
          {'    '}data: result,{'\n'}
          {'    '}widget: <span className="text-[#2AB5A5]">&apos;dashboard&apos;</span>{'\n'}
          {'  '}{'}'};{'\n'}
          {'}'}
        </code>
      </pre>
      
      {/* Cursor blink */}
      <span className="inline-block w-2 h-4 bg-[#2AB5A5] animate-blink absolute" style={{ top: '120px', left: '140px' }} />
    </div>
  );
}

// Component: Animated Studio Preview
function AnimatedStudioPreview() {
  const [activeTab, setActiveTab] = useState(0);
  
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTab(prev => (prev + 1) % 3);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="h-full flex flex-col">
      <div className="border-b border-[#2A2A35] p-3 flex items-center justify-between bg-[#0E0F14]">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-[#EF4444]" />
          <div className="w-3 h-3 rounded-full bg-[#F59E0B]" />
          <div className="w-3 h-3 rounded-full bg-[#2AB5A5]" />
        </div>
        <span className="text-xs text-[#B4B4CC] font-mono">NitroStudio</span>
      </div>
      <div className="flex flex-1">
        <div className="w-48 border-r border-[#2A2A35] p-3 bg-[#0E0F14]">
          <div className="space-y-2">
            {['Tools', 'Resources', 'Widgets', 'Auth'].map((item, i) => (
              <div 
                key={item}
                className={`h-2 rounded transition-all duration-300 ${activeTab === i ? 'w-24 bg-[#2AB5A5]/50' : `w-${16 + i * 4} bg-[#2A2A35]`}`}
              />
            ))}
          </div>
        </div>
        <div className="flex-1 p-4 space-y-3">
          <div className="flex gap-2">
            <div className={`px-2 py-1 rounded text-xs transition-all duration-300 ${activeTab === 0 ? 'bg-[#8B5CF6]/30 text-[#8B5CF6] scale-105' : 'bg-[#8B5CF6]/20 text-[#8B5CF6]'}`}>GET /tools</div>
            <div className={`px-2 py-1 rounded text-xs transition-all duration-300 ${activeTab === 0 ? 'bg-[#2AB5A5]/30 text-[#2AB5A5] scale-105' : 'bg-[#2AB5A5]/20 text-[#2AB5A5]'}`}>200 OK</div>
          </div>
          <div className="bg-[#0E0F14] rounded p-3 font-mono text-xs text-[#B4B4CC] overflow-hidden">
            <span className={`inline-block transition-all duration-500 ${activeTab === 1 ? 'translate-x-0 opacity-100' : 'translate-x-4 opacity-50'}`}>
              {'{'} &quot;tools&quot;: [&quot;weather&quot;, &quot;search&quot;] {'}'}
            </span>
          </div>
          <div className={`h-24 border rounded flex items-center justify-center transition-all duration-500 ${activeTab === 2 ? 'bg-[#3B82F6]/20 border-[#3B82F6]/50 scale-105' : 'bg-[#3B82F6]/10 border-[#3B82F6]/20'}`}>
            <span className="text-xs text-[#3B82F6]">Widget Preview</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// Component: Animated Cloud Preview
function AnimatedCloudPreview() {
  const [progress, setProgress] = useState(0);
  const { ref, isVisible } = useScrollAnimation();
  
  useEffect(() => {
    if (!isVisible) return;
    
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) return 0;
        return prev + 2;
      });
    }, 50);
    
    return () => clearInterval(timer);
  }, [isVisible]);

  return (
    <div ref={ref} className="h-full flex flex-col">
      <div className="border-b border-[#2A2A35] p-3 flex items-center justify-between bg-[#0E0F14]">
        <span className="text-sm font-semibold">Dashboard</span>
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#2AB5A5] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#2AB5A5]"></span>
          </span>
          <span className="text-xs text-[#2AB5A5]">Healthy</span>
        </div>
      </div>
      <div className="p-4 grid grid-cols-2 gap-3 flex-1">
        <div className="bg-[#0E0F14] p-4 rounded group hover:bg-[#0E0F14]/80 transition-colors">
          <div className="text-xs text-[#B4B4CC] mb-1">Requests</div>
          <div className="text-2xl font-bold">1.2M</div>
          <div className="h-1.5 w-full bg-[#2A2A35] rounded mt-2 overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-[#3B82F6] to-[#2AB5A5] rounded transition-all duration-300"
              style={{ width: `${Math.min(progress + 20, 100)}%` }}
            />
          </div>
        </div>
        <div className="bg-[#0E0F14] p-4 rounded group hover:bg-[#0E0F14]/80 transition-colors">
          <div className="text-xs text-[#B4B4CC] mb-1">Latency</div>
          <div className="text-2xl font-bold">45ms</div>
          <div className="h-1.5 w-full bg-[#2A2A35] rounded mt-2 overflow-hidden">
            <div 
              className="h-full bg-[#2AB5A5] rounded transition-all duration-300"
              style={{ width: `${Math.min(progress / 2 + 25, 60)}%` }}
            />
          </div>
        </div>
        <div className="col-span-2 bg-[#0E0F14] p-4 rounded">
          <div className="text-xs text-[#B4B4CC] mb-2">Recent Deployments</div>
          <div className="flex justify-between items-center bg-[#1B1B20] p-2 rounded text-sm group hover:bg-[#252530] transition-colors cursor-default">
            <div className="flex items-center gap-2">
              <Icons.GitBranch />
              <span>main</span>
            </div>
            <span className="text-[#2AB5A5] text-xs flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2AB5A5] animate-pulse" />
              Success
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

// Component: Animated Chat Preview
function AnimatedChatPreview() {
  const [showWidget, setShowWidget] = useState(false);
  
  useEffect(() => {
    const timer = setTimeout(() => setShowWidget(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="h-full flex flex-col bg-[#0E0F14]">
      <div className="border-b border-[#2A2A35] p-3 flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#3B82F6] to-[#2AB5A5] animate-pulse" />
        <span className="text-sm font-semibold text-white">NitroChat</span>
      </div>
      <div className="flex-1 p-4 space-y-3 overflow-hidden">
        <div className="flex gap-2 animate-fade-in-left" style={{ animationDelay: '300ms', animationFillMode: 'forwards', opacity: 0 }}>
          <div className="w-6 h-6 rounded-full bg-[#2A2A35] flex-shrink-0" />
          <div className="bg-[#1B1B20] border border-[#2A2A35] p-2 rounded-lg rounded-tl-none max-w-[80%] text-sm text-[#B4B4CC]">
            How can I help you today?
          </div>
        </div>
        <div className="flex gap-2 flex-row-reverse animate-fade-in-right" style={{ animationDelay: '800ms', animationFillMode: 'forwards', opacity: 0 }}>
          <div className="w-6 h-6 rounded-full bg-[#3B82F6] flex-shrink-0" />
          <div className="bg-gradient-to-r from-[#3B82F6] to-[#2AB5A5] text-white p-2 rounded-lg rounded-tr-none max-w-[80%] text-sm">
            Show me the latest stats
          </div>
        </div>
        <div 
          className={`flex gap-2 transition-all duration-500 ${showWidget ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
        >
          <div className="w-6 h-6 rounded-full bg-[#2A2A35] flex-shrink-0" />
          <div className="bg-[#1B1B20] border border-[#2A2A35] p-2 rounded-lg rounded-tl-none w-full">
            <div className="h-16 bg-[#0E0F14] rounded border border-[#2A2A35] flex items-center justify-center text-xs text-[#2AB5A5] animate-pulse">
              Interactive Widget Loading...
            </div>
          </div>
        </div>
      </div>
      <div className="p-3 border-t border-[#2A2A35]">
        <div className="h-8 bg-[#1B1B20] rounded-full relative overflow-hidden border border-[#2A2A35]">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#2A2A35] to-transparent animate-shimmer" />
        </div>
      </div>
    </div>
  );
}

// Component: Feature Card
function FeatureCard({ icon, title, description, delay }: { icon: React.ReactNode; title: string; description: string; delay: number }) {
  return (
    <div 
      className="group p-6 glass rounded-lg hover:border-[#2AB5A5]/30 transition-all duration-500 relative overflow-hidden animate-fade-in-up"
      style={{ animationDelay: `${delay * 1000}ms`, animationFillMode: 'forwards', opacity: 0 }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#3B82F6]/5 to-[#2AB5A5]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="relative z-10">
        <div className="w-12 h-12 rounded-[4px] bg-gradient-to-br from-[#3B82F6]/20 to-[#2AB5A5]/20 flex items-center justify-center text-[#2AB5A5] mb-4 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
          {icon}
        </div>
        <h3 className="text-lg font-semibold mb-2 font-[family-name:var(--font-heading)] group-hover:text-[#2AB5A5] transition-colors duration-300">{title}</h3>
        <p className="text-sm text-[#B4B4CC] leading-relaxed">{description}</p>
      </div>
    </div>
  );
}

// Component: Use Case Card
function UseCaseCard({ icon, title, description, delay }: { icon: React.ReactNode; title: string; description: string; delay: number }) {
  return (
    <div 
      className="group p-6 glass rounded-lg hover:border-[#2AB5A5]/30 transition-all duration-500 relative overflow-hidden animate-fade-in-up cursor-default"
      style={{ animationDelay: `${delay * 1000}ms`, animationFillMode: 'forwards', opacity: 0 }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#3B82F6]/5 to-[#2AB5A5]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="relative z-10">
        <div className="w-12 h-12 rounded-[4px] bg-[#1B1B20] border border-[#2A2A35] flex items-center justify-center text-[#2AB5A5] mb-4 group-hover:border-[#2AB5A5]/50 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
          {icon}
        </div>
        <h3 className="text-lg font-semibold mb-2 font-[family-name:var(--font-heading)] group-hover:text-[#2AB5A5] transition-colors duration-300">{title}</h3>
        <p className="text-sm text-[#B4B4CC] leading-relaxed">{description}</p>
      </div>
    </div>
  );
}
