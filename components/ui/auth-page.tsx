'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Check, ChevronLeft, Eye, EyeOff, Github } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { FallingPattern } from '@/components/ui/falling-pattern';
import { track, identifyWebLead } from '@/lib/posthog';

export function AuthPage() {
  const [mode, setMode] = useState<'signup' | 'signin'>('signup');
  const [showPassword, setShowPassword] = useState(false);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const passwordChecks = [
    { label: '8+ Characters', met: password.length >= 8 },
    { label: 'Uppercase', met: /[A-Z]/.test(password) },
    { label: 'Lowercase', met: /[a-z]/.test(password) },
    { label: 'Number', met: /\d/.test(password) },
    { label: 'Special Char', met: /[^A-Za-z0-9]/.test(password) },
  ];
  const allPasswordCriteriaMet = passwordChecks.every((c) => c.met);

  const handleSignupEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const emailNorm = email.trim().toLowerCase();
    if (emailNorm) {
      identifyWebLead(emailNorm, {
        first_name: firstName.trim() || undefined,
        last_name: lastName.trim() || undefined,
        name: `${firstName} ${lastName}`.trim() || undefined,
      });
    }
    track('core_auth_form_submitted', {
      flow: 'signup',
      method: 'email',
      user_email: emailNorm,
    });
  };

  const handleSigninEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const emailNorm = email.trim().toLowerCase();
    if (emailNorm) {
      identifyWebLead(emailNorm);
    }
    track('core_auth_form_submitted', {
      flow: 'signin',
      method: 'email',
      user_email: emailNorm,
    });
  };

  return (
    <main className="relative lg:grid lg:h-screen lg:grid-cols-2 lg:overflow-hidden">
      {/* Left: FallingPattern (prompt design) + logo + NitroStack */}
      <div className="relative hidden h-full flex-col border-r border-border overflow-hidden lg:flex">
        <FallingPattern
          className="absolute inset-0 h-full w-full"
          color="rgba(255,255,255,0.95)"
          backgroundColor="#000000"
          duration={150}
          blurIntensity="0.35em"
          density={1}
        />
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-6">
          <div className="relative w-16 h-16 shrink-0">
            <Image
              src="/assets/white_logo.png"
              alt="NitroStack"
              fill
              className="object-contain"
              priority
            />
          </div>
          <div className="flex flex-col items-center gap-2">
            <h1 className="font-heading text-4xl font-bold tracking-tight text-foreground">
              NitroStack
            </h1>
            <p className="font-body text-lg text-foreground/70 tracking-wide">
              Create Future of Apps
            </p>
          </div>
        </div>
      </div>

      {/* Right: Back + forms */}
      <div className="relative flex min-h-screen flex-col justify-center p-4 bg-background">
        {/* Subtle radial decorative overlays */}
        <div
          aria-hidden
          className="absolute inset-0 isolate contain-strict -z-10 opacity-60"
        >
          <div className="bg-[radial-gradient(68.54%_68.72%_at_55.02%_31.46%,var(--color-foreground)_0,hsla(0,0%,55%,.02)_50%,var(--color-foreground)_80%)] absolute top-0 right-0 h-[320px] w-[140px] -translate-y-[87.5px] rounded-full opacity-[0.06]" />
          <div className="bg-[radial-gradient(50%_50%_at_50%_50%,var(--color-foreground)_0,var(--color-foreground)_80%,transparent_100%)] absolute top-0 right-0 h-[320px] w-[60px] translate-x-[5%] -translate-y-1/2 rounded-full opacity-[0.04]" />
          <div className="bg-[radial-gradient(50%_50%_at_50%_50%,var(--color-foreground)_0,var(--color-foreground)_80%,transparent_100%)] absolute top-0 right-0 h-[320px] w-[60px] -translate-y-[87.5px] rounded-full opacity-[0.04]" />
        </div>

        {/* Back button , top-right */}
        <Button variant="ghost" className="absolute top-7 right-5 text-foreground hover:bg-muted/90" asChild>
          <Link href="/cloud">
            Back
            <ChevronLeft className="size-4 ml-1 rotate-180" />
          </Link>
        </Button>

        <div className="mx-auto w-full max-w-md space-y-4 pt-8">
          {/* Mobile: NitroStack */}
          <div className="flex flex-col items-center justify-center gap-1 lg:hidden mb-4">
            <p className="font-heading text-2xl font-black text-foreground">NitroStack</p>
            <p className="font-body text-sm text-foreground/50">Create Future of Apps</p>
          </div>

          {mode === 'signup' ? (
            <>
              <div className="flex flex-col space-y-1">
                <h1 className="font-heading text-2xl font-bold tracking-wide text-foreground">
                  Sign Up Account
                </h1>
                <p className="text-muted-foreground text-base font-body">
                  Enter your personal data to create your account.
                </p>
              </div>

              <form className="space-y-4" onSubmit={handleSignupEmailSubmit}>
                <div>
                  <label className="font-body text-base font-medium text-foreground block mb-2">
                    First Name
                  </label>
                  <Input
                    placeholder="John"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className="bg-muted/50 border-border text-foreground placeholder:text-muted-foreground"
                  />
                </div>
                <div>
                  <label className="font-body text-base font-medium text-foreground block mb-2">
                    Last Name
                  </label>
                  <Input
                    placeholder="Doe"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className="bg-muted/50 border-border text-foreground placeholder:text-muted-foreground"
                  />
                </div>
                <div>
                  <label className="font-body text-base font-medium text-foreground block mb-2">
                    Email Address
                  </label>
                  <Input
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="bg-muted/50 border-border text-foreground placeholder:text-muted-foreground"
                  />
                </div>
                <div>
                  <label className="font-body text-base font-medium text-foreground block mb-2">
                    Password
                  </label>
                  <div className="relative">
                    <Input
                      type={showPassword ? 'text' : 'password'}
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="bg-muted/50 border-border text-foreground placeholder:text-muted-foreground pr-10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                      {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                    </button>
                  </div>
                </div>

                <div className="flex flex-wrap gap-x-4 gap-y-2 font-body text-xs font-normal">
                  {passwordChecks.map((c) => (
                    <span
                      key={c.label}
                      className={`inline-flex items-center gap-1.5 ${c.met ? 'text-emerald-400' : 'text-muted-foreground'}`}
                    >
                      {c.met ? <Check className="size-3.5 shrink-0 text-emerald-400" /> : null}
                      {c.label}
                    </span>
                  ))}
                </div>

                <Button
                  type="submit"
                  disabled={!allPasswordCriteriaMet}
                  className="w-full bg-white text-black hover:bg-white/90 font-semibold disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Create Account
                </Button>
              </form>

              <AuthSeparator label="OR CREATE WITH" />

              <Button
                type="button"
                size="lg"
                variant="outline"
                className="w-full border-border bg-transparent text-foreground hover:bg-[#187CF4] hover:border-[#187CF4] hover:text-foreground"
                onClick={() => track('core_auth_form_submitted', { flow: 'signup', method: 'github' })}
              >
                <Github className="size-4 mr-2" />
                Sign Up with GitHub
              </Button>

              <p className="text-muted-foreground text-sm font-body text-center">
                Already have an account?{' '}
                <button
                  type="button"
                  onClick={() => { setMode('signin'); setPassword(''); }}
                  className="font-semibold text-foreground hover:underline"
                >
                  Sign In
                </button>
              </p>
            </>
          ) : (
            <>
              <div className="flex flex-col space-y-1">
                <h1 className="font-heading text-2xl font-bold tracking-wide text-foreground">
                  Sign In
                </h1>
                <p className="text-muted-foreground text-base font-body">
                  Enter your credentials to sign in.
                </p>
              </div>

              <form className="space-y-4" onSubmit={handleSigninEmailSubmit}>
                <div>
                  <label className="font-body text-base font-medium text-foreground block mb-2">
                    Email Address
                  </label>
                  <Input
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="bg-muted/50 border-border text-foreground placeholder:text-muted-foreground"
                  />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="font-body text-base font-medium text-foreground">
                      Password
                    </label>
                    <Link href="#" className="font-body text-sm font-semibold text-muted-foreground hover:text-foreground">
                      Forgot?
                    </Link>
                  </div>
                  <div className="relative">
                    <Input
                      type={showPassword ? 'text' : 'password'}
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="bg-muted/50 border-border text-foreground placeholder:text-muted-foreground pr-10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                      {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                    </button>
                  </div>
                </div>

                <Button type="submit" className="w-full bg-white text-black hover:bg-[#187CF4] hover:text-foreground font-semibold">
                  Sign In
                </Button>
              </form>

              <AuthSeparator label="OR CONTINUE WITH" />

              <Button
                type="button"
                size="lg"
                variant="outline"
                className="w-full border-border bg-transparent text-foreground hover:bg-[#187CF4] hover:border-[#187CF4] hover:text-foreground"
                onClick={() => track('core_auth_form_submitted', { flow: 'signin', method: 'github' })}
              >
                <Github className="size-4 mr-2" />
                GitHub Login
              </Button>

              <p className="text-muted-foreground text-sm font-body text-center">
                New to NitroCloud?{' '}
                <button
                  type="button"
                  onClick={() => { setMode('signup'); setPassword(''); }}
                  className="font-semibold text-foreground hover:underline"
                >
                  Create Account
                </button>
              </p>
            </>
          )}
        </div>
      </div>
    </main>
  );
}

function AuthSeparator({ label = 'OR' }: { label?: string }) {
  return (
    <div className="flex w-full items-center justify-center gap-2">
      <div className="bg-border h-px flex-1" />
      <span className="text-muted-foreground px-2 text-xs font-body uppercase tracking-wide">
        {label}
      </span>
      <div className="bg-border h-px flex-1" />
    </div>
  );
}
