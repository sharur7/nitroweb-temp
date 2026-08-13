import { NextRequest } from 'next/server';

/**
 * Always-renderable image/video proxy for a lead artifact, so outbound email
 * <img> tags keep working regardless of S3 presign expiry. The URL is exactly
 * nitrostack.ai/mcpspec/:publicId (?asset=spec|architecture|video).
 */
export const revalidate = 3600;

function getApiBase(): string {
  return (
    process.env.BACKEND_API_URL ??
    process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, '') ??
    'http://localhost:3001/api/v1'
  );
}

const ALLOWED_ASSETS = ['spec', 'architecture', 'video'] as const;

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
): Promise<Response> {
  const { id } = await params;
  const requested = req.nextUrl.searchParams.get('asset') ?? 'spec';
  const asset = (ALLOWED_ASSETS as readonly string[]).includes(requested)
    ? requested
    : 'spec';

  try {
    const upstream = await fetch(
      `${getApiBase()}/public/leads/${id}/asset/${asset}`,
      { next: { revalidate: 3600 } },
    );
    if (!upstream.ok) {
      return new Response(null, { status: 404 });
    }
    const buffer = await upstream.arrayBuffer();
    return new Response(buffer, {
      headers: {
        'Content-Type':
          upstream.headers.get('content-type') ??
          (asset === 'video' ? 'video/mp4' : 'image/png'),
        'Cache-Control':
          'public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800',
      },
    });
  } catch {
    return new Response(null, { status: 404 });
  }
}
