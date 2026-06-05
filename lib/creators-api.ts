/**
 * NitroStack Creator Program API client.
 * @see CREATOR_API.md
 */

const DEFAULT_API_BASE = 'http://localhost:3001/api/v1';

export function getCreatorsApiBase(): string {
  const base = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, '') ?? DEFAULT_API_BASE;
  return `${base}/creators`;
}

export interface ApiEnvelope<T> {
  success: boolean;
  message: string;
  data: T;
  timestamp: string;
}

export interface PaginatedMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface PaginatedResult<T> {
  data: T[];
  meta: PaginatedMeta;
}

export interface CreatorIdea {
  id: string;
  idea: string;
  domain: string;
  type: 'app' | 'server';
  usedCount: number;
}

export interface CustomIdea {
  idea: string;
  domain: string;
  type: 'app' | 'server';
}

export interface CreatorRegistrationResult {
  id: string;
  name: string;
  email: string;
  referralId: string;
  pictureUrl?: string | null;
  creditsGranted: boolean;
  pendingTokenCredits: number;
}

export interface CreatorProfile {
  id: string;
  name: string;
  email: string;
  pictureUrl?: string | null;
  referralId: string;
  referredBy?: string | null;
  referralCount: number;
  userId?: string | null;
  organizationId?: string | null;
  ideaId?: string | null;
  customIdea?: CustomIdea | null;
  creditsGranted: boolean;
  pendingTokenCredits: number;
  pendingReferralTokenCredits: number;
  creditsGrantedAt?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreatorBuild {
  id: string;
  creatorId: string;
  ideaId?: string | null;
  ideaText?: string | null;
  deploymentStatus?: 'draft' | 'deploying' | 'deployed' | 'failed';
  repositoryLink?: string | null;
  socialLink?: string | null;
  upvoteCount?: number;
  creator?: Pick<CreatorProfile, 'id' | 'name' | 'pictureUrl' | 'referralId'> | null;
  idea?: Pick<CreatorIdea, 'id' | 'idea' | 'domain' | 'type'> | null;
}

export interface CreatorListItem {
  id: string;
  name: string;
  email: string;
  pictureUrl?: string | null;
  referralId: string;
  referralCount: number;
  customIdea?: CustomIdea | null;
  ideaId?: string | null;
  idea?: Pick<CreatorIdea, 'idea' | 'domain' | 'type'> | null;
}

export interface RegisterCreatorInput {
  name: string;
  email: string;
  referralId?: string;
  ideaId?: string;
  customIdea?: CustomIdea;
  picture?: Blob | File;
  pictureUrl?: string;
}

export class CreatorsApiError extends Error {
  readonly status: number;
  readonly body: unknown;

  constructor(message: string, status: number, body?: unknown) {
    super(message);
    this.name = 'CreatorsApiError';
    this.status = status;
    this.body = body;
  }
}

async function parseJsonSafe(res: Response): Promise<unknown> {
  try {
    return await res.json();
  } catch {
    return null;
  }
}

async function creatorsFetch<T>(
  path: string,
  init?: RequestInit & { next?: { revalidate?: number } },
): Promise<T> {
  const url = `${getCreatorsApiBase()}${path}`;
  const res = await fetch(url, {
    ...init,
    headers: {
      Accept: 'application/json',
      ...(init?.headers ?? {}),
    },
  });

  const body = await parseJsonSafe(res);
  const envelope = body as ApiEnvelope<T> | null;

  if (!res.ok) {
    const message =
      (envelope && typeof envelope.message === 'string' && envelope.message) ||
      `Creator API request failed (${res.status})`;
    throw new CreatorsApiError(message, res.status, body);
  }

  if (!envelope || envelope.success !== true) {
    throw new CreatorsApiError(
      envelope?.message ?? 'Unexpected creator API response',
      res.status,
      body,
    );
  }

  return envelope.data;
}

function authHeaders(accessToken: string): HeadersInit {
  return { Authorization: `Bearer ${accessToken}` };
}

function buildQuery(params: Record<string, string | number | boolean | undefined>): string {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined) continue;
    search.set(key, String(value));
  }
  const qs = search.toString();
  return qs ? `?${qs}` : '';
}

function defaultMeta(total: number, limit: number): PaginatedMeta {
  return {
    page: 1,
    limit,
    total,
    totalPages: total > 0 ? 1 : 0,
    hasNextPage: false,
    hasPreviousPage: false,
  };
}

/** Ideas endpoint returns a bare array; creators/builds return { data, meta }. */
function normalizeListResponse<T>(raw: T[] | PaginatedResult<T>): PaginatedResult<T> {
  if (Array.isArray(raw)) {
    return { data: raw, meta: defaultMeta(raw.length, raw.length) };
  }
  return {
    data: Array.isArray(raw.data) ? raw.data : [],
    meta: raw.meta ?? defaultMeta(0, 0),
  };
}

export async function createCreatorIdea(input: {
  idea: string;
  domain: string;
  type: 'app' | 'server';
}): Promise<CreatorIdea> {
  return creatorsFetch<CreatorIdea>('/ideas', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  });
}

export async function listCreatorIdeas(
  params: { domain?: string; type?: 'app' | 'server'; page?: number; limit?: number } = {},
  init?: RequestInit,
): Promise<PaginatedResult<CreatorIdea>> {
  const raw = await creatorsFetch<CreatorIdea[] | PaginatedResult<CreatorIdea>>(
    `/ideas${buildQuery(params)}`,
    init,
  );
  return normalizeListResponse(raw);
}

