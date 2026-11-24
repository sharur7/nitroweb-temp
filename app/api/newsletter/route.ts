import { NextResponse } from 'next/server';

/**
 * Newsletter sign-up endpoint used by the blog post page.
 *
 * Forwards the email to NEWSLETTER_WEBHOOK_URL (e.g. a Zapier / Make / Loops /
 * Beehiiv / HubSpot webhook) when it is set. Without it, the sign-up is only
 * logged on the server so nothing breaks in local development.
 */
export async function POST(req: Request) {
  let body: { email?: string; source?: string } = {};
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  const email = (body.email || '').trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
    return NextResponse.json({ error: 'Invalid email' }, { status: 400 });
  }

  const webhook = process.env.NEWSLETTER_WEBHOOK_URL;
  if (!webhook) {
    console.info('[newsletter] signup (no NEWSLETTER_WEBHOOK_URL set):', email, body.source);
    return NextResponse.json({ ok: true });
  }

  try {
    const res = await fetch(webhook, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email,
        source: body.source || 'blog',
        subscribedAt: new Date().toISOString(),
      }),
    });
    if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('[newsletter] webhook failed', err);
    return NextResponse.json({ error: 'Could not subscribe' }, { status: 502 });
  }
}
