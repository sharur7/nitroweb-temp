'use client';

import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ContactModal from '@/components/ContactModal';
import { CanvasRevealEffect } from '@/components/ui/sign-in-flow-1';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { CheckCircle2, Code2, Rocket, Users } from 'lucide-react';
import Link from 'next/link';

export default function HackathonRegisterPage() {
  const [isContactOpen, setIsContactOpen] = useState(false);

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip bg-background text-foreground">
      <div className="absolute inset-0 z-0">
        <CanvasRevealEffect
          animationSpeed={3}
          containerClassName="bg-background"
          colors={[[255, 255, 255], [255, 255, 255]]}
          dotSize={6}
          reverse={false}
        />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(0,0,0,1)_0%,_transparent_100%)]" />
        <div className="pointer-events-none absolute top-0 left-0 right-0 h-1/3 bg-gradient-to-b from-background to-transparent" />
      </div>

      <Navbar onContactClick={() => setIsContactOpen(true)} />

      <main className="relative z-10 flex-1 px-4 pt-24 pb-16">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <h1 className="mb-4 text-3xl leading-tight font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
              Register for NitroStack Hackathon
            </h1>
            <p className="mx-auto max-w-2xl text-lg text-foreground/70 sm:text-xl">
              For developers building deployable MCP integrations. Share your profile and project direction so we can fast-track serious builders.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="order-2 space-y-6 lg:order-1 lg:col-span-4">
              <Card className="border-border bg-muted/70 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-xl text-foreground">Why Register?</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex gap-3">
                    <Rocket className="mt-0.5 h-5 w-5 shrink-0 text-foreground/80" />
                    <div>
                      <p className="font-medium text-foreground">Build Fast, Ship Real</p>
                      <p className="text-sm text-foreground/60">48-hour sprint with production deployment focus</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <Code2 className="mt-0.5 h-5 w-5 shrink-0 text-foreground/80" />
                    <div>
                      <p className="font-medium text-foreground">Developer-First Workflow</p>
                      <p className="text-sm text-foreground/60">SDK, Studio, Cloud pipeline for shipping MCP</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <Users className="mt-0.5 h-5 w-5 shrink-0 text-foreground/80" />
                    <div>
                      <p className="font-medium text-foreground">Get Visibility</p>
                      <p className="text-sm text-foreground/60">Top projects get featured and amplified</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-border bg-muted/70 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-xl text-foreground">What Happens Next</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 text-sm text-foreground/80">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-foreground/60" />
                      <span>Review within 1-2 business days</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-foreground/60" />
                      <span>Selected builders receive onboarding details</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-foreground/60" />
                      <span>Start building immediately with docs + starter flow</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>

            <div className="order-1 lg:order-2 lg:col-span-8">
              <Card className="border-border bg-muted/70 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-2xl text-foreground">Hackathon Registration Form</CardTitle>
                  <CardDescription className="text-foreground/60">
                    Required fields are marked with *. We&apos;ll use this to validate fit and help you get started quickly.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form className="space-y-5">
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="firstName" className="text-foreground/90">
                          First Name <span className="text-red-400">*</span>
                        </Label>
                        <Input
                          id="firstName"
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
                        type="email"
                        placeholder="john@example.com"
                        className="border-border bg-muted/70 text-foreground placeholder:text-foreground/40 focus-visible:ring-white/20"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="github" className="text-foreground/90">
                        GitHub Profile URL <span className="text-red-400">*</span>
                      </Label>
                      <Input
                        id="github"
                        type="url"
                        placeholder="https://github.com/username"
                        className="border-border bg-muted/70 text-foreground placeholder:text-foreground/40 focus-visible:ring-white/20"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="interestArea" className="text-foreground/90">
                          Interest Area <span className="text-red-400">*</span>
                        </Label>
                        <select
                          id="interestArea"
                          required
                          defaultValue=""
                          className="h-10 w-full rounded-md border border-border bg-muted/70 px-3 text-sm text-foreground focus-visible:ring-2 focus-visible:ring-white/20 focus-visible:outline-none"
                        >
                          <option value="" disabled className="bg-background text-foreground/50">
                            Select an area
                          </option>
                          <option value="developer-tools" className="bg-background">Developer Tools</option>
                          <option value="automation" className="bg-background">Automation / Ops</option>
                          <option value="finance" className="bg-background">Finance / Payments</option>
                          <option value="productivity" className="bg-background">Productivity</option>
                          <option value="ai-agents" className="bg-background">AI Agents / Orchestration</option>
                          <option value="other" className="bg-background">Other</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="teamSize" className="text-foreground/90">Team Size</Label>
                        <Input
                          id="teamSize"
                          placeholder="Solo / 2 / 3"
                          className="border-border bg-muted/70 text-foreground placeholder:text-foreground/40 focus-visible:ring-white/20"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="projectIdea" className="text-foreground/90">
                        Project Idea <span className="text-red-400">*</span>
                      </Label>
                      <Textarea
                        id="projectIdea"
                        placeholder="Briefly describe what you plan to build and deploy."
                        rows={4}
                        className="resize-none border-border bg-muted/70 text-foreground placeholder:text-foreground/40 focus-visible:ring-white/20"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="additional" className="text-foreground/90">Additional Information</Label>
                      <Textarea
                        id="additional"
                        placeholder="MCP experience, timeline constraints, links, or anything else useful."
                        rows={3}
                        className="resize-none border-border bg-muted/70 text-foreground placeholder:text-foreground/40 focus-visible:ring-white/20"
                      />
                    </div>

                    <div className="pt-2">
                      <Button
                        type="submit"
                        className="w-full rounded-full bg-white px-8 py-3 font-semibold text-black hover:bg-[#187CF4] hover:text-foreground sm:w-auto"
                      >
                        Submit Registration
                      </Button>
                      <p className="mt-4 text-xs text-foreground/50">
                        By submitting this form, you agree to our{' '}
                        <Link href="/terms" className="text-foreground/70 underline hover:text-foreground">Terms of Service</Link>
                        {' '}and{' '}
                        <Link href="/privacy" className="text-foreground/70 underline hover:text-foreground">Privacy Policy</Link>.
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
      <div className="fixed inset-0 z-50 pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03]" />
    </div>
  );
}
