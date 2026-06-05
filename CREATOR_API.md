# NitroStack Creator Program API

## Base URLs

| Environment | API base | Creators prefix |
|---|---|---|
| **Local dev** | `http://localhost:3001/api/v1` | `http://localhost:3001/api/v1/creators` |
| **DEV** | `https://api.dev.nitrostack.ai/api/v1` | `https://api.dev.nitrostack.ai/api/v1/creators` |

Local dev matches the backend default port and the frontend `NEXT_PUBLIC_API_URL` in `frontend/.env.local`.

All curl examples below use the **local dev** host (`http://localhost:3001/api/v1/creators`). Swap the host for other environments.

All responses use the standard envelope:

```json
{
  "success": true,
  "message": "...",
  "data": { },
  "timestamp": "2026-05-31T12:00:00.000Z"
}
```

Paginated list endpoints return `data` shaped as:

```json
{
  "data": [ ],
  "meta": {
    "page": 1,
    "limit": 20,
    "total": 42,
    "totalPages": 3,
    "hasNextPage": true,
    "hasPreviousPage": false
  }
}
```

## Credit model

| Scenario | Tokens |
|---|---|
| Creator registration (no referrer) | 4,000,000 |
| Creator registration (with referrer) | 5,000,000 |
| Referrer bonus (per referred creator signup) | +1,000,000 |

Credits are stored on the creator's **organization** document:

- `isFreeCreditStudio: true`
- `freeStudioCreditType: 'tokens'`
- `freeCreditAmount` — token balance

### Referrer without platform signup

If a creator refers others but has **not signed up** on the platform yet, referral bonuses are **not lost**. They accumulate on the referrer's creator record as `pendingReferralTokenCredits`. When the referrer eventually signs up (email verification) and links to an organization, all deferred referral tokens are applied in one batch.

Example: Creator A refers B and C. Both sign up (+1M each deferred). When A signs up they receive 4M base credits **plus** 2M deferred referral credits (6M total Studio tokens).

---

## Endpoints

### 1. Register creator

`POST /creators/register` — **Public**

Creates a creator profile, initial build, referral code, and queues or applies Studio credits.

**JSON body**

```bash
curl -X POST "http://localhost:3001/api/v1/creators/register" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Jane Creator",
    "email": "jane@example.com",
    "referralId": "A1B2C3D4",
    "ideaId": "665f1a2b3c4d5e6f7a8b9c0d"
  }'
```

**Custom idea (instead of `ideaId`)**

```json
{
  "name": "Jane Creator",
  "email": "jane@example.com",
  "customIdea": {
    "idea": "AI travel planner with MCP tools",
    "domain": "travel",
    "type": "app"
  }
}
```

**Multipart (avatar upload)**

```bash
curl -X POST "http://localhost:3001/api/v1/creators/register" \
  -F "name=Jane Creator" \
  -F "email=jane@example.com" \
  -F "ideaId=665f1a2b3c4d5e6f7a8b9c0d" \
  -F "picture=@/path/to/avatar.jpg"
```

| Field | Required | Notes |
|---|---|---|
| `name` | Yes | Display name |
| `email` | Yes | Unique per creator; matched to platform user on signup |
| `referralId` | No | Another creator's code (cannot be your own) |
| `ideaId` | One of | Curated idea from `GET /creators/ideas` |
| `customIdea` | One of | `{ idea, domain, type: "app" \| "server" }` |
| `picture` | No | Image file → S3 `creators/avatars/{creatorId}/` |
| `pictureUrl` | No | External URL if no file upload |

**Response `data`**

```json
{
  "id": "...",
  "name": "Jane Creator",
  "email": "jane@example.com",
  "referralId": "E5F6A7B8",
  "pictureUrl": "s3://bucket/creators/avatars/...",
  "creditsGranted": false,
  "pendingTokenCredits": 5000000
}
```

**Errors**

- `409` — email already registered as creator
- `400` — invalid referralId, missing idea, or self-referral

---

### 2. Upload creator avatar

`POST /creators/:creatorId/avatar` — **Public**

Upload or replace the profile image for an existing creator. Accepts the same S3 storage path as registration (`creators/avatars/{creatorId}/`).

```bash
curl -X POST "http://localhost:3001/api/v1/creators/665f1a2b3c4d5e6f7a8b9c0d/avatar" \
  -F "picture=@/path/to/avatar.jpg"
```

| Field | Required | Notes |
|---|---|---|
| `picture` | Yes | Image file (max 5MB; `image/*` MIME types) |

**Response `data`**

```json
{
  "id": "665f1a2b3c4d5e6f7a8b9c0d",
  "pictureUrl": "s3://bucket/creators/avatars/...",
  "pictureS3Key": "creators/avatars/665f.../1234567890.jpg"
}
```

**Errors**

- `400` — missing file, invalid creatorId, or non-image file
- `404` — creator not found

---

### 3. Get my creator profile

`GET /creators/me` — **Authenticated** (JWT)

Returns the full creator document for the logged-in platform user (matched via `creators.userId`).

```bash
curl "http://localhost:3001/api/v1/creators/me" \
  -H "Authorization: Bearer <access_token>"
```

