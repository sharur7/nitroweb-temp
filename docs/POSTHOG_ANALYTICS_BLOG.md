# NitroWeb Blog Page — PostHog Analytics Strategy

**Product:** NitroStack Blog (`nitrostack.ai/blog`)
**Version:** 1.0
**Date:** 1 March 2026
**Parent Document:** `docs/POSTHOG_ANALYTICS_NITROWEB.md` (v2.1)

---

## North Star Metric

**Blog-to-Docs Rate** — percentage of blog visitors who click through to at least one blog post (which currently routes to docs.nitrostack.ai).

This is the blog's contribution to the site-wide North Star (Site-to-Signup Rate). The blog exists to educate developers and push them into the docs/product funnel. If nobody clicks a post, the page is dead weight.

---

## Priority Levels

| Level | Symbol | Meaning | Billing Guidance |
|-------|--------|---------|------------------|
| **Must Have** | `P0` | Without this, a critical question about the blog is unanswerable. Implement first, no exceptions. | Always included, regardless of budget. |
| **Good to Have** | `P1` | Adds meaningful depth. Valuable, but the core blog questions can still be answered without it. | Include when budget allows. Defer if tight. |
| **OK to Have** | `P2` | Extra context for niche analysis. Skip with no loss. | Implement last, or skip entirely under tight billing. |

---

## Core Principles

Same as parent document. Additionally:

- **Blog-specific constraint:** The blog currently has **6 static hardcoded posts**, all linking to `docs.nitrostack.ai`. There is no CMS, no pagination, no dynamic content. The analytics model is designed for this reality — lean now, with explicit notes on what to add when the blog scales past 20 posts.

---

## Current Blog Page Anatomy

Source: `app/blog/page.tsx`, `components/ui/blog8.tsx`

| UI Element | Behavior | File |
|------------|----------|------|
| **Page load** | Renders 6 hardcoded posts. No API call. No dynamic data. | `app/blog/page.tsx` |
| **Search bar** | Client-side text filter over title, summary, author, tags. No debounce, no API. | `app/blog/page.tsx` (lines 146–163) |
| **Tag filter buttons** | 8 unique tags extracted from posts: Tutorial, SDK, Cloud, Infrastructure, Vision, AI, Product, Studio, Security, Chat. Click toggles a tag filter. "All Posts" clears. | `app/blog/page.tsx` (lines 165–188) |
| **Post cards** | Each post rendered via `Blog8` component. Two clickable areas per post: post title (`<a>`) and post image (`<a>`), both link to `post.url` (all currently `https://docs.nitrostack.ai`). A "Read more" link also points to `post.url`. | `components/ui/blog8.tsx` (lines 54–58, 71–78, 82–90) |
| **"Clear filters"** | Appears when search + filter yields 0 results. Resets both. | `app/blog/page.tsx` (lines 201–206) |
| **Navbar** | Standard site navbar. Events defined in parent document. | `components/Navbar.tsx` |
| **Footer** | Standard site footer. Events defined in parent document. | `components/Footer.tsx` |
| **ContactModal** | Standard modal. No trigger currently wired on this page. Events defined in parent document. | `components/ContactModal.tsx` |

**Posts data:**

| id | title | label | tags | author | destination |
|----|-------|-------|------|--------|-------------|
| post-1 | Getting Started with NitroStack SDK | Tutorial | Tutorial, SDK | Sarah Chen | docs.nitrostack.ai |
| post-2 | Scaling MCP Infrastructure with NitroCloud Edge Runtime | Cloud | Cloud, Infrastructure | Alex Rivera | docs.nitrostack.ai |
| post-3 | The Future of AI-Native Development with MCP | Vision | Vision, AI | David Chen | docs.nitrostack.ai |
| post-4 | NitroStudio: A New Era for Visual MCP Debugging | Product | Product, Studio | Maya Patel | docs.nitrostack.ai |
| post-5 | Enterprise Authentication for MCP: OAuth 2.1 and Beyond | Security | Security, SDK | Emma Thompson | docs.nitrostack.ai |
| post-6 | Building White-Label Chat Interfaces with NitroChat | Product | Product, Chat | Sarah Chen | docs.nitrostack.ai |

