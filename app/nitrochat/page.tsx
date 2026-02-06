'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';

// Icons
const Icons = {
  GitHub: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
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
  Zap: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  ),
  Globe: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <line x1="2" x2="22" y1="12" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  ),
  Code: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  ),
  Link: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
    </svg>
  ),
  Shield: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
    </svg>
  ),
  Smartphone: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="14" height="20" x="5" y="2" rx="2" ry="2" />
      <path d="M12 18h.01" />
    </svg>
  ),
  Palette: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
      <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
      <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
      <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
      <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.555C21.965 6.012 17.461 2 12 2z" />
    </svg>
  ),
  History: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
      <path d="M3 3v5h5" />
      <path d="M12 7v5l4 2" />
    </svg>
  ),
  Layers: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 2 7 12 12 22 7 12 2" />
      <polyline points="2 17 12 22 22 17" />
      <polyline points="2 12 12 17 22 12" />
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
  ExternalLink: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" x2="21" y1="14" y2="3" />
    </svg>
  ),
  MessageSquare: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  ),
};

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

// Feature card component
function FeatureCard({ icon, title, description, delay }: { icon: React.ReactNode; title: string; description: string; delay: number }) {
  return (
    <div 
      className="group p-6 bg-[#0E0F14] border border-[#2A2A35]/50 rounded-lg hover:border-[#2AB5A5]/30 transition-all duration-500 relative overflow-hidden animate-fade-in-up"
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

// Demo card component
function DemoCard({ title, description, link, isEmbed }: { title: string; description: string; link: string; isEmbed?: boolean }) {
  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative block p-6 bg-[#0E0F14] border border-[#2A2A35]/50 rounded-lg hover:border-[#2AB5A5]/50 transition-all duration-300 overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#3B82F6]/5 to-[#2AB5A5]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-semibold font-[family-name:var(--font-heading)] group-hover:text-[#2AB5A5] transition-colors">
            {title}
          </h3>
          <Icons.ExternalLink />
        </div>
        <p className="text-sm text-[#B4B4CC] mb-4">{description}</p>
        {isEmbed && (
          <span className="inline-block px-2 py-1 text-xs bg-[#2AB5A5]/20 text-[#2AB5A5] rounded">
            Embedded Widget
          </span>
        )}
      </div>
    </a>
  );
}

// Animated Chat Preview
function AnimatedChatPreview() {
  const [showWidget, setShowWidget] = useState(false);
  const [typingDots, setTypingDots] = useState(0);
  
  useEffect(() => {
    const timer = setTimeout(() => setShowWidget(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setTypingDots(prev => (prev + 1) % 4);
    }, 400);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-full flex flex-col bg-[#0E0F14] rounded-lg border border-[#2A2A35]/50 overflow-hidden">
      <div className="border-b border-[#2A2A35] p-3 flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#3B82F6] to-[#2AB5A5]" />
        <span className="text-sm font-semibold text-white">NitroChat</span>
        <div className="ml-auto flex items-center gap-1">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#2AB5A5] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#2AB5A5]"></span>
          </span>
          <span className="text-xs text-[#2AB5A5]">Live</span>
        </div>
      </div>
      <div className="flex-1 p-4 space-y-3 overflow-hidden">
        <div className="flex gap-2 animate-fade-in-left" style={{ animationDelay: '300ms', animationFillMode: 'forwards', opacity: 0 }}>
          <div className="w-6 h-6 rounded-full bg-[#2A2A35] flex-shrink-0" />
          <div className="bg-[#1B1B20] border border-[#2A2A35] p-3 rounded-lg rounded-tl-none max-w-[80%] text-sm text-[#B4B4CC]">
            Welcome! I&apos;m your AI assistant. How can I help you today?
          </div>
        </div>
        <div className="flex gap-2 flex-row-reverse animate-fade-in-right" style={{ animationDelay: '800ms', animationFillMode: 'forwards', opacity: 0 }}>
          <div className="w-6 h-6 rounded-full bg-[#3B82F6] flex-shrink-0" />
          <div className="bg-gradient-to-r from-[#3B82F6] to-[#2AB5A5] text-white p-3 rounded-lg rounded-tr-none max-w-[80%] text-sm">
            I&apos;d like to order a large pepperoni pizza
          </div>
        </div>
        <div 
          className={`flex gap-2 transition-all duration-500 ${showWidget ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
        >
          <div className="w-6 h-6 rounded-full bg-[#2A2A35] flex-shrink-0" />
          <div className="bg-[#1B1B20] border border-[#2A2A35] p-3 rounded-lg rounded-tl-none w-full">
            <div className="text-sm text-[#B4B4CC] mb-2">Here&apos;s your order summary:</div>
            <div className="bg-[#0E0F14] rounded border border-[#2AB5A5]/30 p-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-[#2AB5A5] font-mono">PizzaWidget</span>
                <span className="text-xs text-[#B4B4CC]">Interactive</span>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between items-center p-2 bg-[#1B1B20] rounded text-xs">
                  <span>Large Pepperoni</span>
                  <span className="text-[#2AB5A5]">$18.99</span>
                </div>
                <div className="flex justify-between items-center p-2 bg-[#1B1B20] rounded text-xs">
                  <span>Delivery (25 min)</span>
                  <span className="text-[#2AB5A5]">$3.99</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="p-3 border-t border-[#2A2A35]">
        <div className="flex items-center gap-2 h-10 bg-[#1B1B20] rounded-full px-4 border border-[#2A2A35]">
          <span className="text-sm text-[#6B7280]">Type a message{'.'.repeat(typingDots)}</span>
        </div>
      </div>
    </div>
  );
}

export default function NitroChatPage() {
  const [mounted, setMounted] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const featuresRef = useRef<HTMLDivElement>(null);
  const { ref: featuresAnimRef, isVisible: featuresVisible } = useScrollAnimation();

  useEffect(() => {
    setMounted(true);
    
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const features = [
    {
      icon: <Icons.Globe />,
      title: "Zero-Setup Web Client",
      description: "No installation required. Works instantly in any modern browser with full functionality."
    },
    {
      icon: <Icons.Zap />,
      title: "SSE Streaming Support",
      description: "Real-time Server-Sent Events for responsive, low-latency conversations with your AI agents."
    },
    {
      icon: <Icons.Code />,
      title: "Embeddable Widget",
      description: "Embed NitroChat in any website with a simple iframe or JavaScript snippet."
    },
    {
      icon: <Icons.Link />,
      title: "Shareable Links",
      description: "Share your AI agents with anyone via simple, customizable URLs."
    },
    {
      icon: <Icons.Shield />,
      title: "Built-in Authentication",
      description: "User authentication and session persistence out of the box with OAuth support."
    },
    {
      icon: <Icons.Smartphone />,
      title: "Mobile Responsive",
      description: "Full functionality on any device size with touch-optimized interactions."
    },
    {
      icon: <Icons.Palette />,
      title: "Customizable Theming",
      description: "Match your brand with custom colors, logos, and styling options."
    },
    {
      icon: <Icons.History />,
      title: "Conversation History",
      description: "Persistent chat history across sessions with searchable message archives."
    },
    {
      icon: <Icons.Layers />,
      title: "Widget Rendering",
      description: "Native support for MCP widget responses with interactive UI components."
    },
    {
      icon: <Icons.Server />,
      title: "Multi-Agent Support",
      description: "Connect to multiple MCP servers and switch between agents seamlessly."
    },
  ];

  return (
    <div className="min-h-screen bg-[#0a0b0e] text-[#E5E7EB] overflow-x-hidden">
      {/* Background effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(42,181,165,0.08)_0%,transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(59,130,246,0.05)_0%,transparent_50%)]" />
      </div>

      {/* Navigation */}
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
              <NavLink href="/#platform">Platform</NavLink>
              <NavLink href="/#features">Features</NavLink>
              <NavLink href="/#use-cases">Use Cases</NavLink>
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
              <MobileNavLink href="/#platform" onClick={() => setMobileMenuOpen(false)}>Platform</MobileNavLink>
              <MobileNavLink href="/#features" onClick={() => setMobileMenuOpen(false)}>Features</MobileNavLink>
              <MobileNavLink href="/#use-cases" onClick={() => setMobileMenuOpen(false)}>Use Cases</MobileNavLink>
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

      {/* Hero Section */}
      <section className="relative pt-28 sm:pt-32 pb-16 sm:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Hero Content */}
            <div className={`transition-all duration-1000 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <div className="inline-flex items-center gap-3 mb-6">
                <Image
                  src="/assets/nitrochat-logo.png"
                  alt="NitroChat"
                  width={56}
                  height={56}
                  className="rounded-xl"
                />
              </div>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#14151a]/80 backdrop-blur-sm border border-[#1f2028] mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#2AB5A5] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#2AB5A5]"></span>
                </span>
                <span className="text-sm text-[#9CA3AF]">The Client</span>
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 font-[family-name:var(--font-heading)]">
                Share <span className="text-gradient">AI Agents</span> with Anyone
              </h1>
              <p className="text-base sm:text-lg md:text-xl text-[#B4B4CC] max-w-xl mb-8 leading-relaxed">
                A managed, web-based SSE client for your MCP servers. No installation required. Share your AI agents with anyone via a simple link.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="https://nitrochat-mcp-cloud-chat-69853e78-default.app.nitrocloud.ai/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative px-8 py-4 gradient-action text-white font-semibold rounded-[4px] overflow-hidden flex items-center justify-center gap-2 text-lg shadow-lg shadow-[#3B82F6]/20 hover:shadow-[#3B82F6]/40 transition-shadow duration-300"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Try Live Demo
                    <span className="group-hover:translate-x-1 transition-transform duration-300">
                      <Icons.ArrowRight />
                    </span>
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-[#2AB5A5] to-[#5F5FFF] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </a>
                <a
                  href="https://docs.nitrostack.ai/nitrochat"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group px-8 py-4 bg-[#1B1B20]/80 backdrop-blur-sm border border-[#2A2A35] text-white font-semibold rounded-[4px] hover:bg-[#252530] hover:border-[#2AB5A5]/50 transition-all duration-300 text-lg relative overflow-hidden flex items-center justify-center"
                >
                  <span className="relative z-10">View Documentation</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-[#2AB5A5]/10 to-[#3B82F6]/10 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500" />
                </a>
              </div>
            </div>

            {/* Hero Preview */}
            <div className={`transition-all duration-1000 delay-300 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-[#3B82F6]/20 to-[#2AB5A5]/20 rounded-2xl blur-xl" />
                <div className="relative h-[400px] sm:h-[480px]">
                  <AnimatedChatPreview />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section ref={featuresAnimRef} className="py-20 md:py-32 relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(42,181,165,0.05)_0%,transparent_70%)]" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className={`text-center mb-16 transition-all duration-1000 ${featuresVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 font-[family-name:var(--font-heading)]">
              Everything You Need to <span className="text-gradient">Serve AI</span>
            </h2>
            <p className="text-base sm:text-lg text-[#B4B4CC] max-w-2xl mx-auto">
              A complete web client with all the features you need to deploy and share AI agents.
            </p>
          </div>

          <div className={`grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 sm:gap-6 transition-all duration-1000 delay-300 ${featuresVisible ? 'opacity-100' : 'opacity-0'}`}>
            {features.map((feature, i) => (
              <FeatureCard
                key={feature.title}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                delay={i * 0.1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Live Demos Section */}
      <section className="py-20 md:py-32 relative bg-[#0A0B0F]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.08)_0%,transparent_60%)]" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 font-[family-name:var(--font-heading)]">
              See NitroChat <span className="text-gradient">In Action</span>
            </h2>
            <p className="text-base sm:text-lg text-[#B4B4CC] max-w-2xl mx-auto">
              Try our live demos to experience the power of NitroChat.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <DemoCard
              title="Pizzaz.ai"
              description="A full-stack pizza ordering agent with interactive widgets, real-time menu browsing, and ordering capabilities."
              link="https://nitrochat-mcp-cloud-chat-69853e78-default.app.nitrocloud.ai/"
            />
            <DemoCard
              title="Pizzaz.ai Embed"
              description="An embeddable pizza ordering assistant demonstrating NitroChat's widget embedding capabilities."
              link="https://nitrochat-mcp-cloud-chat-69853e78-default.app.nitrocloud.ai/try-embed"
              isEmbed
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 md:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#3B82F6]/10 via-transparent to-[#2AB5A5]/10" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(95,95,255,0.15)_0%,transparent_50%)]" />
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-6 font-[family-name:var(--font-heading)]">
            Ready to Share Your <span className="text-gradient">AI Agent</span>?
          </h2>
          <p className="text-base sm:text-lg text-[#B4B4CC] mb-10 max-w-2xl mx-auto">
            Deploy your MCP server to NitroCloud and get a NitroChat instance instantly.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://nitrocloud.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative px-8 py-4 gradient-action text-white font-semibold rounded-[4px] overflow-hidden flex items-center gap-2 text-lg shadow-lg shadow-[#3B82F6]/20 hover:shadow-[#3B82F6]/40 transition-all duration-300"
            >
              <span className="relative z-10 flex items-center gap-2">
                Deploy to NitroCloud
                <span className="group-hover:translate-x-1 transition-transform">
                  <Icons.ArrowRight />
                </span>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-[#2AB5A5] to-[#5F5FFF] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </a>
            <a
              href="https://docs.nitrostack.ai/nitrochat"
              target="_blank"
              rel="noopener noreferrer"
              className="group px-8 py-4 bg-[#1B1B20] border border-[#2A2A35] text-white font-semibold rounded-[4px] hover:bg-[#252530] hover:border-[#2AB5A5]/50 transition-all duration-300 text-lg relative overflow-hidden"
            >
              <span className="relative z-10">Read the Docs</span>
              <div className="absolute inset-0 bg-gradient-to-r from-[#2AB5A5]/10 to-[#3B82F6]/10 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500" />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#2A2A35] py-6 sm:py-8 bg-[#0A0B0F]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Image
                src="/assets/nitrostack-logo.png"
                alt="NitroStack"
                width={24}
                height={24}
              />
              <span className="text-xs sm:text-sm text-[#6B7280]">© {new Date().getFullYear()} NitroStack Inc.</span>
            </div>
            <div className="flex items-center gap-4 sm:gap-6 text-xs sm:text-sm text-[#6B7280]">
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
