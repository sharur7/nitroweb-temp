'use client';

import { useEffect, useRef, useState } from 'react';
import { Loader2, Gavel, CheckCircle2, AlertCircle, LogOut } from 'lucide-react';
import {
  judgeApi,
  loadScopedToken,
  saveScopedToken,
  clearScopedToken,
  type JudgeInfo,
  HackathonApiError,
} from '@/lib/hackathon-onboarding-api';
import JudgePortalClient from './JudgePortalClient';

export default function JudgeVerifyClient({
  judgeId,
  initialToken,
}: {
  judgeId: string;
  initialToken: string | null;
}) {
  const tokenKey = `judge:${judgeId}`;
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [judge, setJudge] = useState<JudgeInfo | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [signedOut, setSignedOut] = useState(false);
  const ran = useRef(false);

  useEffect(() => {
    if (ran.current) return;
    ran.current = true;

    const existing = loadScopedToken(tokenKey);
    if (existing) {
      judgeApi
        .me(existing)
        .then((j) => {
          setJudge(j);
          setToken(existing);
        })
        .catch(() => {
          if (initialToken) verifyWithToken();
          else setError('Your session expired. Please use the link from your email again.');
        })
        .finally(() => setLoading(false));
      return;
    }
    if (initialToken) {
      verifyWithToken();
    } else {
      setError('Missing verification token. Please use the link from your email.');
      setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const verifyWithToken = async () => {
    if (!initialToken) return;
    try {
      const res = await judgeApi.verify(judgeId, initialToken);
      saveScopedToken(tokenKey, res.token);
      setJudge(res.judge);
      setToken(res.token);
      setError(null);
    } catch (err) {
      setError(err instanceof HackathonApiError ? err.message : 'Verification failed');
    } finally {
      setLoading(false);
    }
  };

  const signOut = () => {
    clearScopedToken(tokenKey);
    setJudge(null);
    setToken(null);
    setError(null);
    setSignedOut(true);
  };

  if (!loading && !error && judge && token) {
    return <JudgePortalClient judge={judge} token={token} onSignOut={signOut} />;
  }

  return (
    <main className="relative min-h-screen bg-background text-foreground">
      <div className="mx-auto w-full max-w-[640px] px-4 py-28">
        <div className="rounded-[2rem] border border-white/10 bg-[#0A0A0A]/70 p-8 sm:p-12 text-center backdrop-blur-md">
          {loading ? (
            <div className="flex flex-col items-center gap-4 py-8">
              <Loader2 className="h-8 w-8 animate-spin text-[#187CF4]" />
              <p className="text-sm text-white/60">Verifying your invitation…</p>
            </div>
          ) : signedOut ? (
            <div className="flex flex-col items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03]">
                <LogOut className="h-7 w-7 text-white/50" />
              </div>
              <h1 className="font-poppins text-2xl font-bold">Signed out</h1>
              <p className="max-w-md text-sm text-white/60">
                Your session has been cleared. Open the link from your invitation
                email again to sign back in.
              </p>
            </div>
          ) : error ? (
            <div className="flex flex-col items-center gap-4">
              <AlertCircle className="h-12 w-12 text-red-400" />
              <h1 className="font-poppins text-2xl font-bold">Verification failed</h1>
              <p className="text-sm text-white/60">{error}</p>
            </div>
          ) : judge ? (
            <div className="flex flex-col items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-[#187CF4]/10">
                <Gavel className="h-7 w-7 text-[#9BD0FF]" />
              </div>
              <div className="inline-flex items-center gap-2 rounded-full border border-green-500/30 bg-green-500/10 px-4 py-1.5 text-sm text-green-400">
                <CheckCircle2 className="h-4 w-4" /> Verified
              </div>
              <h1 className="font-poppins text-2xl font-bold tracking-tight sm:text-3xl">
                Welcome, Judge{judge.name ? ` ${judge.name}` : ''}!
              </h1>
              <p className="max-w-md text-sm text-white/60">
                You&apos;re confirmed as a judge for the{' '}
                <span className="text-white">{judge.university?.name}</span> hackathon.
              </p>
              {judge.track?.name && (
                <div className="mt-2 w-full rounded-xl border border-white/10 bg-white/[0.03] p-4 text-left">
                  <p className="text-xs font-bold uppercase tracking-wider text-white/40">
                    Your track
                  </p>
                  <p className="mt-1 font-semibold text-white">{judge.track.name}</p>
                  {judge.track.description && (
                    <p className="mt-1 text-sm text-white/55">{judge.track.description}</p>
                  )}
                </div>
              )}
              <p className="mt-4 text-xs text-white/40">
                Judging details and schedules will be shared over email and Discord.
              </p>
            </div>
          ) : null}
        </div>
      </div>
    </main>
  );
}
