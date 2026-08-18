'use client';

import React, { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ContactModal from '@/components/ContactModal';
import { getMcpmTemplates, type TemplateItemFromApi } from '@/lib/mcpm-api';
import { cn } from '@/lib/utils';
import { Search, LayoutGrid, List, Copy, ChevronRight, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { track } from '@/lib/posthog';

export default function TemplatesPage() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [templates, setTemplates] = useState<TemplateItemFromApi[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const start = performance.now();
      try {
        const fromApi = await getMcpmTemplates();
        const duration_ms = Math.round(performance.now() - start);
        if (cancelled) return;
        setTemplates(fromApi);
        track('core_template_list_viewed', { template_count: fromApi.length });
        track('perf_templates_api_latency', { duration_ms, success: true });
      } catch (e) {
        const duration_ms = Math.round(performance.now() - start);
        if (!cancelled) {
          const message = e instanceof Error ? e.message : 'Failed to load servers';
          setError(message);
          track('perf_templates_api_latency', { duration_ms, success: false });
          track('validation_templates_load_failed', { error_message_hash: message?.substring(0, 50) });
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, []);

  const filtered = useMemo(() => {
    if (!search.trim()) return templates;
    const q = search.toLowerCase().trim();
    return templates.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.categories.some((c) => c.toLowerCase().includes(q))
    );
  }, [templates, search]);

  const copyUrl = (e: React.MouseEvent, url: string) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(url);
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-background text-foreground selection:bg-signal-blue selection:text-primary-foreground">
      <Navbar onContactClick={() => setIsContactOpen(true)} />

      <main className="pt-24 pb-16">
        {/* Use Cases–style section container (no glowing animation) */}
        <section className="w-full py-20 lg:py-32 bg-background" id="templates">
          <div className="container mx-auto px-4">
            {/* Headline + subtext */}
            <div className="flex flex-col items-center text-center gap-8 mb-12">
              <Badge variant="outline" className="bg-muted/70 text-foreground border-border px-4 py-1 rounded-full text-sm font-bold">
                Templates
              </Badge>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground max-w-4xl leading-tight">
                Ready-to-use MCP server templates
              </h1>
              <p className="text-lg text-foreground/50 max-w-3xl leading-relaxed">
                Find community-sourced MCP servers, copy their connection details, and test their tools in NitroStudio. Browse by integration or use case to connect an existing server without starting from scratch.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto mb-12" aria-label="How to use an MCP server template">
              {[
                {
                  step: '1',
                  title: 'Find a server',
                  description: 'Search the directory by product, category, or use case, then open a listing to review its connection details.',
                },
                {
                  step: '2',
                  title: 'Copy the configuration',
                  description: 'Copy the listed command or server URL and add any environment variables required by that provider.',
                },
                {
                  step: '3',
                  title: 'Connect and test',
                  description: 'Open the configuration in NitroStudio to inspect tools, provide test inputs, and check the server response.',
                },
              ].map((item) => (
                <div key={item.step} className="rounded-2xl border border-border bg-card p-6 text-left">
                  <span className="mb-4 flex h-8 w-8 items-center justify-center rounded-full bg-muted text-sm font-bold text-foreground">
                    {item.step}
                  </span>
                  <h2 className="text-lg font-bold text-foreground">{item.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/60">{item.description}</p>
                </div>
              ))}
            </div>

            {/* Search + view toggles */}
            <div className="flex flex-col sm:flex-row gap-4 mb-10 max-w-4xl mx-auto">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-foreground/40" />
                <Input
                  type="search"
                  placeholder="Search servers..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-10 h-11 rounded-xl border-border bg-muted/70 text-foreground placeholder:text-foreground/40 focus-visible:ring-white/20"
                />
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setViewMode('list')}
                  className={cn(
                    'h-11 w-11 rounded-lg text-foreground/60 hover:text-foreground hover:bg-muted/90',
                    viewMode === 'list' && 'bg-muted/90 text-foreground'
                  )}
                  aria-label="List view"
                >
                  <List className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setViewMode('grid')}
                  className={cn(
                    'h-11 w-11 rounded-lg text-foreground/60 hover:text-foreground hover:bg-muted/90',
                    viewMode === 'grid' && 'bg-muted/90 text-foreground'
                  )}
                  aria-label="Grid view"
                >
                  <LayoutGrid className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Template grid / list – Use Cases style cards (no glow) */}
            {loading ? (
              <div className="flex justify-center items-center py-24">
                <Loader2 className="h-8 w-8 text-foreground/50 animate-spin" />
              </div>
            ) : error ? (
              <p className="text-center text-amber-500/80 py-8">Failed to load servers. {error}</p>
            ) : null}
            <div
              className={cn(
                'max-w-7xl mx-auto',
                viewMode === 'grid'
                  ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-4'
                  : 'flex flex-col gap-4'
              )}
              style={loading ? { display: 'none' } : undefined}
            >
              {filtered.map((template) => (
                <Link
                  key={template.slug}
                  href={`/templates/${template.slug}`}
                  className={cn(
                    'group block min-h-[14rem] list-none',
                    viewMode === 'list' && 'flex flex-row items-center gap-6 min-h-0'
                  )}
                >
                  {/* Use Cases–style container: outer + inner, no GlowingEffect. List view: no semi-filled grey. */}
                  <div className={cn(
                    'relative h-full rounded-[1.25rem] border-[0.75px] border-border p-2 md:rounded-[1.5rem] md:p-3 transition-all hover:border-border',
                    viewMode === 'list' && 'flex flex-1'
                  )}>
                    <div className={cn(
                      'relative flex h-full flex-col justify-between gap-6 overflow-hidden rounded-xl border-[0.75px] border-border/50 p-6 md:p-8',
                      viewMode === 'grid' && 'bg-card shadow-sm dark:shadow-[0px_0px_27px_0px_rgba(45,45,45,0.3)]',
                      viewMode === 'list' && 'flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 bg-transparent shadow-none'
                    )}>
                      {viewMode === 'grid' ? (
                        <>
                          <div className="flex justify-between items-start">
                            <h3 className="text-xl font-bold tracking-tight text-foreground md:text-2xl">{template.name}</h3>
                            <div
                              className={cn(
                                'h-10 w-10 rounded-lg flex items-center justify-center text-foreground font-bold shrink-0 border-[0.75px] border-border bg-muted/70',
                                template.logoColor,
                                template.logoColor === 'bg-white' && 'text-black'
                              )}
                            >
                              {template.logoLetter}
                            </div>
                          </div>
                          <p className="text-sm leading-relaxed text-foreground/50 md:text-base line-clamp-2">{template.description}</p>
                          <div className="flex items-center justify-between gap-2 mt-auto">
                            <div className="flex items-center gap-2 min-w-0">
                              <span className="text-xs text-foreground/50 truncate">{template.url.replace(/^https?:\/\//, '')}</span>
                              <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8 shrink-0 text-foreground/50 hover:text-foreground hover:bg-muted/90"
                                onClick={(e) => copyUrl(e, template.url)}
                                aria-label="Copy URL"
                              >
                                <Copy className="h-3.5 w-3.5" />
                              </Button>
                            </div>
                            <ChevronRight className="h-5 w-5 text-foreground/40 group-hover:text-foreground shrink-0" />
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {template.categories.map((cat) => (
                              <span
                                key={cat}
                                className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-md bg-muted/90 text-foreground/70"
                              >
                                {cat}
                              </span>
                            ))}
                          </div>
                        </>
                      ) : (
                        <>
                          <div
                            className={cn(
                              'h-12 w-12 rounded-xl flex items-center justify-center text-foreground font-bold shrink-0 border-[0.75px] border-border bg-muted/70',
                              template.logoColor,
                              template.logoColor === 'bg-white' && 'text-black'
                            )}
                          >
                            {template.logoLetter}
                          </div>
                          <div className="min-w-0 flex-1">
                            <h3 className="text-xl font-bold tracking-tight text-foreground">{template.name}</h3>
                            <p className="text-sm text-foreground/50 truncate">{template.description}</p>
                            <div className="flex items-center gap-2 mt-1">
                              <span className="text-xs text-foreground/50 truncate">{template.url.replace(/^https?:\/\//, '')}</span>
                              <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                className="h-7 w-7 shrink-0 text-foreground/50 hover:text-foreground"
                                onClick={(e) => copyUrl(e, template.url)}
                                aria-label="Copy URL"
                              >
                                <Copy className="h-3 w-3" />
                              </Button>
                            </div>
                          </div>
                          <div className="flex flex-wrap gap-1.5 shrink-0">
                            {template.categories.map((cat) => (
                              <span
                                key={cat}
                                className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-md bg-muted/90 text-foreground/70"
                              >
                                {cat}
                              </span>
                            ))}
                          </div>
                          <ChevronRight className="h-5 w-5 text-foreground/40 group-hover:text-foreground shrink-0" />
                        </>
                      )}
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {filtered.length === 0 && !loading && (
              <p className="text-center text-foreground/50 py-12">No servers match your search.</p>
            )}

            <div className="max-w-5xl mx-auto mt-16 rounded-2xl border border-border bg-card p-8 md:p-10">
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground">
                Need an MCP server boilerplate instead?
              </h2>
              <p className="mt-4 max-w-3xl leading-relaxed text-foreground/60">
                These listings help you connect to existing MCP servers. To build your own TypeScript MCP server, use the NitroStack SDK to scaffold a project, define tools with typed schemas, and run it locally with hot reload.
              </p>
              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <Link
                  href="/sdk"
                  className="inline-flex items-center justify-center rounded-lg bg-foreground px-5 py-3 text-sm font-bold text-background transition-opacity hover:opacity-90"
                >
                  Build with the TypeScript SDK
                </Link>
                <Link
                  href="/studio"
                  className="inline-flex items-center justify-center rounded-lg border border-border px-5 py-3 text-sm font-bold text-foreground transition-colors hover:bg-muted"
                >
                  Test a server in NitroStudio
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-50 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
    </div>
  );
}