**Response `data`**

```json
{
  "id": "...",
  "name": "Jane Creator",
  "email": "jane@example.com",
  "pictureUrl": "s3://bucket/creators/avatars/...",
  "referralId": "E5F6A7B8",
  "referredBy": null,
  "referralCount": 2,
  "userId": "...",
  "organizationId": "...",
  "ideaId": "...",
  "customIdea": null,
  "creditsGranted": true,
  "pendingTokenCredits": 5000000,
  "pendingReferralTokenCredits": 0,
  "creditsGrantedAt": "2026-05-31T12:00:00.000Z",
  "createdAt": "2026-05-30T10:00:00.000Z",
  "updatedAt": "2026-05-31T12:00:00.000Z"
}
```

**Errors**

- `404` — user has not registered as a creator, or creator is not yet linked (signup pending)

---

### 4. List creators

`GET /creators` — **Public**

```bash
curl "http://localhost:3001/api/v1/creators?page=1&limit=20&search=jane&creditsGranted=false&hasUser=false&sortBy=referralCount&sortOrder=desc"
```

| Query | Type | Description |
|---|---|---|
| `page` | number | Default `1` |
| `limit` | number | Default `20`, max `100` |
| `search` | string | Match name or email |
| `referralId` | string | Exact referral code |
| `referredBy` | ObjectId | Filter by referrer creator id |
| `ideaId` | ObjectId | Filter by curated idea |
| `domain` | string | Match custom idea domain or linked idea domain |
| `creditsGranted` | boolean | Filter by credit grant status |
| `hasUser` | boolean | `true` = linked to platform user |
| `sortBy` | string | `createdAt` (default), `referralCount`, `name` |
| `sortOrder` | string | `asc` or `desc` (default) |

---

### 5. Add curated idea

`POST /creators/ideas` — **Public**

```bash
curl -X POST "http://localhost:3001/api/v1/creators/ideas" \
  -H "Content-Type: application/json" \
  -d '{
    "idea": "Customer support copilot for SaaS",
    "domain": "saas",
    "type": "server"
  }'
```

Returns `{ id, idea, domain, type, usedCount }`.

---

### 6. List curated ideas

`GET /creators/ideas` — **Public**

```bash
curl "http://localhost:3001/api/v1/creators/ideas?domain=travel&type=app&limit=20"
```

Used during registration to populate the idea picker.

---

### 7. List creator builds

`GET /creators/builds` — **Public**

```bash
curl "http://localhost:3001/api/v1/creators/builds?page=1&limit=20&creatorId=665f...&deploymentStatus=deployed&minUpvotes=5&sortBy=upvoteCount&sortOrder=desc"
```

| Query | Type | Description |
|---|---|---|
| `page`, `limit` | number | Pagination |
| `creatorId` | ObjectId | Filter by creator |
| `ideaId` | ObjectId | Filter by idea |
| `domain` | string | Idea domain |
| `ideaType` | string | `app` or `server` |
| `deploymentStatus` | string | `draft`, `deploying`, `deployed`, `failed` |
| `search` | string | Search `ideaText` |
| `minUpvotes` | number | Minimum upvote count |
| `sortBy` | string | `createdAt` (default), `upvoteCount` |
| `sortOrder` | string | `asc` or `desc` |

---

### 8. Add creator build

`POST /creators/builds` — **Public**

```bash
curl -X POST "http://localhost:3001/api/v1/creators/builds" \
  -H "Content-Type: application/json" \
  -d '{
    "creatorId": "665f1a2b3c4d5e6f7a8b9c0d",
    "ideaId": "665f1a2b3c4d5e6f7a8b9c0e",
    "deploymentStatus": "draft",
    "repositoryLink": "https://github.com/org/repo",
    "socialLink": "https://x.com/jane"
  }'
```

A build record is also created automatically on creator registration.

---

### 9. Upvote build

`POST /creators/builds/:buildId/upvote` — **Authenticated** (JWT)

```bash
curl -X POST "http://localhost:3001/api/v1/creators/builds/665f.../upvote" \
  -H "Authorization: Bearer <access_token>"
```

One upvote per user per build. Returns `{ upvoteCount }`.

---

## Collections

| Collection | Purpose |
|---|---|
| `creators` | Profiles, referrals, credit state, user/org links |
| `creator_ideas` | Curated registration ideas + `usedCount` |
| `creator_builds` | Active builds, deployment metadata, upvotes |
| `creator_build_upvotes` | Per-user votes (`voteType` supports future downvotes) |

## Signup integration

When a user completes email verification (`POST http://localhost:3001/api/v1/auth/verify-signup` in dev), the backend:

1. Finds a pending creator by email
2. Links `creators.userId` ↔ `users.creatorId`
3. Applies `pendingTokenCredits` to the user's organization
4. Pays referrer bonus (+1M) or defers to `pendingReferralTokenCredits`
5. Flushes any accumulated `pendingReferralTokenCredits` for that creator

## Emails

| Event | Template |
|---|---|
| Creator registration | `creator-registered.hbs` — Studio download CTA |
| Referral bonus granted | `creator-referral-bonus.hbs` |
