'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';

// Minimal Icons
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
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  ),
  Check: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  ),
  Download: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  ),
  Copy: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  ),
  ChevronDown: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m6 9 6 6 6-6" />
    </svg>
  ),
  Zap: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  ),
  Cpu: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <rect x="9" y="9" width="6" height="6" />
      <path d="M9 1v3" /><path d="M15 1v3" /><path d="M9 20v3" /><path d="M15 20v3" />
      <path d="M20 9h3" /><path d="M20 14h3" /><path d="M1 9h3" /><path d="M1 14h3" />
    </svg>
  ),
  Mic: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
      <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
      <line x1="12" x2="12" y1="19" y2="22" />
    </svg>
  ),
  Layers: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 2 7 12 12 22 7 12 2" />
      <polyline points="2 17 12 22 22 17" />
      <polyline points="2 12 12 17 22 12" />
    </svg>
  ),
  Activity: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
    </svg>
  ),
  FolderOpen: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2" />
    </svg>
  ),
  Terminal: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="4 17 10 11 4 5" />
      <line x1="12" x2="20" y1="19" y2="19" />
    </svg>
  ),
  Shield: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
    </svg>
  ),
  Globe: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <line x1="2" x2="22" y1="12" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  ),
  Box: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
      <path d="m3.3 7 8.7 5 8.7-5" /><path d="M12 22V12" />
    </svg>
  ),
  MessageSquare: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  ),
  Settings: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
      <circle cx="12" cy="12" r="3" />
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

// Hook for scroll animations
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

// Navigation Components
function NavLink({ href, children, external }: { href: string; children: React.ReactNode; external?: boolean }) {
  if (external) {
  return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-[#8A8F98] hover:text-white transition-colors text-sm"
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className="text-[#8A8F98] hover:text-white transition-colors text-sm">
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
        className="block text-[#8A8F98] hover:text-white transition-colors text-base py-2"
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} onClick={onClick} className="block text-[#8A8F98] hover:text-white transition-colors text-base py-2">
      {children}
    </Link>
  );
}

// Feature Card Component
function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="p-6 rounded-lg border border-[#1F1F23] bg-[#0C0C0E] hover:border-[#2A2A35] transition-colors">
      <div className="w-10 h-10 rounded-lg bg-[#1F1F23] flex items-center justify-center text-[#8A8F98] mb-4">
        {icon}
          </div>
      <h3 className="text-[15px] font-medium text-white mb-2">{title}</h3>
      <p className="text-sm text-[#8A8F98] leading-relaxed">{description}</p>
    </div>
  );
}

