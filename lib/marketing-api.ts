/**
 * Public marketing lead APIs used by /free-pocs and the landing-page Get Demo modal.
 */

const DEFAULT_API_BASE = 'http://localhost:3001/api/v1';

function getApiBase(): string {
  return process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, '') ?? DEFAULT_API_BASE;
}

export const FREE_POC_SUBMITTED_KEY = 'free_poc_just_submitted';

interface ApiEnvelope<T> {
  success: boolean;
  message: string;
  data: T;
}

export class MarketingApiError extends Error {
  readonly status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = 'MarketingApiError';
    this.status = status;
  }
}

async function postJson<T>(path: string, payload: unknown): Promise<T> {
  const res = await fetch(`${getApiBase()}${path}`, {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });
  let body: ApiEnvelope<T> | null = null;
  try {
    body = (await res.json()) as ApiEnvelope<T>;
  } catch {
    body = null;
  }
  if (!res.ok || !body?.success) {
    throw new MarketingApiError(
      body?.message ?? `Request failed (${res.status})`,
      res.status,
    );
  }
  return body.data;
}

export type HasMcpServer = 'yes' | 'no' | 'not_sure';

export interface CreateFreePocApplicationInput {
  name: string;
  companyName: string;
  companyWebsite: string;
  hasMcpServer: HasMcpServer;
  email: string;
}

export interface FreePocApplicationResult {
  id: string;
}

export function submitFreePocApplication(
  input: CreateFreePocApplicationInput,
): Promise<FreePocApplicationResult> {
  return postJson<FreePocApplicationResult>('/free-pocs', input);
}

export interface CreateDemoRequestInput {
  name: string;
  email: string;
  company: string;
  sourcePage?: string;
  sourceSection?: string;
}

export interface DemoRequestResult {
  id: string;
}

export function submitDemoRequest(
  input: CreateDemoRequestInput,
): Promise<DemoRequestResult> {
  return postJson<DemoRequestResult>('/demo-requests', input);
}
