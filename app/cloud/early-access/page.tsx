'use client';

import React, { useState, type FormEvent } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ContactModal from '@/components/ContactModal';
import { CanvasRevealEffect } from '@/components/ui/sign-in-flow-1';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Headphones, Lightbulb, BadgeDollarSign, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';
import { track, identifyWebLead } from '@/lib/posthog';

export default function EarlyAccessPage() {
  const [isContactOpen, setIsContactOpen] = useState(false);

  const handleEarlyAccessSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const email = String(formData.get('email') ?? '')
      .trim()
      .toLowerCase();
    const firstName = String(formData.get('firstName') ?? '').trim();
    const lastName = String(formData.get('lastName') ?? '').trim();
    const role = String(formData.get('role') ?? '').trim();
    const useCase = String(formData.get('useCase') ?? '');
    const additional = String(formData.get('additional') ?? '');
    if (email) {
      identifyWebLead(email, {
        first_name: firstName || undefined,
        last_name: lastName || undefined,
        name: [firstName, lastName].filter(Boolean).join(' ').trim() || undefined,
      });
    }
    track('core_early_access_submitted', {
      source_page: '/cloud/early-access',
      submitted_at: new Date().toISOString(),
      role: role || 'unknown',
      user_email: email,
      use_case_length_chars: useCase.length,
      additional_info_length_chars: additional.length,
      has_github: Boolean(String(formData.get('github') ?? '').trim()),
      has_website: Boolean(String(formData.get('website') ?? '').trim()),
    });
  };

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip bg-background text-foreground">
      {/* Same background as sign-in flow - do not change */}
      <div className="absolute inset-0 z-0">
        <CanvasRevealEffect
          animationSpeed={3}
          containerClassName="bg-background"
          colors={[[255, 255, 255], [255, 255, 255]]}
          dotSize={6}
          reverse={false}
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(0,0,0,1)_0%,_transparent_100%)] pointer-events-none" />
        <div className="absolute top-0 left-0 right-0 h-1/3 bg-gradient-to-b from-background to-transparent pointer-events-none" />
      </div>

      <Navbar onContactClick={() => setIsContactOpen(true)} />

      <main className="relative z-10 flex-1 pt-24 pb-16 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Headline & subtext */}
          <div className="text-center mb-12">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight tracking-tight text-foreground mb-4">
              Join the Future of MCP Development
            </h1>
            <p className="text-lg sm:text-xl text-foreground/70 max-w-2xl mx-auto">
              NitroCloud is currently in early access. Apply now to be among the first to build and deploy MCP applications at scale.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left column: Benefits + What to Expect (top left of main table) */}
            <div className="lg:col-span-4 space-y-6 order-2 lg:order-1">
              {/* Early Access Benefits */}
              <Card className="border-border bg-muted/70 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-foreground text-xl">Early Access Benefits</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex gap-3">
                    <Headphones className="h-5 w-5 text-foreground/80 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-foreground">Priority Support</p>
                      <p className="text-sm text-foreground/60">Direct access to our team</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <Lightbulb className="h-5 w-5 text-foreground/80 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-foreground">Influence Product</p>
                      <p className="text-sm text-foreground/60">Shape the platform roadmap</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <BadgeDollarSign className="h-5 w-5 text-foreground/80 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-foreground">Exclusive Pricing</p>
                      <p className="text-sm text-foreground/60">Special rates for early adopters</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* What to Expect */}
              <Card className="border-border bg-muted/70 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-foreground text-xl">What to Expect</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 text-foreground/80 text-sm">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-foreground/60 shrink-0 mt-0.5" />
                      <span>Review typically takes 1-2 business days</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-foreground/60 shrink-0 mt-0.5" />
                      <span>You&apos;ll receive an email with next steps</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-foreground/60 shrink-0 mt-0.5" />
                      <span>Full platform access upon approval</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>

            {/* Right column: Main application form */}
            <div className="lg:col-span-8 order-1 lg:order-2">
              <Card className="border-border bg-muted/70 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-foreground text-2xl">Early Access Application</CardTitle>
                  <CardDescription className="text-foreground/60">
                    Tell us about yourself and your use case. We&apos;re looking for developers and teams building innovative MCP applications.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form className="space-y-5" onSubmit={handleEarlyAccessSubmit}>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="space-y-2">
                        <Label htmlFor="firstName" className="text-foreground/90">
                          First Name <span className="text-red-400">*</span>
                        </Label>
                        <Input
                          id="firstName"
                          name="firstName"
                          placeholder="John"
                          className="border-border bg-muted/70 text-foreground placeholder:text-foreground/40 focus-visible:ring-white/20"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName" className="text-foreground/90">
                          Last Name <span className="text-red-400">*</span>
                        </Label>
                        <Input
                          id="lastName"
                          name="lastName"
                          placeholder="Doe"
                          className="border-border bg-muted/70 text-foreground placeholder:text-foreground/40 focus-visible:ring-white/20"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-foreground/90">
                        Email Address <span className="text-red-400">*</span>
                      </Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="john@example.com"
                        className="border-border bg-muted/70 text-foreground placeholder:text-foreground/40 focus-visible:ring-white/20"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="space-y-2">
                        <Label htmlFor="company" className="text-foreground/90">Company</Label>
                        <Input
                          id="company"
                          name="company"
                          placeholder="Acme Corp"
                          className="border-border bg-muted/70 text-foreground placeholder:text-foreground/40 focus-visible:ring-white/20"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="role" className="text-foreground/90">Role</Label>
                        <Input
                          id="role"
                          name="role"
                          placeholder="Software Engineer"
                          className="border-border bg-muted/70 text-foreground placeholder:text-foreground/40 focus-visible:ring-white/20"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="space-y-2">
                        <Label htmlFor="github" className="text-foreground/90">GitHub Username</Label>
                        <Input
                          id="github"
                          name="github"
                          placeholder="johndoe"
                          className="border-border bg-muted/70 text-foreground placeholder:text-foreground/40 focus-visible:ring-white/20"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="website" className="text-foreground/90">Website</Label>
                        <Input
                          id="website"
                          name="website"
                          type="url"
                          placeholder="https://example.com"
                          className="border-border bg-muted/70 text-foreground placeholder:text-foreground/40 focus-visible:ring-white/20"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="useCase" className="text-foreground/90">
                        Use Case <span className="text-red-400">*</span>
                      </Label>
                      <Textarea
                        id="useCase"
                        name="useCase"
                        placeholder="Tell us about your project and how you plan to use NitroCloud..."
                        rows={4}
                        className="border-border bg-muted/70 text-foreground placeholder:text-foreground/40 focus-visible:ring-white/20 resize-none"
                        required
                      />
                      <p className="text-xs text-foreground/50">
                        Please describe your project, expected scale, and specific requirements.
                      </p>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="additional" className="text-foreground/90">Additional Information</Label>
                      <Textarea
                        id="additional"
                        name="additional"
                        placeholder="Anything else you'd like us to know?"
                        rows={3}
                        className="border-border bg-muted/70 text-foreground placeholder:text-foreground/40 focus-visible:ring-white/20 resize-none"
                      />
                    </div>

                    <div className="pt-2">
                      <Button
                        type="submit"
                        className="w-full sm:w-auto bg-white text-black hover:bg-white/90 font-semibold px-8 py-3 rounded-full"
                      >
                        Submit Application
                      </Button>
                      <p className="text-xs text-foreground/50 mt-4">
                        By submitting this form, you agree to our{' '}
                        <Link href="/terms" className="underline text-foreground/70 hover:text-foreground">Terms of Service</Link>
                        {' '}and{' '}
                        <Link href="/privacy" className="underline text-foreground/70 hover:text-foreground">Privacy Policy</Link>.
                      </p>
                    </div>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>

      <Footer />
      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-50 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
    </div>
  );
}