---

## 1. Event Catalog

**Total: 5 events.** 1 shared with parent document, 4 blog-specific.

---

### 1.1 Entry Event (1 event — shared)

---

#### `activation_page_viewed` — `P0 Must Have`

| Field | Value |
|-------|-------|
| Priority | **P0 Must Have** — Denominator for every blog metric. Without it, you don't know how many people visit the blog. |
| Fires when | User navigates to `/blog`. Fires once per navigation. |
| Properties | `path` = `/blog`, `path_group` = `blog`, `referrer`, `is_external_referrer`, `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term` (only when present) |
| Location | Centralized in app layout / root client wrapper (defined in parent document). No blog-specific implementation needed. |
| Question | How many visitors reach the blog? Where do they come from? |
| Feeds KPIs | Blog-to-Docs Rate (denominator), Blog traffic volume, Blog bounce rate, Entry path mix |

---

### 1.2 Blog-Specific Events (4 events)

---

#### `blog_post_clicked` — `P0 Must Have`

| Field | Value |
|-------|-------|
| Priority | **P0 Must Have** — This is the primary conversion action on the blog. If nobody clicks a post, the blog has failed. This is the numerator for Blog-to-Docs Rate. |
| Fires when | User clicks any link to a blog post — the post title, the post image, or the "Read more" link. All three link to `post.url`. Fire once per click (not once per post — a user might click the same post twice). |
| Properties | `post_id` (e.g. "post-1"), `post_title`, `post_label` (Tutorial · Cloud · Vision · Product · Security), `post_tags` (array, e.g. ["Tutorial", "SDK"]), `post_author`, `destination_url`, `click_target` (title · image · read_more) |
| Locations | `components/ui/blog8.tsx` — Three `<a>` elements per post card: (1) title link (line 54–58), (2) "Read more" link (line 71–78), (3) image link (line 82–90). All use `href={post.url}` with `target="_blank"`. |
| Question | Which posts get clicks? Which topics resonate? Do users click the title, the image, or "Read more"? |
| Feeds KPIs | **Blog-to-Docs Rate (numerator)**, Post engagement rate, Top posts by clicks, Click target distribution |

> **Outbound handling.** All post links open in a new tab (`target="_blank"`), so the page doesn't unload. No `send_instantly` needed — but the click handler should fire `track()` before the browser opens the new tab.

---

#### `blog_search_used` — `P1 Good to Have`

| Field | Value |
|-------|-------|
| Priority | **P1 Good to Have** — Shows whether visitors actively look for specific content. Not critical at 6 posts, but becomes P0 when the blog scales past 20 posts and search becomes a real discovery tool. |
| Fires when | User types in the search bar and pauses for 1 second (debounced). Do NOT fire on every keystroke — that would create noise. Fire once per settled query. |
| Properties | `query_length` (integer — number of characters, not the query text itself to avoid PII), `results_count` (number of posts matching after filter), `has_active_tag_filter` (boolean — whether a tag filter was also active) |
| Location | `app/blog/page.tsx` — on the `searchQuery` state, debounced by 1000ms. Fire when the debounced value changes and is non-empty. |
| Question | Are visitors looking for something specific? Do searches return results? |
| Feeds KPIs | Search usage rate, Zero-results rate |

> **Why not track the actual query text?** At 6 posts, queries are likely single words matching titles. The query itself is low value. `query_length` + `results_count` tells you whether search works. If you add a CMS later and need search optimization, upgrade to capturing anonymized query text.

---

#### `blog_tag_filter_clicked` — `P1 Good to Have`