export default function StudioPage() {
  const [mounted, setMounted] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [copied, setCopied] = useState(false);
  const [downloadDropdownOpen, setDownloadDropdownOpen] = useState(false);

  const { ref: featuresRef, isVisible: featuresVisible } = useScrollAnimation();

  useEffect(() => {
    setMounted(true);
    
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (downloadDropdownOpen && !(event.target as HTMLElement).closest('.download-dropdown-container')) {
        setDownloadDropdownOpen(false);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    document.addEventListener('click', handleClickOutside);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('click', handleClickOutside);
    };
  }, [downloadDropdownOpen]);

  const copyCommand = () => {
    navigator.clipboard.writeText('xattr -cr /Applications/NitroStudio.app');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const features = [
    { icon: <Icons.Zap />, title: "MCP Inspector", description: "Visual exploration of tools, resources, and prompts with one-click execution." },
    { icon: <Icons.Mic />, title: "Voice Interface", description: "Hands-free interaction with speech-to-text in 7 languages." },
    { icon: <Icons.Activity />, title: "Operations Canvas", description: "Real-time visualization of AI reasoning with latency metrics." },
    { icon: <Icons.Layers />, title: "Widget System", description: "Live preview of custom UI components with hot reload." },
    { icon: <Icons.FolderOpen />, title: "Multi-Project", description: "Connect to multiple MCP servers with independent sessions." },
    { icon: <Icons.Shield />, title: "OAuth 2.1", description: "Full RFC-compliant authentication testing built-in." },
  ];

  const capabilities = [
    "Visual tool and resource inspection",
    "Multi-provider AI chat (Gemini, OpenAI)",
    "Real-time SSE log streaming",
    "Widget gallery with live preview",
    "Token usage analytics",
    "Cross-platform support",
  ];

  return (
    <div className="min-h-screen bg-[#09090B] text-[#FAFAFA]">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        isScrolled ? 'bg-[#09090B]/80 backdrop-blur-lg border-b border-[#1F1F23]' : 'bg-transparent'
      }`}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2.5">
                <Image
                  src="/assets/nitrostack-logo.png"
                  alt="NitroStack"
                width={28}
                height={28}
              />
              <span className="text-[15px] font-semibold">
                Nitro<span className="text-[#2AB5A5]">Stack</span>
                </span>
            </Link>

            <div className="hidden md:flex items-center gap-8">
              <NavLink href="/#platform">Platform</NavLink>
              <NavLink href="/#features">Features</NavLink>
              <NavLink href="https://docs.nitrostack.ai" external>Docs</NavLink>
              <NavLink href="https://blog.nitrostack.ai" external>Blog</NavLink>
            </div>

            <div className="hidden md:flex items-center gap-4">
              <a
                href="https://github.com/nitrostackai"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-[#8A8F98] hover:text-white transition-colors"
                aria-label="GitHub"
              >
                <Icons.GitHub />
              </a>
              <a
                href="https://docs.nitrostack.ai"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 text-sm font-medium text-white bg-[#18181B] border border-[#27272A] rounded-md hover:bg-[#27272A] transition-colors"
              >
                Get Started
              </a>
            </div>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-[#8A8F98] hover:text-white transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <Icons.X /> : <Icons.Menu />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-[#09090B] border-t border-[#1F1F23]">
            <div className="px-6 py-4 space-y-2">
              <MobileNavLink href="/#platform" onClick={() => setMobileMenuOpen(false)}>Platform</MobileNavLink>
              <MobileNavLink href="/#features" onClick={() => setMobileMenuOpen(false)}>Features</MobileNavLink>
              <MobileNavLink href="https://docs.nitrostack.ai" external onClick={() => setMobileMenuOpen(false)}>Docs</MobileNavLink>
              <MobileNavLink href="https://blog.nitrostack.ai" external onClick={() => setMobileMenuOpen(false)}>Blog</MobileNavLink>
              <div className="pt-4 border-t border-[#1F1F23]">
                <a
                  href="https://docs.nitrostack.ai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full px-4 py-2.5 text-sm font-medium text-white bg-[#18181B] border border-[#27272A] rounded-md text-center"
                >
                  Get Started
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className={`max-w-3xl mx-auto text-center transition-all duration-700 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#18181B] border border-[#27272A] mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-[#2AB5A5]" />
            <span className="text-xs text-[#8A8F98]">v3.1.3 Available for macOS, Windows & Linux</span>
          </div>

          {/* Logo */}
          <div className="flex justify-center mb-8">
            <div className="relative">
              <Image
                src="/assets/nitrostudio-logo.png"
                alt="NitroStudio"
                width={72}
                height={72}
                className="relative z-10"
              />
              <div className="absolute inset-0 bg-[#2AB5A5]/20 rounded-2xl blur-xl" />
            </div>
        </div>

          {/* Heading */}
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight mb-5">
            NitroStudio
            </h1>

          <p className="text-lg text-[#8A8F98] mb-10 max-w-xl mx-auto leading-relaxed">
            The development environment for MCP servers. Build, test, and debug with visual tools, voice interaction, and real-time AI chat.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <div className="relative download-dropdown-container">
              <button
                onClick={() => setDownloadDropdownOpen(!downloadDropdownOpen)}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#2AB5A5] rounded-md hover:bg-[#25A396] transition-colors"
              >
                <Icons.Download />
                Download for Mac
                <Icons.ChevronDown />
              </button>
              {downloadDropdownOpen && (
                <div className="absolute top-full left-0 mt-2 w-56 bg-[#18181B] border border-[#27272A] rounded-md shadow-lg z-10">
                  <a
                    href="/releases/NitroStudio_3.1.3_aarch64.dmg"
                    download
                    className="flex items-center gap-3 px-4 py-3 hover:bg-[#27272A] transition-colors"
                    onClick={() => setDownloadDropdownOpen(false)}
                  >
                    <AppleIcon className="w-5 h-5 text-white" />
                    <div>
                      <div className="text-sm font-medium text-white">Apple Silicon</div>
                      <div className="text-xs text-[#52525B]">M1/M2/M3 Macs</div>
                    </div>
                  </a>
                  <a
                    href="/releases/NitroStudio_3.1.3_x64_mac.dmg"
                    download
                    className="flex items-center gap-3 px-4 py-3 hover:bg-[#27272A] transition-colors border-t border-[#27272A]"
                    onClick={() => setDownloadDropdownOpen(false)}
                  >
                    <AppleIcon className="w-5 h-5 text-white" />
                    <div>
                      <div className="text-sm font-medium text-white">Intel</div>
                      <div className="text-xs text-[#52525B]">Intel-based Macs</div>
                    </div>
                  </a>
                </div>
              )}
            </div>
            <a
              href="/releases/NitroStudio-x64-windows.zip"
              download
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#FAFAFA] bg-[#18181B] border border-[#27272A] rounded-md hover:bg-[#27272A] transition-colors"
            >
              <WindowsIcon className="w-4 h-4" />
              Windows
            </a>
            <a
              href="/releases/NitroStudio_3.1.3_amd64.deb"
              download
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#FAFAFA] bg-[#18181B] border border-[#27272A] rounded-md hover:bg-[#27272A] transition-colors"
            >
              <LinuxIcon className="w-4 h-4" />
              Linux
            </a>
          </div>

          {/* Post-install command for macOS */}
          <div className="mt-6">
            <p className="text-xs text-[#8A8F98] mb-2">macOS users: Run this command after installation</p>
            <div className="inline-flex items-center gap-2 px-3 py-2 rounded-md bg-[#18181B] border border-[#27272A]">
              <code className="text-xs text-[#8A8F98] font-mono">xattr -cr /Applications/NitroStudio.app</code>
              <button
                onClick={copyCommand}
                className="p-1 text-[#8A8F98] hover:text-white transition-colors"
                title="Copy command"
              >
                {copied ? <Icons.Check /> : <Icons.Copy />}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section ref={featuresRef} className="py-20 px-6 border-t border-[#1F1F23]">
        <div className={`max-w-5xl mx-auto transition-all duration-700 ${featuresVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <div className="text-center mb-12">
            <h2 className="text-2xl font-semibold mb-3">Built for MCP Development</h2>
            <p className="text-[#8A8F98] max-w-lg mx-auto">
              Purpose-built tools to accelerate your workflow from prototype to production.
              </p>
            </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {features.map((feature) => (
              <FeatureCard
                key={feature.title}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                />
              ))}
            </div>
          </div>
        </section>

      {/* Capabilities Section */}
      <section className="py-20 px-6 bg-[#0C0C0E]">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-2xl font-semibold mb-4">Everything you need to build MCP servers</h2>
              <p className="text-[#8A8F98] mb-8 leading-relaxed">
                A complete development environment with visual debugging, real-time testing, and production-ready features.
              </p>
              <ul className="space-y-3">
                {capabilities.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm">
                    <span className="text-[#2AB5A5]"><Icons.Check /></span>
                    <span className="text-[#A1A1AA]">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-[#09090B] border border-[#1F1F23] rounded-lg p-6">
              {/* Simple preview mock */}
              <div className="flex items-center gap-1.5 mb-4">
                <div className="w-2.5 h-2.5 rounded-full bg-[#27272A]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#27272A]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#27272A]" />
          </div>
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 bg-[#18181B] rounded-md">
                  <div className="w-8 h-8 rounded bg-[#2AB5A5]/10 flex items-center justify-center text-[#2AB5A5]">
                    <Icons.Zap />
      </div>
                  <div>
                    <div className="text-sm font-medium">search_menu</div>
                    <div className="text-xs text-[#52525B]">MCP Tool</div>
          </div>
        </div>
                <div className="flex items-center gap-3 p-3 bg-[#18181B] rounded-md">
                  <div className="w-8 h-8 rounded bg-[#3B82F6]/10 flex items-center justify-center text-[#3B82F6]">
                    <Icons.Box />
          </div>
                  <div>
                    <div className="text-sm font-medium">user_preferences</div>
                    <div className="text-xs text-[#52525B]">Resource</div>
                </div>
              </div>
                <div className="flex items-center gap-3 p-3 bg-[#18181B] rounded-md">
                  <div className="w-8 h-8 rounded bg-[#8B5CF6]/10 flex items-center justify-center text-[#8B5CF6]">
                    <Icons.MessageSquare />
          </div>
                  <div>
                    <div className="text-sm font-medium">order_assistant</div>
                    <div className="text-xs text-[#52525B]">Prompt</div>
        </div>
          </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Download Section */}
      <section className="py-20 px-6 border-t border-[#1F1F23]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-semibold mb-3">Download NitroStudio</h2>
            <p className="text-[#8A8F98]">
              Available for macOS, Windows, and Linux.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* macOS Apple Silicon */}
            <div className="p-6 rounded-lg border border-[#2AB5A5]/30 bg-[#0C0C0E]">
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-lg bg-[#18181B] flex items-center justify-center mb-4">
                  <AppleIcon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-[15px] font-medium mb-1">macOS</h3>
                <p className="text-xs text-[#52525B] mb-1">Apple Silicon (M1/M2/M3)</p>
                <p className="text-xs text-[#52525B] mb-4">v3.1.3</p>
                <a
                  href="/releases/NitroStudio_3.1.3_aarch64.dmg"
                  download
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#2AB5A5] rounded-md hover:bg-[#25A396] transition-colors"
                >
                  <Icons.Download />
                  Download
                </a>
              </div>
            </div>

            {/* macOS Intel */}
            <div className="p-6 rounded-lg border border-[#2AB5A5]/30 bg-[#0C0C0E]">
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-lg bg-[#18181B] flex items-center justify-center mb-4">
                  <AppleIcon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-[15px] font-medium mb-1">macOS</h3>
                <p className="text-xs text-[#52525B] mb-1">Intel (x64)</p>
                <p className="text-xs text-[#52525B] mb-4">v3.1.3</p>
                <a
                  href="/releases/NitroStudio_3.1.3_x64_mac.dmg"
                  download
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#2AB5A5] rounded-md hover:bg-[#25A396] transition-colors"
                >
                  <Icons.Download />
                  Download
                </a>
              </div>
            </div>

            {/* Windows */}
            <div className="p-6 rounded-lg border border-[#3B82F6]/30 bg-[#0C0C0E]">
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-lg bg-[#18181B] flex items-center justify-center mb-4">
                  <WindowsIcon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-[15px] font-medium mb-1">Windows</h3>
                <p className="text-xs text-[#52525B] mb-1">64-bit (x64)</p>
                <p className="text-xs text-[#52525B] mb-4">v3.1.3</p>
                <a
                  href="/releases/NitroStudio-x64-windows.zip"
                  download
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#3B82F6] rounded-md hover:bg-[#2563EB] transition-colors"
                >
                  <Icons.Download />
                  Download
                </a>
              </div>
            </div>

            {/* Linux */}
            <div className="p-6 rounded-lg border border-[#F97316]/30 bg-[#0C0C0E]">
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-lg bg-[#18181B] flex items-center justify-center mb-4">
                  <LinuxIcon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-[15px] font-medium mb-1">Linux</h3>
                <p className="text-xs text-[#52525B] mb-1">.deb (Debian/Ubuntu)</p>
                <p className="text-xs text-[#52525B] mb-4">v3.1.3</p>
                <a
                  href="/releases/NitroStudio_3.1.3_amd64.deb"
                  download
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#F97316] rounded-md hover:bg-[#EA580C] transition-colors"
                >
                  <Icons.Download />
                  Download
                </a>
              </div>
            </div>
          </div>

          {/* macOS Post-install Note */}
          <div className="mt-8 p-6 rounded-lg border border-[#2AB5A5]/30 bg-[#0C0C0E]">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-[#2AB5A5]/10 flex items-center justify-center flex-shrink-0">
                <AppleIcon className="w-5 h-5 text-[#2AB5A5]" />
              </div>
              <div className="flex-1">
                <h3 className="text-sm font-medium mb-2">macOS Users: Important Step After Installation</h3>
                <p className="text-xs text-[#8A8F98] mb-3">
                  After installing NitroStudio on macOS, run the following command in Terminal to enable the app:
                </p>
                <div className="inline-flex items-center gap-2 px-3 py-2 rounded-md bg-[#18181B] border border-[#27272A]">
                  <code className="text-xs text-[#8A8F98] font-mono">xattr -cr /Applications/NitroStudio.app</code>
                  <button
                    onClick={copyCommand}
                    className="p-1 text-[#8A8F98] hover:text-white transition-colors"
                    title="Copy command"
                  >
                    {copied ? <Icons.Check /> : <Icons.Copy />}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* System Requirements */}
          <div className="mt-8 p-6 rounded-lg border border-[#1F1F23] bg-[#0C0C0E]">
            <h3 className="text-sm font-medium mb-4">System Requirements</h3>
            <div className="grid md:grid-cols-3 gap-6 text-sm">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-[#2AB5A5]">
                  <AppleIcon className="w-4 h-4" />
                  <span className="font-medium text-white">macOS</span>
                </div>
                <div className="pl-6 space-y-1">
                  <p className="text-[#8A8F98]">macOS 12.0 (Monterey) or later</p>
                  <p className="text-[#8A8F98]">Apple Silicon or Intel processor</p>
                  <p className="text-[#8A8F98]">4 GB RAM minimum</p>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-[#3B82F6]">
                  <WindowsIcon className="w-4 h-4" />
                  <span className="font-medium text-white">Windows</span>
                </div>
                <div className="pl-6 space-y-1">
                  <p className="text-[#8A8F98]">Windows 10 or later (64-bit)</p>
                  <p className="text-[#8A8F98]">x64 processor</p>
                  <p className="text-[#8A8F98]">4 GB RAM minimum</p>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-[#F97316]">
                  <LinuxIcon className="w-4 h-4" />
                  <span className="font-medium text-white">Linux</span>
                </div>
                <div className="pl-6 space-y-1">
                  <p className="text-[#8A8F98]">Debian 10+ / Ubuntu 20.04+</p>
                  <p className="text-[#8A8F98]">x64 (amd64) processor</p>
                  <p className="text-[#8A8F98]">4 GB RAM minimum</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 border-t border-[#1F1F23]">
        <div className="max-w-xl mx-auto text-center">
          <h2 className="text-2xl font-semibold mb-3">Ready to build?</h2>
          <p className="text-[#8A8F98] mb-8">
            Download NitroStudio and start building MCP servers today.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="/releases/NitroStudio_3.1.3_aarch64.dmg"
              download
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#2AB5A5] rounded-md hover:bg-[#25A396] transition-colors"
            >
              <AppleIcon className="w-4 h-4" />
              Mac (Apple Silicon)
            </a>
            <a
              href="/releases/NitroStudio_3.1.3_x64_mac.dmg"
              download
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#2AB5A5] rounded-md hover:bg-[#25A396] transition-colors"
            >
              <AppleIcon className="w-4 h-4" />
              Mac (Intel)
            </a>
            <a
              href="/releases/NitroStudio-x64-windows.zip"
              download
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#3B82F6] rounded-md hover:bg-[#2563EB] transition-colors"
            >
              <WindowsIcon className="w-4 h-4" />
              Windows
            </a>
            <a
              href="/releases/NitroStudio_3.1.3_amd64.deb"
              download
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#F97316] rounded-md hover:bg-[#EA580C] transition-colors"
            >
              <LinuxIcon className="w-4 h-4" />
              Linux
            </a>
          </div>
          <div className="mt-6">
            <a
              href="https://docs.nitrostack.ai/quick-start"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-[#8A8F98] hover:text-white transition-colors"
            >
              Read the Docs
              <Icons.ArrowRight />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#1F1F23] py-8 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <Image
                src="/assets/nitrostack-logo.png"
                alt="NitroStack"
                width={20}
                height={20}
              />
              <span className="text-xs text-[#52525B]">© {new Date().getFullYear()} NitroStack Inc.</span>
            </div>
            <div className="flex items-center gap-6 text-xs text-[#52525B]">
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
