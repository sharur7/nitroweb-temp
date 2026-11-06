'use client';

import React, { useState, type FormEvent } from 'react';
import { CheckCircle2, Sparkles } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { MarketingApiError, submitDemoRequest } from '@/lib/marketing-api';
import { track, identifyWebLead } from '@/lib/posthog';

interface GetDemoModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  sourcePage?: string;
  sourceSection?: string;
}

const FIELD_CLASS =
  'bg-muted/70 border-border text-foreground placeholder:text-foreground/30 h-12 rounded-xl focus-visible:ring-signal-blue';

export default function GetDemoModal({
  open,
  onOpenChange,
  sourcePage = '/',
  sourceSection = 'hero',
}: GetDemoModalProps) {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    const formData = new FormData(e.currentTarget);
    const name = (formData.get('name') as string | null)?.trim() ?? '';
    const email = (formData.get('email') as string | null)?.trim() ?? '';
    const company = (formData.get('company') as string | null)?.trim() ?? '';
    try {
      await submitDemoRequest({
        name,
        email,
        company,
        sourcePage,
        sourceSection,
      });
      const emailNorm = email.trim().toLowerCase();
      if (emailNorm) {
        identifyWebLead(emailNorm, { name: name || undefined });
      }
      track('get_demo_requested', {
        source_page: sourcePage,
        source_section: sourceSection,
        submitted_at: new Date().toISOString(),
        user_email: emailNorm,
        has_name: Boolean(name),
        has_company: Boolean(company.trim()),
      });
      setSubmitted(true);
    } catch (err) {
      const message =
        err instanceof MarketingApiError
          ? err.message
          : 'Something went wrong. Please try again.';
      setError(message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleOpenChange = (next: boolean) => {
    if (!next) {
      // Reset the form state a short beat after close so the transition doesn't flash the empty state
      setTimeout(() => {
        setSubmitted(false);
        setError(null);
      }, 200);
    }
    onOpenChange(next);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="max-w-md max-h-[calc(100dvh-1rem)] overflow-y-auto overflow-x-hidden border-white/10 bg-[#0A0A0A] p-0 sm:max-w-lg">
        {/* Ambient glow */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-40"
          style={{
            background:
              'radial-gradient(70% 100% at 50% 0%, rgba(24,124,244,0.28) 0%, rgba(5,163,253,0.08) 40%, transparent 75%)',
          }}
        />

        <div className="relative p-6 sm:p-8">
          {submitted ? (
            <div className="flex flex-col items-center py-6 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#05A3FD]/30 bg-[#05A3FD]/10">
                <CheckCircle2 className="h-7 w-7 text-[#05A3FD]" aria-hidden />
              </div>
              <h3 className="mt-5 font-poppins text-xl font-bold tracking-tight text-foreground">
                Demo request received.
              </h3>
              <p className="mt-2 font-poppins text-sm text-white/65">
                A member of our team will reach out shortly to schedule a personalized walkthrough of NitroStack.
              </p>
              <Button
                type="button"
                onClick={() => handleOpenChange(false)}
                className="mt-6 h-11 rounded-full bg-white px-6 font-poppins text-sm font-bold uppercase tracking-widest text-black transition-colors hover:bg-[#187CF4] hover:text-white"
              >
                Close
              </Button>
            </div>
          ) : (
            <>
              <DialogHeader className="text-center sm:text-left">
                <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 backdrop-blur-md sm:mx-0 sm:self-start">
                  <Sparkles className="h-3.5 w-3.5 text-[#9BD0FF]" aria-hidden />
                  <span className="font-poppins text-[10px] font-semibold uppercase tracking-[0.18em] text-[#9BD0FF]">
                    Book a Demo
                  </span>
                </div>
                <DialogTitle className="mt-4 font-poppins text-2xl font-bold tracking-tight text-foreground sm:text-[26px]">
                  See NitroStack in action.
                </DialogTitle>
                <DialogDescription className="font-poppins text-sm text-white/60">
                  Tell us a bit about you and we&apos;ll set up a live walkthrough tailored to your product.
                </DialogDescription>
              </DialogHeader>

              <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
                <Field id="get-demo-name" label="Name *">
                  <Input
                    id="get-demo-name"
                    name="name"
                    required
                    autoComplete="name"
                    placeholder="Alex Chen"
                    className={FIELD_CLASS}
                  />
                </Field>

                <Field id="get-demo-email" label="Work Email *">
                  <Input
                    id="get-demo-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="alex@yourcompany.com"
                    className={FIELD_CLASS}
                  />
                </Field>

                <Field id="get-demo-company" label="Company *">
                  <Input
                    id="get-demo-company"
                    name="company"
                    required
                    autoComplete="organization"
                    placeholder="Acme Inc."
                    className={FIELD_CLASS}
                  />
                </Field>

                {error ? (
                  <p className="font-poppins text-sm text-red-400" role="alert">
                    {error}
                  </p>
                ) : null}

                <Button
                  type="submit"
                  disabled={submitting}
                  className="mt-2 h-12 w-full rounded-xl bg-white font-poppins text-sm font-bold uppercase tracking-widest text-black transition-colors hover:bg-[#187CF4] hover:text-white disabled:opacity-70"
                >
                  {submitting ? 'Requesting…' : 'Request Demo'}
                </Button>

                <p className="text-center font-poppins text-[11px] text-white/40">
                  We&apos;ll only use your info to reach out about the demo.
                </p>
              </form>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

function Field({
  id,
  label,
  children,
}: {
  id: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid w-full items-center gap-1.5">
      <Label htmlFor={id} className="text-xs font-bold uppercase tracking-widest text-foreground/50">
        {label}
      </Label>
      {children}
    </div>
  );
}
