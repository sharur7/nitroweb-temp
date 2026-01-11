'use client';

import { useState, useEffect } from 'react';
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

// Platform icons
function AppleIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
    </svg>
  );
}

function WindowsIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M3 12V6.75l6-1.32v6.48L3 12zm17-9v8.75l-10 .15V5.21L20 3zM3 13l6 .09v6.81l-6-1.15V13zm17 .25V22l-10-1.91V13.1l10 .15z"/>
    </svg>
  );
}

function LinuxIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12.504 0c-.155 0-.315.008-.48.021-4.226.333-3.105 4.807-3.17 6.298-.076 1.092-.3 1.953-1.05 3.02-.885 1.051-2.127 2.75-2.716 4.521-.278.832-.41 1.684-.287 2.489a.424.424 0 00-.11.135c-.26.268-.45.6-.663.839-.199.199-.485.267-.797.4-.313.136-.658.269-.864.68-.09.189-.136.394-.132.602 0 .199.027.4.055.536.058.399.116.728.04.97-.249.68-.28 1.145-.106 1.484.174.334.535.47.94.601.81.2 1.91.135 2.774.6.926.466 1.866.67 2.616.47.526-.116.97-.464 1.208-.946.587-.003 1.23-.269 2.26-.334.699-.058 1.574.267 2.577.2.025.134.063.198.114.333l.003.003c.391.778 1.113 1.132 1.884 1.071.771-.06 1.592-.536 2.257-1.306.631-.765 1.683-1.084 2.378-1.503.348-.199.629-.469.649-.853.023-.4-.2-.811-.714-1.376v-.097l-.003-.003c-.17-.2-.25-.535-.338-.926-.085-.401-.182-.786-.492-1.046h-.003c-.059-.054-.123-.067-.188-.135a.357.357 0 00-.19-.064c.431-1.278.264-2.55-.173-3.694-.533-1.41-1.465-2.638-2.175-3.483-.796-1.005-1.576-1.957-1.56-3.368.026-2.152.236-6.133-3.544-6.139zm.529 3.405h.013c.213 0 .396.062.584.198.19.135.33.332.438.533.105.259.158.459.166.724 0-.02.006-.04.006-.06v.105a.086.086 0 01-.004-.021l-.004-.024a1.807 1.807 0 01-.15.706.953.953 0 01-.213.335.71.71 0 00-.088-.042c-.104-.045-.198-.064-.284-.133a1.312 1.312 0 00-.22-.066c.05-.06.146-.133.183-.198.053-.128.082-.264.088-.402v-.02a1.21 1.21 0 00-.061-.4c-.045-.134-.101-.2-.183-.333-.084-.066-.167-.132-.267-.132h-.016c-.093 0-.176.03-.262.132a.8.8 0 00-.205.334 1.18 1.18 0 00-.09.4v.019c.002.089.008.179.02.267-.193-.067-.438-.135-.607-.202a1.635 1.635 0 01-.018-.2v-.02a1.772 1.772 0 01.15-.768c.082-.22.232-.406.43-.533a.985.985 0 01.594-.2zm-2.962.059h.036c.142 0 .27.048.399.135.146.129.264.288.344.465.09.199.14.4.153.667v.004c.007.134.006.2-.002.266v.08c-.03.007-.056.018-.083.024-.152.055-.274.135-.393.2.012-.09.013-.18.003-.267v-.015c-.012-.133-.04-.2-.082-.333a.613.613 0 00-.166-.267.248.248 0 00-.183-.064h-.021c-.071.006-.13.04-.186.132a.552.552 0 00-.12.27.944.944 0 00-.023.33v.015c.012.135.037.2.08.334.046.134.098.2.166.268.01.009.02.018.034.024-.07.057-.117.07-.176.136a.304.304 0 01-.131.068 2.62 2.62 0 01-.275-.402 1.772 1.772 0 01-.155-.667 1.759 1.759 0 01.08-.668 1.43 1.43 0 01.283-.535c.128-.133.26-.2.418-.2zm1.37 1.706c.332 0 .733.065 1.216.399.293.2.523.269 1.052.468h.003c.255.136.405.266.478.399v-.131a.571.571 0 01.016.47c-.123.31-.516.643-1.063.842v.002c-.268.135-.501.333-.775.465-.276.135-.588.292-1.012.267a1.139 1.139 0 01-.448-.067 3.566 3.566 0 01-.322-.198c-.195-.135-.363-.332-.612-.465v-.005h-.005c-.4-.246-.616-.512-.686-.71-.07-.268-.005-.47.193-.6.224-.135.38-.271.483-.336.104-.074.143-.102.176-.131h.002v-.003c.169-.202.436-.47.839-.601.139-.036.294-.065.466-.065zm2.8 2.142c.358 1.417 1.196 3.475 1.735 4.473.286.534.855 1.659 1.102 3.024.156-.005.33.018.513.064.646-1.671-.546-3.467-1.089-3.966-.22-.2-.232-.335-.123-.335.59.534 1.365 1.572 1.646 2.757.13.535.16 1.104.021 1.67.067.028.135.06.205.067 1.032.534 1.413.938 1.23 1.537v-.043c-.06-.003-.12 0-.18 0h-.016c.151-.467-.182-.825-1.065-1.224-.915-.4-1.646-.336-1.77.465-.008.043-.013.066-.018.135-.068.023-.139.053-.209.064-.43.268-.662.669-.793 1.187-.13.533-.17 1.156-.205 1.869v.003c-.02.334-.17.838-.319 1.35-1.5 1.072-3.58 1.538-5.348.334a2.645 2.645 0 00-.402-.533 1.45 1.45 0 00-.275-.333c.182 0 .338-.03.465-.067a.615.615 0 00.314-.334c.108-.267 0-.697-.345-1.163-.345-.467-.931-.995-1.788-1.521-.63-.4-.986-.87-1.15-1.396-.165-.534-.143-1.085-.015-1.645.245-1.07.873-2.11 1.274-2.763.107-.065.037.135-.408.974-.396.751-1.14 2.497-.122 3.854a8.123 8.123 0 01.647-2.876c.564-1.278 1.743-3.504 1.836-5.268.048.036.217.135.289.202.218.133.38.333.59.465.21.201.477.335.876.335.039.003.075.006.11.006.412 0 .73-.134.997-.268.29-.134.52-.334.74-.4h.005c.467-.135.835-.402 1.044-.7zm2.185 8.958c.037.6.343 1.245.882 1.377.588.134 1.434-.333 1.791-.765l.211-.01c.315-.007.577.01.847.268l.003.003c.208.199.305.53.391.876.085.4.154.78.409 1.066.486.527.645.906.636 1.14l.003-.007v.018l-.003-.012c-.015.262-.185.396-.498.574-.63.328-1.58.625-2.165 1.33-.585.67-1.243 1.13-1.838 1.172-.543.043-1.033-.198-1.332-.765-.2-.366-.298-.6-.321-1.005-.025-.07-.049-.134-.066-.2-.04.135-.065.266-.1.4a8.66 8.66 0 01-.195.602c-.174.467-.431.752-.819.938-.39.2-.85.27-1.44.197-.59-.07-1.305-.27-2.167-.6-.648-.27-1.208-.14-1.66-.073-.455.07-.763.1-.952-.063-.18-.133-.277-.4-.294-.6-.017-.332.063-.665.17-.931.107-.27.256-.466.351-.67.024-.053.044-.1.056-.131v-.017c.013-.066.028-.134.046-.198.039.099.078.196.125.269.09.199.229.467.475.601a.93.93 0 00.18.065c-.032.055-.06.115-.094.18-.042.065-.067.13-.116.26l-.004.01c-.114.3-.19.6-.174.865.016.27.1.47.248.6.147.132.357.197.6.197.243 0 .517-.065.807-.197.585-.27 1.24-.8 1.955-.8h.073c.698 0 1.356.262 1.927.6.238.133.478.27.67.4.19.134.363.2.494.2.333 0 .572-.133.748-.465.177-.333.277-.936.277-1.768v-.002c.02-.468.058-.818.116-1.085.059-.266.135-.465.253-.599.122-.066.19-.135.275-.135l.063-.003z"/>
    </svg>
  );
}

function DownloadIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  );
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function CopyIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  );
}

export default function StudioDownloadPage() {
  const [mounted, setMounted] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [copied, setCopied] = useState(false);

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

  const features = [
    "Visual MCP tool builder with drag-and-drop interface",
    "Real-time widget preview with hot reload",
    "Built-in MCP client for instant testing",
    "Authentication flow debugger",
    "Resource and tool inspection panel",
    "Dark mode optimized workspace"
  ];

  return (
    <div className="min-h-screen bg-[#0a0b0e] text-[#E5E7EB] overflow-x-hidden">
      {/* Background effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(59,130,246,0.08)_0%,transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(42,181,165,0.05)_0%,transparent_50%)]" />
      </div>

      {/* Navigation - Same as landing page */}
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

      {/* Main Content */}
      <main className="relative pt-28 sm:pt-32 pb-16 sm:pb-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          {/* Header */}
          <div className={`text-center mb-12 sm:mb-16 transition-all duration-1000 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="inline-flex items-center gap-3 mb-6">
              <Image
                src="/assets/nitrostudio-logo.png"
                alt="NitroStudio"
                width={56}
                height={56}
                className="rounded-xl sm:w-16 sm:h-16"
              />
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 font-[family-name:var(--font-heading)]">
              Download <span className="text-gradient">NitroStudio</span>
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-[#B4B4CC] max-w-2xl mx-auto px-4">
              The professional development environment for building, testing, and debugging MCP tools and widgets.
            </p>
          </div>

          {/* Download Cards - Responsive grid */}
          <div className={`grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 mb-16 sm:mb-20 transition-all duration-1000 delay-200 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            {/* macOS - Available - Takes more space */}
            <div className="relative group lg:col-span-1">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-[#3B82F6] to-[#2AB5A5] rounded-xl opacity-50 group-hover:opacity-100 blur transition-all duration-300" />
              <div className="relative bg-[#0E0F14] border border-[#2A2A35] rounded-xl p-6 sm:p-8 h-full">
                <div className="flex flex-col items-center text-center h-full">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-[#3B82F6]/20 to-[#2AB5A5]/20 flex items-center justify-center mb-4 sm:mb-6 border border-[#2A2A35]">
                    <AppleIcon className="w-7 h-7 sm:w-8 sm:h-8 text-white" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold mb-2 font-[family-name:var(--font-heading)]">macOS</h3>
                  <p className="text-sm text-[#B4B4CC] mb-1">Apple Silicon (M1/M2/M3)</p>
                  <p className="text-xs text-[#6B7280] mb-4">Version 1.0.0 • 85 MB</p>
                  
                  <div className="mt-auto w-full space-y-3">
                    <a
                      href="/NitroStudio-1.0.0-macos-arm64.dmg"
                      download
                      className="w-full inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg bg-gradient-to-r from-[#3B82F6] to-[#2AB5A5] text-white font-medium hover:shadow-lg hover:shadow-[#2AB5A5]/20 transition-all duration-300 text-sm sm:text-base"
                    >
                      <DownloadIcon className="w-4 h-4 sm:w-5 sm:h-5" />
                      Download for Mac
                    </a>
                    
                    {/* Post-installation command */}
                    <div className="text-left bg-[#0A0B0E] rounded-lg p-2.5 sm:p-3 border border-[#2A2A35]/50">
                      <p className="text-[9px] sm:text-[10px] text-[#6B7280] mb-1 uppercase tracking-wider">After installation, run:</p>
                      <div className="flex items-center justify-between gap-2">
                        <code className="text-[10px] sm:text-[11px] text-[#2AB5A5] font-mono truncate flex-1">xattr -cr /Applications/NitroStudio.app</code>
                        <button
                          onClick={copyCommand}
                          className="p-1 text-[#6B7280] hover:text-[#2AB5A5] transition-colors flex-shrink-0"
                          title="Copy command"
                        >
                          {copied ? <CheckIcon className="w-3.5 h-3.5 text-[#2AB5A5]" /> : <CopyIcon className="w-3.5 h-3.5" />}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Windows - Coming Soon */}
            <div className="relative">
              <div className="bg-[#0E0F14] border border-[#2A2A35]/50 rounded-xl p-6 sm:p-8 h-full opacity-60">
                <div className="flex flex-col items-center text-center h-full">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#1B1B20] flex items-center justify-center mb-4 sm:mb-6 border border-[#2A2A35]/50">
                    <WindowsIcon className="w-7 h-7 sm:w-8 sm:h-8 text-[#6B7280]" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold mb-2 font-[family-name:var(--font-heading)] text-[#B4B4CC]">Windows</h3>
                  <p className="text-sm text-[#6B7280] mb-1">64-bit (x86_64)</p>
                  <p className="text-xs text-[#6B7280] mb-4">Coming Soon</p>
                  
                  <div className="mt-auto w-full">
                    <button
                      disabled
                      className="w-full inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg bg-[#1B1B20] text-[#6B7280] font-medium cursor-not-allowed border border-[#2A2A35]/50 text-sm sm:text-base"
                    >
                      Coming Soon
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Linux - Coming Soon */}
            <div className="relative">
              <div className="bg-[#0E0F14] border border-[#2A2A35]/50 rounded-xl p-6 sm:p-8 h-full opacity-60">
                <div className="flex flex-col items-center text-center h-full">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#1B1B20] flex items-center justify-center mb-4 sm:mb-6 border border-[#2A2A35]/50">
                    <LinuxIcon className="w-7 h-7 sm:w-8 sm:h-8 text-[#6B7280]" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold mb-2 font-[family-name:var(--font-heading)] text-[#B4B4CC]">Linux</h3>
                  <p className="text-sm text-[#6B7280] mb-1">AppImage / .deb</p>
                  <p className="text-xs text-[#6B7280] mb-4">Coming Soon</p>
                  
                  <div className="mt-auto w-full">
                    <button
                      disabled
                      className="w-full inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg bg-[#1B1B20] text-[#6B7280] font-medium cursor-not-allowed border border-[#2A2A35]/50 text-sm sm:text-base"
                    >
                      Coming Soon
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Features Section */}
          <div className={`transition-all duration-1000 delay-400 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="text-center mb-8 sm:mb-12">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-3 sm:mb-4 font-[family-name:var(--font-heading)]">
                What&apos;s Inside
              </h2>
              <p className="text-sm sm:text-base text-[#B4B4CC]">
                Everything you need to build production-ready MCP integrations
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 max-w-3xl mx-auto">
              {features.map((feature, i) => (
                <div 
                  key={i}
                  className="flex items-center gap-3 p-3 sm:p-4 rounded-lg bg-[#0E0F14] border border-[#2A2A35]/50"
                >
                  <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-gradient-to-br from-[#3B82F6]/20 to-[#2AB5A5]/20 flex items-center justify-center flex-shrink-0">
                    <CheckIcon className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#2AB5A5]" />
                  </div>
                  <span className="text-xs sm:text-sm text-[#B4B4CC]">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* System Requirements */}
          <div className={`mt-16 sm:mt-20 transition-all duration-1000 delay-500 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="bg-[#0E0F14] border border-[#2A2A35]/50 rounded-xl p-6 sm:p-8">
              <h3 className="text-base sm:text-lg font-semibold mb-4 sm:mb-6 font-[family-name:var(--font-heading)]">
                System Requirements (macOS)
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 text-sm">
                <div>
                  <p className="text-[#6B7280] mb-1 text-xs sm:text-sm">Operating System</p>
                  <p className="text-[#E5E7EB] text-xs sm:text-sm">macOS 12.0+</p>
                </div>
                <div>
                  <p className="text-[#6B7280] mb-1 text-xs sm:text-sm">Processor</p>
                  <p className="text-[#E5E7EB] text-xs sm:text-sm">Apple Silicon</p>
                </div>
                <div>
                  <p className="text-[#6B7280] mb-1 text-xs sm:text-sm">Memory</p>
                  <p className="text-[#E5E7EB] text-xs sm:text-sm">4 GB RAM</p>
                </div>
                <div>
                  <p className="text-[#6B7280] mb-1 text-xs sm:text-sm">Storage</p>
                  <p className="text-[#E5E7EB] text-xs sm:text-sm">200 MB</p>
                </div>
              </div>
            </div>
          </div>

          {/* Documentation Link */}
          <div className={`mt-8 sm:mt-12 text-center transition-all duration-1000 delay-600 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <p className="text-sm sm:text-base text-[#B4B4CC] mb-3 sm:mb-4">
              Need help getting started?
            </p>
            <a
              href="https://docs.nitrostack.ai/studio"
              className="inline-flex items-center gap-2 text-[#2AB5A5] hover:text-white transition-colors text-sm sm:text-base"
            >
              Read the Documentation
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </a>
          </div>
        </div>
      </main>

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
              <span className="text-xs sm:text-sm text-[#6B7280]">© 2025 NitroStack Inc.</span>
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