| Field | Value |
|-------|-------|
| Priority | **P1 Good to Have** — Shows which content categories visitors actively seek. Informs editorial strategy. Not critical for core funnel but directly useful for content planning when the blog grows. |
| Fires when | User clicks a tag filter button (including "All Posts" to clear). Fires on each click. |
| Properties | `tag` (string — the tag name, e.g. "Tutorial", "SDK", "Cloud"; or "all" when clearing), `results_count` (number of posts visible after this filter is applied), `previous_tag` (string or null — what was selected before, to track filter switching) |
| Location | `app/blog/page.tsx` — on the `onClick` handlers for each tag button (lines 167–187). |
| Question | Which content categories do visitors actively seek? Do they filter and find content, or filter and leave? |
| Feeds KPIs | Tag filter usage rate, Most-sought categories, Filter → click-through rate |

---

#### `blog_empty_state_reached` — `P2 OK to Have`

| Field | Value |
|-------|-------|
| Priority | **P2 OK to Have** — Only fires when search + filter yields zero results. At 6 posts, this is rare. But it's the blog equivalent of a 404 — it tells you the visitor hit a dead end. |
| Fires when | The filtered results array is empty (the "No articles found" state renders). Fire once per empty-state view, not repeatedly. |
| Properties | `search_query_length` (integer), `active_tag` (string or null), `total_posts_available` (integer — always 6 currently, but future-proofs for dynamic content) |
| Location | `app/blog/page.tsx` — when `filteredPosts.length === 0 && !loading` (lines 198–208). Fire in a `useEffect` watching `filteredPosts.length`. |
| Question | Are visitors hitting dead ends on the blog? What combination of search + filter causes it? |
| Feeds KPIs | Empty state rate |

---

### Event Priority Summary

| Priority | Count | Events |
|----------|-------|--------|
| **P0 Must Have** | 2 | `activation_page_viewed`, `blog_post_clicked` |
| **P1 Good to Have** | 2 | `blog_search_used`, `blog_tag_filter_clicked` |
| **P2 OK to Have** | 1 | `blog_empty_state_reached` |

> Under tight billing: implement the 2 P0 events. That gives you blog traffic and click-through rate — the two things that matter. Add P1 when budget allows. P2 can wait indefinitely.

---

## 2. Session Model

**No blog-specific session type.** Use the site-wide web session (30-minute inactivity) from the parent document.

### Funnels (built as saved funnels in PostHog)

#### Funnel 1 — Blog-to-Docs — `P0 Must Have`

```
activation_page_viewed WHERE path = '/blog'
    → blog_post_clicked
```

Break down by: `post_label`, `post_tags`, `is_external_referrer`, `utm_source`.

This is the blog's equivalent of the site-wide Site-to-Signup funnel. It answers: "Of people who visit the blog, how many click through to content?"

#### Funnel 2 — Filter-to-Click — `P1 Good to Have`

```
blog_tag_filter_clicked
    → blog_post_clicked
```

Break down by: `tag`.

Answers: "When a visitor filters by tag, does that lead to a post click? Which tags drive clicks?"

#### Funnel 3 — Search-to-Click — `P2 OK to Have`

```
blog_search_used
    → blog_post_clicked
```

Answers: "When a visitor searches, do they find and click something? Or does search lead to dead ends?"

---

## 3. KPI Framework

Every KPI below is computable from the 5 events defined in §1.

### Blog Health KPIs

| KPI | Priority | What it means in plain language | Formula | Events Used |
|-----|----------|--------------------------------|---------|-------------|
| **Blog-to-Docs Rate** (Blog North Star) | `P0` | What percentage of blog visitors click through to at least one post? | Unique users with `blog_post_clicked` / unique users with `activation_page_viewed WHERE path = '/blog'` | `blog_post_clicked`, `activation_page_viewed` |
| Blog bounce rate | `P0` | What percentage of blog visitors leave without any interaction? | Sessions with `activation_page_viewed WHERE path_group = 'blog'` as the only event / total blog sessions | `activation_page_viewed` |
| Post engagement rate | `P0` | Which individual posts get the most clicks? | `blog_post_clicked` count per `post_id` / total `blog_post_clicked` | `blog_post_clicked` |

