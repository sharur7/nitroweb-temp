'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ContactModal from '@/components/ContactModal';
import { getMcpmTemplateBySlug, type TemplateItemFromApi } from '@/lib/mcpm-api';
import { cn } from '@/lib/utils';
import { ArrowLeft, Rocket, Copy, Maximize2, X, Loader2, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { track, trackWebCtaClicked } from '@/lib/posthog';

function isHttpTransport(transport: string): boolean {
  const t = transport?.toLowerCase();
  return t === 'http' || t === 'https' || t === 'auto';
}

export default function TemplateDetailPage() {
  const params = useParams();
  const slug = typeof params.slug === 'string' ? params.slug : '';
  const [template, setTemplate] = useState<TemplateItemFromApi | null>(null);
  const [loading, setLoading] = useState(true);
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [copiedConfig, setCopiedConfig] = useState(false);
  const [codeExpanded, setCodeExpanded] = useState(false);
  const [showCopiedToast, setShowCopiedToast] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const fromApi = await getMcpmTemplateBySlug(slug);
        if (cancelled) return;
        setTemplate(fromApi);
        if (fromApi) {
          track('core_template_detail_viewed', { template_slug: slug, template_name: fromApi.name, categories: fromApi.categories });
        } else {
          track('validation_template_detail_failed', { template_slug: slug, reason: 'not_found' });
        }
      } catch {
        if (!cancelled) {
          setTemplate(null);
          track('validation_template_detail_failed', { template_slug: slug, reason: 'network' });
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen overflow-x-clip bg-background text-foreground selection:bg-signal-blue selection:text-primary-foreground">
        <Navbar onContactClick={() => setIsContactOpen(true)} />
        <div className="min-h-screen flex items-center justify-center pt-24">
          <div className="flex flex-col items-center gap-4">
            <Loader2 className="h-8 w-8 animate-spin text-foreground/50" />
            <p className="text-foreground/70">Loading...</p>
          </div>
        </div>
        <Footer />
        <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
        <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-50 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
      </div>
    );
  }

  if (!template) {
    return (
      <div className="min-h-screen overflow-x-clip bg-background text-foreground selection:bg-signal-blue selection:text-primary-foreground">
        <Navbar onContactClick={() => setIsContactOpen(true)} />
        <div className="min-h-screen flex items-center justify-center pt-24">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Template not found</h1>
            <Link href="/templates" className="text-foreground/70 hover:text-foreground underline">
              ← Back to Templates
            </Link>
          </div>
        </div>
        <Footer />
        <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
        <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-50 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
      </div>
    );
  }

  const configJson = JSON.stringify(
    {
      url: template.config.url,
      transport: template.config.transport,
      headers: template.config.headers,
    },
    null,
    2
  );

  const copyUrl = () => {
    navigator.clipboard.writeText(template.url);
    setCopiedUrl(true);
    track('core_template_config_copied', { template_slug: slug, content_type: 'url' });
    setTimeout(() => setCopiedUrl(false), 2000);
  };

  const copyConfig = () => {
    navigator.clipboard.writeText(configJson);
    setCopiedConfig(true);
    setShowCopiedToast(true);
    track('core_template_config_copied', { template_slug: slug, content_type: 'full_config' });
    setTimeout(() => setCopiedConfig(false), 2000);
    setTimeout(() => setShowCopiedToast(false), 2500);
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-background text-foreground selection:bg-signal-blue selection:text-primary-foreground">
      <Navbar onContactClick={() => setIsContactOpen(true)} />

      <main className="pt-24 pb-16">
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-8 md:py-12">
          {/* Back */}
          <Link
            href="/templates"
            className="inline-flex items-center gap-2 text-foreground/70 hover:text-foreground text-sm mb-8 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </Link>

          {/* Header: logo, title, subtitle (no top-right buttons) */}
          <div className="flex items-start gap-4 mb-12">
            <div
              className={cn(
                'h-14 w-14 rounded-full flex items-center justify-center text-foreground text-xl font-bold shrink-0',
                template.logoColor,
                template.logoColor === 'bg-white' && 'text-black'
              )}
            >
              {template.logoLetter}
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-foreground">{template.name}</h1>
              <p className="text-foreground/60 mt-1">{template.description}</p>
            </div>
          </div>

          {/* Two columns: Connection + CTA (left) | MCP Configuration (right). CTA aligns with code block. */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {/* Left: Connection, categories (no headline), then big CTA aligned with code block */}
            <div className="flex flex-col">
              <div>
                <h2 className="text-lg font-bold text-foreground mb-2">Connection</h2>
                <p className="text-sm text-foreground/60 mb-4">
                  Use this URL to connect to the official MCP server.
                </p>
                <div className="flex flex-col sm:flex-row gap-2">
                  <Input
                    readOnly
                    value={template.url}
                    className="min-w-0 flex-1 truncate rounded-xl border-border bg-muted/70 text-xs font-mono text-foreground/90 sm:text-sm"
                  />
                  <Button
                    type="button"
                    onClick={copyUrl}
                    className="rounded-xl border-border bg-muted/90 hover:bg-white/15 text-foreground px-4 shrink-0"
                  >
                    <Copy className="h-4 w-4 mr-2" />
                    {copiedUrl ? 'Copied' : 'Copy URL'}
                  </Button>
                </div>
                {/* Categories below URL, no headline */}
                <div className="flex flex-wrap gap-2 mt-3">
                  {template.categories.map((cat) => (
                    <span
                      key={cat}
                      className="text-xs uppercase tracking-wider px-3 py-1.5 rounded-lg bg-muted/90 text-foreground/80"
                    >
                      {cat}
                    </span>
                  ))}
                </div>
              </div>
              {/* Spacer so CTAs sit at bottom, vertically aligned with code snippet */}
              <div className="flex-1 min-h-4" />
              <div className="flex flex-col gap-3">
                <Link
                  href="/studio"
                  className="flex items-center justify-center gap-2 w-full py-4 px-6 rounded-xl font-semibold text-black bg-white hover:bg-white/90 border border-border transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.08)] hover:shadow-[0_0_28px_rgba(255,255,255,0.15)] text-lg"
                  onClick={() => track('core_template_cta_clicked', { template_slug: slug, cta: 'studio' })}
                >
                  <ExternalLink className="h-5 w-5" />
                  Open in NitroStudio
                </Link>
                {isHttpTransport(template.config.transport) && (
                  <Link
                    href="/cloud"
                    className="flex items-center justify-center gap-2 w-full py-4 px-6 rounded-xl font-semibold border border-border bg-muted/70 text-foreground hover:bg-muted/90 transition-all duration-300 text-lg"
                    onClick={() => {
                      track('core_template_cta_clicked', { template_slug: slug, cta: 'cloud' });
                      trackWebCtaClicked({
                        cta_id: `template_detail_${slug}_host_on_cloud`,
                        destination: 'https://cloud.nitrostack.ai',
                        source_page: `/templates/${slug}`,
                        source_section: 'template_detail',
                        cta_label: 'Host on Nitro Cloud',
                      });
                    }}
                  >
                    <Rocket className="h-5 w-5" />
                    Host on Nitro Cloud
                  </Link>
                )}
              </div>
            </div>

            {/* Right: MCP Configuration */}
            <div className="relative">
              <h2 className="text-lg font-bold text-foreground mb-2">MCP Configuration</h2>
              <p className="text-sm text-foreground/60 mb-4">
                This is the configuration you can use as a starting point.
              </p>
              <div className="rounded-xl border border-border bg-[#0d0d0d] overflow-hidden">
                {/* Window controls + actions */}
                <div className="flex items-center justify-between px-4 py-2 border-b border-border bg-muted/70">
                  <div className="flex gap-1.5">
                    <span className="h-3 w-3 rounded-full bg-red-500/80" />
                    <span className="h-3 w-3 rounded-full bg-yellow-500/80" />
                    <span className="h-3 w-3 rounded-full bg-green-500/80" />
                  </div>
                  <div className="flex items-center gap-1">
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => setCodeExpanded(true)}
                      className="h-8 w-8 text-foreground/50 hover:text-foreground hover:bg-muted/90"
                      aria-label="Expand"
                    >
                      <Maximize2 className="h-4 w-4" />
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={copyConfig}
                      className="h-8 w-8 text-foreground/50 hover:text-foreground hover:bg-muted/90 relative"
                      aria-label="Copy"
                    >
                      <Copy className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                {/* Green "Copied to Clipboard" toast - fixed position with entrance animation */}
                {showCopiedToast && (
                  <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[100] px-5 py-3 rounded-xl bg-emerald-500 text-foreground text-sm font-semibold shadow-lg animate-fade-in">
                    Copied to Clipboard
                  </div>
                )}
                <pre className="p-4 overflow-x-auto text-sm font-mono leading-relaxed">
                  <code className="text-foreground/90">
                    <span className="text-foreground">{'{'}</span>
                    {'\n'}
                    <span className="text-foreground/80">  </span>
                    <span className="text-foreground">"url"</span>
                    <span className="text-foreground">: </span>
                    <span className="text-amber-400">"{template.config.url}"</span>
                    <span className="text-foreground/60">,</span>
                    {'\n'}
                    <span className="text-foreground/80">  </span>
                    <span className="text-foreground">"transport"</span>
                    <span className="text-foreground">: </span>
                    <span className="text-amber-400">"{template.config.transport}"</span>
                    <span className="text-foreground/60">,</span>
                    {'\n'}
                    <span className="text-foreground/80">  </span>
                    <span className="text-foreground">"headers"</span>
                    <span className="text-foreground">: </span>
                    <span className="text-foreground">{'{}'}</span>
                    {'\n'}
                    <span className="text-foreground">{'}'}</span>
                  </code>
                </pre>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-50 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

      {/* Expanded code overlay */}
      {codeExpanded && (
        <div
          className="fixed inset-0 z-50 bg-background/90 backdrop-blur-sm flex flex-col p-4 md:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="Expanded code"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-foreground">MCP Configuration</h3>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => setCodeExpanded(false)}
              className="h-10 w-10 rounded-full text-foreground/70 hover:text-foreground hover:bg-muted/90"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>
          <div className="flex-1 rounded-xl border border-border bg-[#0d0d0d] overflow-auto">
            <div className="flex items-center justify-between px-4 py-2 border-b border-border bg-muted/70 sticky top-0 z-10">
              <div className="flex gap-1.5">
                <span className="h-3 w-3 rounded-full bg-red-500/80" />
                <span className="h-3 w-3 rounded-full bg-yellow-500/80" />
                <span className="h-3 w-3 rounded-full bg-green-500/80" />
              </div>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={copyConfig}
                className="text-foreground/70 hover:text-foreground hover:bg-muted/90"
              >
                <Copy className="h-4 w-4 mr-2" />
                Copy
              </Button>
            </div>
            <pre className="p-6 text-sm font-mono leading-relaxed">
              <code className="text-foreground/90">{configJson}</code>
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}