export async function listCreators(
  params: {
    page?: number;
    limit?: number;
    search?: string;
    referralId?: string;
    referredBy?: string;
    ideaId?: string;
    domain?: string;
    creditsGranted?: boolean;
    hasUser?: boolean;
    sortBy?: 'createdAt' | 'referralCount' | 'name';
    sortOrder?: 'asc' | 'desc';
  } = {},
  init?: RequestInit,
): Promise<PaginatedResult<CreatorListItem>> {
  const raw = await creatorsFetch<PaginatedResult<CreatorListItem>>(
    `${buildQuery(params)}`,
    init,
  );
  return normalizeListResponse(raw);
}

export async function listCreatorBuilds(
  params: {
    page?: number;
    limit?: number;
    creatorId?: string;
    ideaId?: string;
    domain?: string;
    ideaType?: 'app' | 'server';
    deploymentStatus?: CreatorBuild['deploymentStatus'];
    search?: string;
    minUpvotes?: number;
    sortBy?: 'createdAt' | 'upvoteCount';
    sortOrder?: 'asc' | 'desc';
  } = {},
  init?: RequestInit,
): Promise<PaginatedResult<CreatorBuild>> {
  const raw = await creatorsFetch<PaginatedResult<CreatorBuild>>(
    `/builds${buildQuery(params)}`,
    init,
  );
  return normalizeListResponse(raw);
}

export async function registerCreator(input: RegisterCreatorInput): Promise<CreatorRegistrationResult> {
  const hasFile = Boolean(input.picture);

  if (hasFile) {
    const form = new FormData();
    form.set('name', input.name.trim());
    form.set('email', input.email.trim());
    if (input.referralId) form.set('referralId', input.referralId);
    if (input.ideaId) form.set('ideaId', input.ideaId);
    if (input.customIdea) {
      form.set('customIdea[idea]', input.customIdea.idea);
      form.set('customIdea[domain]', input.customIdea.domain);
      form.set('customIdea[type]', input.customIdea.type);
    }
    if (input.pictureUrl) form.set('pictureUrl', input.pictureUrl);
    if (input.picture) form.set('picture', input.picture, 'avatar.jpg');

    const res = await fetch(`${getCreatorsApiBase()}/register`, {
      method: 'POST',
      body: form,
    });
    const body = await parseJsonSafe(res);
    const envelope = body as ApiEnvelope<CreatorRegistrationResult> | null;

    if (!res.ok) {
      throw new CreatorsApiError(
        envelope?.message ?? `Registration failed (${res.status})`,
        res.status,
        body,
      );
    }
    if (!envelope?.success) {
      throw new CreatorsApiError(envelope?.message ?? 'Registration failed', res.status, body);
    }
    return envelope.data;
  }

  const payload: Record<string, unknown> = {
    name: input.name.trim(),
    email: input.email.trim(),
  };
  if (input.referralId) payload.referralId = input.referralId;
  if (input.ideaId) payload.ideaId = input.ideaId;
  if (input.customIdea) payload.customIdea = input.customIdea;
  if (input.pictureUrl) payload.pictureUrl = input.pictureUrl;

  return creatorsFetch<CreatorRegistrationResult>('/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
}

export interface CreatorAvatarUploadResult {
  id: string;
  pictureUrl: string;
  pictureS3Key: string;
}

export async function uploadCreatorAvatar(
  creatorId: string,
  picture: Blob | File,
): Promise<CreatorAvatarUploadResult> {
  const form = new FormData();
  const filename = picture instanceof File ? picture.name : 'avatar.png';
  form.set('picture', picture, filename);

  const url = `${getCreatorsApiBase()}/${creatorId}/avatar`;
  const res = await fetch(url, {
    method: 'POST',
    body: form,
    headers: { Accept: 'application/json' },
  });

  const body = await parseJsonSafe(res);
  const envelope = body as ApiEnvelope<CreatorAvatarUploadResult> | null;

  if (!res.ok) {
    throw new CreatorsApiError(
      envelope?.message ?? 'Avatar upload failed',
      res.status,
      body,
    );
  }
  if (!envelope?.success) {
    throw new CreatorsApiError(envelope?.message ?? 'Avatar upload failed', res.status, body);
  }
  return envelope.data;
}

export async function getCreatorProfile(accessToken: string): Promise<CreatorProfile> {
  return creatorsFetch<CreatorProfile>('/me', {
    headers: authHeaders(accessToken),
  });
}

export async function upvoteCreatorBuild(
  buildId: string,
  accessToken: string,
): Promise<{ upvoteCount: number }> {
  return creatorsFetch<{ upvoteCount: number }>(`/builds/${buildId}/upvote`, {
    method: 'POST',
    headers: authHeaders(accessToken),
  });
}

export function dataUrlToBlob(dataUrl: string): Blob | null {
  const match = dataUrl.match(/^data:([^;]+);base64,(.+)$/);
  if (!match) return null;
  const mime = match[1];
  const binary = atob(match[2]);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return new Blob([bytes], { type: mime });
}

export function formatTokenCredits(amount: number): string {
  if (amount >= 1_000_000) {
    const millions = amount / 1_000_000;
    return Number.isInteger(millions) ? `${millions}M` : `${millions.toFixed(1)}M`;
  }
  if (amount >= 1_000) return `${Math.round(amount / 1_000)}K`;
  return String(amount);
}