### Content Discovery KPIs

| KPI | Priority | What it means in plain language | Formula | Events Used |
|-----|----------|--------------------------------|---------|-------------|
| Top posts by clicks | `P0` | Which blog posts are clicked the most? Rank to prioritize similar content. | Count of `blog_post_clicked` grouped by `post_id`, ordered descending | `blog_post_clicked` |
| Top categories by clicks | `P0` | Which content categories (labels/tags) drive the most engagement? | Count of `blog_post_clicked` grouped by `post_label` or `post_tags` | `blog_post_clicked` |
| Click target distribution | `P1` | Do visitors click the title, the image, or "Read more"? Informs card layout decisions. | Distribution of `click_target` values in `blog_post_clicked` | `blog_post_clicked` |
| Tag filter usage rate | `P1` | What percentage of blog visitors use tag filters? | Unique users with `blog_tag_filter_clicked` / unique users with `activation_page_viewed WHERE path = '/blog'` | `blog_tag_filter_clicked`, `activation_page_viewed` |
| Most-sought categories | `P1` | Which tag filters do visitors click most? Tells you what content they're actively looking for. | Count of `blog_tag_filter_clicked` grouped by `tag` | `blog_tag_filter_clicked` |
| Filter → click-through rate | `P1` | After filtering by a tag, do visitors actually click a post? | Users with `blog_post_clicked` after `blog_tag_filter_clicked` in same session / users with `blog_tag_filter_clicked` | `blog_tag_filter_clicked`, `blog_post_clicked` |
| Search usage rate | `P1` | What percentage of blog visitors use the search bar? | Unique users with `blog_search_used` / unique users with `activation_page_viewed WHERE path = '/blog'` | `blog_search_used`, `activation_page_viewed` |
| Zero-results rate | `P1` | What percentage of searches return no results? | `blog_search_used WHERE results_count = 0` / total `blog_search_used` | `blog_search_used` |
| Empty state rate | `P2` | How often do visitors see the "No articles found" screen? | `blog_empty_state_reached` / unique blog sessions | `blog_empty_state_reached`, `activation_page_viewed` |

### Business KPIs (blog's contribution to site-wide metrics)

| KPI | Priority | What it means in plain language | Formula | Events Used |
|-----|----------|--------------------------------|---------|-------------|
| Blog as entry path | `P1` | What percentage of all site visitors enter through the blog? | `activation_page_viewed WHERE path_group = 'blog' AND is_external_referrer = true` / all external entry sessions | `activation_page_viewed` |
| Blog organic share | `P1` | What fraction of blog traffic is organic (no UTM, external referrer)? Tells you if blog content ranks in search. | `activation_page_viewed WHERE path_group = 'blog' AND is_external_referrer = true AND utm_source IS NULL` / all blog sessions | `activation_page_viewed` |

---

## 4. Insights Layer

### Funnels

| Funnel | Priority | Reference |
|--------|----------|-----------|
| Blog-to-Docs | `P0` | §2 Funnel 1. Primary blog dashboard chart. Break down by post_label, utm_source. |
| Filter-to-Click | `P1` | §2 Funnel 2. Which tags drive post clicks after filtering? |
| Search-to-Click | `P2` | §2 Funnel 3. Does search lead to engagement or dead ends? |

### Behavioral Segments

| Segment | Priority | Definition | Use |
|---------|----------|------------|-----|
| Active readers | `P0` | Users with ≥1 `blog_post_clicked` in a blog session. | Core engaged audience. Compare entry sources. |
| Bouncers | `P0` | Users with `activation_page_viewed WHERE path_group = 'blog'` and no further events. | Why do they leave? Compare referrer, device. |
| Filter explorers | `P1` | Users with ≥2 `blog_tag_filter_clicked` in a session. | Are visitors hunting for content they can't find? |
| Searchers | `P2` | Users who trigger `blog_search_used`. | Is search a meaningful discovery path at current scale? |

### Health Monitors

| Monitor | Priority | Events | Alert Condition |
|---------|----------|--------|-----------------|
| Blog-to-Docs Rate drop | `P0` | `blog_post_clicked`, `activation_page_viewed` | Rate drops below 10% for 7 consecutive days |
| Zero-results spike | `P1` | `blog_search_used` | Zero-results rate exceeds 50% for 3 consecutive days |

---

## 5. Observability-Linked Metrics

| Metric | Priority | PostHog Source | External Correlation |
|--------|----------|----------------|----------------------|
| Blog bounce rate by referrer | `P0` | `activation_page_viewed` with no follow-up events, segmented by `referrer` | Correlate with SEO rankings. High bounce from organic = content/keyword mismatch. |
| Blog organic traffic trend | `P1` | `activation_page_viewed WHERE path_group = 'blog' AND is_external_referrer = true AND utm_source IS NULL` | Compare to Google Search Console impressions/clicks for blog URLs. |

> **No page performance events.** The blog is a static page with no API calls. Performance monitoring belongs in Vercel Analytics or RUM, not PostHog.

---

## 6. SEO & Page Health (Behavioral Signals Only)

| Signal | Priority | How to Compute | What It Tells You |
|--------|----------|----------------|-------------------|
| Blog bounce rate | `P0` | Sessions on `/blog` with exactly one event / total blog sessions | High bounce = content doesn't match what search or referrers promise. |
| Blog as organic entry | `P1` | `activation_page_viewed WHERE path_group = 'blog' AND is_external_referrer = true AND utm_source IS NULL` | Is blog content ranking? Is organic traffic growing? |
| Post click-through by referrer | `P1` | `blog_post_clicked` rate segmented by `referrer` from the session's `activation_page_viewed` | Which traffic sources bring visitors who actually engage? |

> **No rank tracking in PostHog.** Use Search Console for keyword positions. PostHog tells you what visitors do after they arrive.

---

## 7. Implementation Guide

### Events to Implement

All blog-specific events are implemented in two files: `app/blog/page.tsx` and `components/ui/blog8.tsx`.

| Component / Element | File | Events to Emit |
|---------------------|------|----------------|
| **Page load** | Handled by root layout (parent doc) | `activation_page_viewed` (path: /blog, path_group: blog). No blog-specific code needed. |
| **Post title link** | `components/ui/blog8.tsx` (line 54–58) | On `<a>` click → `blog_post_clicked` (click_target: title, post_id, post_title, post_label, post_tags, post_author, destination_url) |
| **Post "Read more" link** | `components/ui/blog8.tsx` (line 71–78) | On `<a>` click → `blog_post_clicked` (click_target: read_more, same post properties) |
| **Post image link** | `components/ui/blog8.tsx` (line 82–90) | On `<a>` click → `blog_post_clicked` (click_target: image, same post properties) |
| **Search bar** | `app/blog/page.tsx` (lines 146–163) | On debounced `searchQuery` change (1s debounce, non-empty) → `blog_search_used` (query_length, results_count, has_active_tag_filter) |
| **Tag filter buttons** | `app/blog/page.tsx` (lines 165–188) | On button click → `blog_tag_filter_clicked` (tag, results_count, previous_tag) |
| **Empty state** | `app/blog/page.tsx` (lines 198–208) | When `filteredPosts.length === 0` (in a `useEffect`) → `blog_empty_state_reached` (search_query_length, active_tag, total_posts_available). Fire once per empty-state appearance. |
| **"Clear filters" button** | `app/blog/page.tsx` (line 201–206) | No separate event. The resulting state change will trigger `blog_tag_filter_clicked` (tag: "all") and the search debounce will fire `blog_search_used` with results if applicable. |

### Implementation Notes

1. **`blog_post_clicked` in Blog8 component.** The `Blog8` component currently receives `posts` as props. To attach click handlers, either:
   - Pass an `onPostClick` callback prop that fires the event, or
   - Wrap the `<a>` elements with an `onClick` handler in `Blog8` that calls `track()` before navigation.

   Since all links use `target="_blank"`, the page doesn't unload. A synchronous `track()` call before the new tab opens is sufficient. No `send_instantly` needed.

2. **Debounce for search.** Use a `useEffect` with a 1-second timeout on `searchQuery`. When the debounced value changes and is non-empty, fire `blog_search_used`. This prevents per-keystroke noise.

3. **Empty state deduplication.** Use a ref to track whether the empty state has already fired for the current filter/search combo. Reset when filters change.

---

## 8. Excluded Events & Metrics

### Events NOT tracked (with reason)

| Excluded | Reason |
|----------|--------|
| Individual post view / impression | All posts render at once on load. There's no pagination or lazy loading. Every visitor sees every post. Tracking "post-3 was visible" adds zero information. |
| Scroll depth on blog page | The page is a single list of 6 items. Scroll depth doesn't differentiate intent. Post clicks do. |
| Search keystroke events | Noisy. Debounced search event captures intent without per-keystroke volume. |
| "Clear filters" click as separate event | The resulting state change already fires `blog_tag_filter_clicked` (tag: "all"). No separate event needed. |
| Blog post hover | No KPI uses it. Post click captures conversion intent. |
| Time on blog page | PostHog session duration suffices. A custom event would duplicate it. |
| Blog-to-signup rate | At 6 posts all linking to docs, there is no direct blog → signup path. The parent doc's Site-to-Signup funnel already captures the full journey. |

### Metrics NOT used (with reason)

| Excluded | Reason |
|----------|--------|
| Total blog page views | Vanity. Use Blog-to-Docs Rate and bounce rate instead. |
| Average posts read per session | All posts link externally. A "read" happens on docs.nitrostack.ai, not here. Track clicks, not reads. |
| Blog subscriber count | No subscription mechanism exists. |

---

## 9. When to Upgrade This Model

The current model is designed for 6 static posts. When the blog evolves, upgrade as follows:

| Trigger | Upgrade |
|---------|---------|
| Blog exceeds 20 posts | Promote `blog_search_used` and `blog_tag_filter_clicked` to P0. Add pagination tracking if pagination is implemented. |
| Posts link to different destinations (not just docs) | Add `destination_type` (docs · external · internal) to `blog_post_clicked`. Add Blog-to-Signup as a blog-specific KPI. |
| CMS is added (dynamic content) | Add `blog_posts_loaded` event with `post_count`, `load_time_ms`. Add `blog_post_viewed` for individual post pages if separate routes are created. |
| Blog gets its own routes (`/blog/[slug]`) | Add individual post page events: `blog_post_page_viewed`, `blog_post_read_depth` (only if the post is long enough to warrant it), `blog_related_post_clicked`. |
| Newsletter/subscription is added | Add `blog_subscribe_submitted` with `source_post_id`. |

---

## 10. Summary Checklist

- [ ] `activation_page_viewed` fires on `/blog` via centralized root layout (parent doc responsibility).
- [ ] `blog_post_clicked` fires on all three clickable elements per post card in `Blog8` component.
- [ ] `blog_search_used` fires on debounced search (1s) with `query_length` and `results_count`.
- [ ] `blog_tag_filter_clicked` fires on every tag button click with `tag` and `results_count`.
- [ ] `blog_empty_state_reached` fires once per empty-state appearance.
- [ ] Blog-to-Docs funnel created in PostHog.
- [ ] No events from §8 (Excluded) implemented.
- [ ] Each event tested: fires exactly once per trigger, carries correct properties, maps to its listed KPIs.

---

This document is the single source of truth for NitroWeb Blog PostHog analytics. Any change to blog events or KPIs must update this file.
