# NitroWeb — PostHog Analytics Strategy

**Product:** NitroStack marketing site and product landing pages (`nitrostack.ai`)
**Version:** 2.1
**Date:** 1 March 2026

---

## North Star Metric

**Site-to-Signup Rate** — percentage of unique visitors who complete at least one conversion action within 7 days of first visit.

Conversion actions: external signup click, contact form submission, early access application, Studio desktop download, live demo launch, or pricing CTA click.

---

## Priority Levels

Every event, KPI, funnel, segment, and monitor in this document carries one of three priority labels. These are **objective assessments** based on whether the item is required to answer a critical business or product question — not relative rankings against each other.

| Level | Symbol | Meaning | Billing Guidance |
|-------|--------|---------|------------------|
| **Must Have** | `P0` | Without this, a critical funnel is unmeasurable, a conversion action is invisible, or a failure goes undetected. Implement first, no exceptions. | Always included, regardless of budget. |
| **Good to Have** | `P1` | Adds meaningful depth to a decision or enables a secondary analysis. Valuable, but the core questions can still be answered without it. | Include when budget allows. Defer if tight. |
| **OK to Have** | `P2` | Provides extra context or supports a niche analysis. Not wrong to have, but skipping it loses nothing critical. | Implement last, or skip entirely under tight billing. |

---

## Core Principles

| Principle | Rule |
|-----------|------|
| User Identification | Anonymous by default. Identify via `posthog.identify()` on login/signup when auth is connected. Set Person properties on first identified event. |
| No Redundancy | If a question can be answered by filtering an existing event on a property, a second event is not created. |
| No Vanity | Every event maps to at least one KPI. If removing an event would leave every KPI intact, the event does not belong. |
| Cost-Aware | `autocapture: false`, `capture_pageview: false`. Only custom events. No heartbeat. No scroll depth. No hover/focus. |
| Client-Side Primary | All events emit from the Next.js app. Server-side only where the backend owns the outcome. |
| Outbound Safety | Events for outbound links use `send_instantly: true` to prevent data loss on page unload. |

---

## 1. Event Catalog

**Total: 21 events.** Each event lists its priority, exact trigger, properties, source location, the question it answers, and the KPIs it feeds.

> **Blog page analytics** are covered in a separate document: `docs/POSTHOG_ANALYTICS_BLOG.md`.

---

### 1.1 Activation & Entry Events (7 events)

---

#### `activation_page_viewed` — `P0 Must Have`

| Field | Value |
|-------|-------|
| Priority | **P0 Must Have** — This is the denominator for every funnel and every conversion rate. Without it, you are blind. |
| Fires when | A route is viewed for the first time in a navigation (SPA transition or full page load). Fires once per route per navigation. |
| Properties | `path`, `path_group`, `referrer`, `is_external_referrer` (boolean), `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term` (only when present) |
| Location | Centralized in app layout or root client wrapper (`app/layout.tsx` — add a client provider). Fires on every `Next.js` route change via `usePathname()`. |
| Question | Where do visitors enter? Which pages attract traffic? What is the traffic source mix? |
| Feeds KPIs | Site-to-Signup Rate (denominator), Entry path mix, Bounce rate by path_group, Organic vs paid conversion |

**`path_group` values** (derived from `path`, set once in a centralized helper):

| path_group | Routes |
|------------|--------|
| `landing` | `/` |
| `sdk` | `/sdk` |
| `studio` | `/studio` |
| `cloud` | `/cloud`, `/cloud/pricing`, `/cloud/early-access`, `/cloud/auth` |
| `nitrochat` | `/nitrochat` |
| `templates` | `/templates`, `/templates/[slug]` |
| `blog` | `/blog` |
| `contact` | `/contact` |
| `other` | Any route not listed above |

> **Redundancy note.** There are no separate entry events for landing, product pages, Cloud sub-routes, early access, or contact. All entry analysis uses `activation_page_viewed` with `path_group` and `path` filters.
>
> Examples:
> - Homepage sessions → `WHERE path_group = 'landing'`
> - SDK interest → `WHERE path_group = 'sdk'`
> - Cloud pricing visits → `WHERE path = '/cloud/pricing'`
> - Early access arrivals → `WHERE path = '/cloud/early-access'`

---

#### `activation_docs_link_clicked` — `P0 Must Have`

| Field | Value |
|-------|-------|
| Priority | **P0 Must Have** — Docs are the primary CTA on the landing page hero ("Get started"). Not tracking this means not knowing whether your main call-to-action works. |
| Fires when | User clicks any link to `docs.nitrostack.ai` (any subdirectory). |
| Properties | `source_page` (path of current page), `source_section` (hero · products · final_cta · navbar · footer · cta_block · page_specific), `source_product` (sdk · studio · cloud · nitrochat — only when the link is within a product block), `link_text` (CTA label text) |
| Locations | `components/Hero.tsx` — "Get started" links to `https://docs.nitrostack.ai/quick-start`. `components/Products.tsx` via `FeatureShowcase` — secondary CTAs "Read docs" link to docs subdirectories. `components/FinalCTA.tsx` via `CallToAction` — "Read Docs" and "Get Started" both link to `https://docs.nitrostack.ai`. `components/Navbar.tsx` — "Docs" nav link to `https://docs.nitrostack.ai`. `app/nitrochat/page.tsx` — "View Docs" links to `https://docs.nitrostack.ai/nitrochat`. `components/Footer.tsx` — "Documentation" links to `https://docs.nitrostack.ai`. |
| Question | Are developers driven to docs? From which surface and product? |
| Feeds KPIs | Docs click-through rate, Content format preference, Site-to-Signup Rate (engagement step) |

---

#### `activation_github_clicked` — `P2 OK to Have`

| Field | Value |
|-------|-------|
| Priority | **P2 OK to Have** — GitHub clicks signal community interest but do not feed the North Star or any critical funnel. OSS engagement is a secondary metric. |
| Fires when | User clicks any GitHub link (`github.com/nitrostack*`). |
| Properties | `source_page`, `source_section` (navbar · footer) |
| Locations | `components/Navbar.tsx` — GitHub button with star count. `components/Footer.tsx` — GitHub icon in social links. |
| Question | Is the open-source angle attracting developer engagement? |
| Feeds KPIs | OSS engagement rate (clicks / sessions) |

---

#### `activation_external_signup_clicked` — `P0 Must Have`

| Field | Value |
|-------|-------|
| Priority | **P0 Must Have** — This is the primary numerator of the North Star metric. Not tracking this means not knowing your conversion rate. |
| Fires when | User clicks a link that navigates to an external signup destination (`app.nitrostack.ai/signup` or `cloud.nitrostack.ai/auth/signup`). |
| Properties | `destination_url`, `source_page`, `source_section`, `source_product` (only when from a product block), `cta_label` |
| Locations | `components/CloudNavbar.tsx` — "Sign up" links to `https://cloud.nitrostack.ai/auth/signup`. `components/ui/cloud-hero-section.tsx` — "Sign up" secondary CTA links to `https://app.nitrostack.ai/signup`. `components/Products.tsx` via `FeatureShowcase` — Cloud secondary CTA "Sign up" links to `https://app.nitrocloud.ai/signup`. |
| Question | Which surface drives signup intent? Which destination (app vs cloud) do users reach? |
| Feeds KPIs | **Site-to-Signup Rate (primary numerator)**, Signup click rate by source, Cloud funnel conversion |

> **Does NOT fire from pricing page.** Pricing CTAs fire `biz_pricing_cta_clicked` instead (carries `plan_context`). No double-firing.

---

#### `activation_demo_clicked` — `P1 Good to Have`

| Field | Value |
|-------|-------|
| Priority | **P1 Good to Have** — Tells you whether visitors prefer video evaluation over reading docs. Useful for content strategy but not required for core funnel measurement. |
| Fires when | User clicks "Watch Demo" linking to YouTube (`youtube.com/@nitrostackai`). |
| Properties | `source_page`, `source_section` |
| Location | `components/Hero.tsx` — "Watch Demo" button, second CTA in the hero, links to `https://www.youtube.com/@nitrostackai`. |
| Question | Do visitors prefer evaluating via video over reading docs? |
| Feeds KPIs | Demo engagement rate, Content format preference |

---

#### `activation_live_demo_clicked` — `P1 Good to Have`

| Field | Value |
|-------|-------|
| Priority | **P1 Good to Have** — High-intent signal for NitroChat specifically. Important for NitroChat product decisions, but the overall site funnel works without it. |
| Fires when | User clicks "Try Live Demo" linking to a running NitroChat instance on NitroCloud. |
| Properties | `source_page`, `source_section` (hero · final_cta), `demo_url` |
| Locations | `app/nitrochat/page.tsx` — Hero "Try Live Demo" (links to `https://nitrochat-mcp-cloud-chat-69853e78-default.app.nitrocloud.ai/`). Bottom `CallToAction` — "Try Live Demo" (same destination). |
| Question | Are visitors willing to try the product hands-on? This is the highest intent signal short of signup for NitroChat. |
| Feeds KPIs | Live demo engagement rate, NitroChat conversion funnel |

---

#### `activation_studio_download_clicked` — `P0 Must Have`

| Field | Value |
|-------|-------|
| Priority | **P0 Must Have** — Downloading the desktop IDE is one of the primary conversion actions on the entire site. Without this, Studio page effectiveness is unmeasurable. |
| Fires when | User clicks a download link for NitroStudio desktop app (`.dmg`, `.exe`, `.deb`). |
| Properties | `platform` (mac · windows · linux), `format` (dmg · exe · msi · deb), `source_section` (download · final_cta), `source_page` |
| Locations | `app/studio/page.tsx` — `DownloadShowcase` section with platform cards. Bottom `CallToAction` — "macOS (Silicon)", "macOS (Intel)", "Windows (x64)", "Linux (.deb)" buttons linking to `/releases/nitrostudio.*`. All download URLs defined in `lib/releases.ts`. |
| Question | Is the Studio page converting visitors to downloads? Which platform dominates? |
| Feeds KPIs | **Studio download conversion rate**, Platform distribution, Site-to-Signup Rate (numerator) |

---

### 1.2 Core Engagement Events (5 events)

---

#### `core_product_cta_clicked` — `P1 Good to Have`

| Field | Value |
|-------|-------|
| Priority | **P1 Good to Have** — Tells you which product and CTA copy resonates on the landing page. Useful for optimizing the homepage, but product page visits (captured by `activation_page_viewed`) already tell you someone navigated there. |
| Fires when | User clicks a primary CTA on a `FeatureShowcase` block that navigates to an **internal product page** (`/sdk`, `/studio`, `/cloud`, `/nitrochat`). Does NOT fire for outbound CTAs (docs, signup) — those use the activation events above. |
| Properties | `product` (sdk · studio · cloud · nitrochat), `cta_label`, `cta_href`, `section` (products · hero · page_specific) |
| Location | `components/Products.tsx` — four `FeatureShowcase` blocks on the landing page. Primary CTAs: "Get started" → `/sdk`, `/studio`, `/cloud`; "Learn more" → `/nitrochat`. |
| Question | Which product and CTA copy drives navigation to product pages? |
| Feeds KPIs | Product page → CTA rate, Product interest distribution |

---

#### `core_template_list_viewed` — `P0 Must Have`

| Field | Value |
|-------|-------|
| Priority | **P0 Must Have** — Templates are the only dynamic page on the site and a key discovery surface. This is the denominator for the templates funnel and the signal that the API is working. |
| Fires when | Templates list page loads successfully after the mcpm.sh API returns data. |
| Properties | `template_count` (number of templates returned) |
| Location | `app/templates/page.tsx` — inside the `useEffect` that calls `getMcpmTemplates()`, fire after successful response. |
| Question | How many visitors reach the templates surface? Is the API returning data? |
| Feeds KPIs | Templates funnel entry (denominator), Templates API success rate |

---

#### `core_template_detail_viewed` — `P0 Must Have`

| Field | Value |
|-------|-------|
| Priority | **P0 Must Have** — Denominator for template conversion rate. Without it, you cannot measure whether templates lead to product adoption. |
| Fires when | User views a template detail page (`/templates/[slug]`), after successful data fetch. |
| Properties | `template_slug`, `template_name`, `categories` (array of strings) |
| Location | `app/templates/[slug]/page.tsx` — inside the `useEffect` after `getMcpmTemplateBySlug()` returns non-null. |
| Question | Which templates attract interest? Which categories resonate? |
| Feeds KPIs | Template discovery → action rate (denominator), Template interest by category |

---

#### `core_template_config_copied` — `P1 Good to Have`

| Field | Value |
|-------|-------|
| Priority | **P1 Good to Have** — High-intent signal showing a visitor took config with them. Adds depth to the template funnel but the CTA click event already captures the primary conversion moment. |
| Fires when | User clicks "Copy URL" or "Copy" (config JSON) on a template detail page. |
| Properties | `template_slug`, `content_type` (url · full_config) |
| Location | `app/templates/[slug]/page.tsx` — `copyUrl()` function (copies server URL) and `copyConfig()` function (copies JSON config). |
| Question | Are visitors taking config with them to integrate? `full_config` copy is higher intent than `url` copy. |
| Feeds KPIs | Template discovery → action rate (numerator) |

---

#### `core_template_cta_clicked` — `P0 Must Have`

| Field | Value |
|-------|-------|
| Priority | **P0 Must Have** — This is the conversion event for the templates funnel. Without it, you cannot measure whether templates drive visitors to Studio or Cloud. |
| Fires when | User clicks "Open in NitroStudio" or "Host on Nitro Cloud" on a template detail page. |
| Properties | `template_slug`, `cta` (studio · cloud) |
| Location | `app/templates/[slug]/page.tsx` — "Open in NitroStudio" `Link` to `/studio`. "Host on Nitro Cloud" `Link` to `/cloud` (conditionally rendered when transport is HTTP). |
| Question | Do templates convert visitors to product pages? Which product benefits more from templates? |
| Feeds KPIs | Template → product rate |

---

### 1.3 Lead Capture & Auth Events (4 events)

---

#### `core_contact_modal_opened` — `P1 Good to Have`

| Field | Value |
|-------|-------|
| Priority | **P1 Good to Have** — Needed as the denominator for modal contact conversion rate. Currently the modal has no UI trigger, so this is future-facing. Becomes P0 when the modal trigger is wired. |
| Fires when | The `ContactModal` component opens (its `isOpen` prop transitions to `true`). |
| Properties | `source_page` |
| Location | `components/ContactModal.tsx` — fire in a `useEffect` that watches `isOpen`. The modal is mounted on every page via state in each page component. Currently, the `onContactClick` callback is wired through Navbar/CloudNavbar props but no UI element in the current codebase triggers it. Wire a trigger (e.g., a Navbar contact button or CloudNavbar `onContactClick` call) to activate this event. |
| Question | How many visitors enter the contact funnel via modal? |
| Feeds KPIs | Contact funnel completion — modal (denominator) |

> **Implementation note.** The `onContactClick` prop is passed to `Navbar` and `CloudNavbar` on every page, but neither component currently calls it. `CloudNavbar` links "Contact Us" to `https://cloud.nitrostack.ai/contact` (external) instead of calling `onContactClick`. When a UI trigger is connected, this event activates.

---

#### `core_contact_form_submitted` — `P0 Must Have`

| Field | Value |
|-------|-------|
| Priority | **P0 Must Have** — Lead capture is a primary conversion action. Without this, you do not know how many visitors become leads or which products drive inbound interest. |
| Fires when | A contact form (modal or standalone page) is submitted successfully. |
| Properties | `form_type` (modal · page), `source_page`, `interests` (array of selected products/services — e.g., `["NitroCloud", "Enterprise Support"]`), `company_size_bucket` (1-10 · 11-50 · 51-200 · 201-500 · 500+) |
| Locations | `components/ContactModal.tsx` — on form submit handler. Products: NitroStack SDK, NitroStudio, NitroCloud, NitroChat. Company size: 5 buckets. `app/contact/page.tsx` — on form submit handler. Products: NitroStack SDK, NitroStudio, NitroCloud, NitroChat, Enterprise Support, Partnership. Company size: same 5 buckets. |
| Question | Which products drive inbound leads? What is the company size distribution of leads? |
| Feeds KPIs | **Site-to-Signup Rate (numerator)**, Contact rate, Inbound by product interest, Contact funnel completion |

---

#### `core_early_access_submitted` — `P0 Must Have`

| Field | Value |
|-------|-------|
| Priority | **P0 Must Have** — Cloud waitlist conversion is a primary business metric. Without this, you cannot measure whether the early access page converts or which roles are applying. |
| Fires when | Early access application form is submitted on `/cloud/early-access`. |
| Properties | `role` (developer · engineering-manager · cto · founder · other — derived from the Role input field) |
| Location | `app/cloud/early-access/page.tsx` — on form submit handler. |
| Question | How many visitors apply? What roles are applying — are we reaching decision-makers or individual developers? |
| Feeds KPIs | **Site-to-Signup Rate (numerator)**, Early access conversion rate, Cloud funnel conversion |

---

#### `core_auth_form_submitted` — `P0 Must Have`

| Field | Value |
|-------|-------|
| Priority | **P0 Must Have** — Auth is a primary conversion action for Cloud. Without this, you cannot measure signup completion, signin success, or email vs GitHub preference. |
| Fires when | User submits the sign-up or sign-in form, or clicks the GitHub auth button, on `/cloud/auth`. |
| Properties | `flow` (signup · signin), `method` (email · github) |
| Location | `components/ui/auth-page.tsx` — fire on: (1) signup form `onSubmit`, (2) signin form `onSubmit`, (3) "Sign Up with GitHub" button click, (4) "GitHub Login" button click. The `mode` state determines `flow`. |
| Question | Are visitors completing auth? What is the signup vs signin ratio? Do users prefer email or GitHub? |
| Feeds KPIs | Auth conversion rate, Cloud funnel conversion, Method preference (email vs GitHub) |

---

### 1.4 Validation & Friction Events (3 events)

---

#### `validation_templates_load_failed` — `P0 Must Have`

| Field | Value |
|-------|-------|
| Priority | **P0 Must Have** — Templates is the only dynamic page. If the API breaks, visitors see an error. Without this event, a broken page goes silently undetected. |
| Fires when | The mcpm.sh API fetch fails on `/templates`. |
| Properties | `error_message_hash`, `status_code` (when available) |
| Location | `app/templates/page.tsx` — in the `catch` block of the `useEffect` that calls `getMcpmTemplates()`. |
| Question | Is the templates page broken? How often? |
| Feeds KPIs | Templates API success rate |

---

#### `validation_template_detail_failed` — `P1 Good to Have`

| Field | Value |
|-------|-------|
| Priority | **P1 Good to Have** — Individual broken templates matter but the list-level failure event (above) is more critical. This adds slug-level diagnosis. |
| Fires when | A template detail fetch fails (404, null response, or network error). |
| Properties | `template_slug`, `reason` (not_found · network) |
| Location | `app/templates/[slug]/page.tsx` — in the `catch` block and when `getMcpmTemplateBySlug()` returns `null`. |
| Question | Are there broken template links? Which slugs fail? |
| Feeds KPIs | Template 404 rate |

---

#### `validation_form_error` — `P0 Must Have`

| Field | Value |
|-------|-------|
| Priority | **P0 Must Have** — Form failures silently block conversion. If a contact or early access form breaks and you don't know, leads are lost. |
| Fires when | Any form submission returns a validation or server error. |
| Properties | `form_type` (contact_modal · contact_page · early_access · auth), `error_type` (validation · server), `field` (optional — which field caused the error) |
| Locations | `components/ContactModal.tsx`, `app/contact/page.tsx`, `app/cloud/early-access/page.tsx`, `components/ui/auth-page.tsx` — in error handling logic of each form's submit handler. |
| Question | Which forms break? Is it client validation or server errors? Which fields cause friction? |
| Feeds KPIs | Form error rate by form_type |

---

### 1.5 Performance Event (1 event)

---

#### `perf_templates_api_latency` — `P1 Good to Have`

| Field | Value |
|-------|-------|
| Priority | **P1 Good to Have** — Useful for monitoring degradation trends. But the success/failure events (P0) already tell you if the page is broken. This adds the "how slow" dimension. |
| Fires when | The mcpm.sh API fetch completes (success or failure). |
| Properties | `duration_ms`, `success` (boolean) |
| Location | `app/templates/page.tsx` — wrap the `getMcpmTemplates()` call with a start/end timer. |
| Question | Is the templates page API fast enough? Is latency degrading? |
| Feeds KPIs | Templates API P95 latency |

> **Why no general page performance event?** This site is pre-rendered Next.js. Client-side page-ready timing on static pages is noisy and unreliable. Use Vercel Analytics or a RUM provider for Web Vitals (LCP, INP, CLS). PostHog tracks only the one API-dependent surface where latency directly impacts user experience.

---

### 1.6 Business Event (1 event)

---

#### `biz_pricing_cta_clicked` — `P0 Must Have`

| Field | Value |
|-------|-------|
| Priority | **P0 Must Have** — The pricing page is a key conversion surface. Without this, you cannot measure which plan tier drives action or whether the pricing page converts at all. |
| Fires when | User clicks any plan CTA on `/cloud/pricing`. |
| Properties | `plan` (hobby · pro · enterprise), `cta_label` (Get Started · Upgrade to Pro · Contact), `destination` (external_signup · internal_contact), `billing_period` (monthly · annual — from the toggle state) |
| Location | `components/ui/pricing-component.tsx` — on the `<a>` tag click for each plan. Hobby and Pro link to `https://app.nitrostack.ai/signup`. Enterprise links to `/contact`. The `isAnnual` state provides `billing_period`. |
| Question | Which plan tier drives action? Do users explore monthly or annual? |
| Feeds KPIs | **Site-to-Signup Rate (numerator)**, Pricing page effectiveness, Plan tier interest |

> This is the **only** event that fires from pricing page CTAs. Do NOT also fire `activation_external_signup_clicked` for the same click. The `plan` and `billing_period` context is the unique value.

---

### Event Priority Summary

| Priority | Count | Events |
|----------|-------|--------|
| **P0 Must Have** | 13 | `activation_page_viewed`, `activation_docs_link_clicked`, `activation_external_signup_clicked`, `activation_studio_download_clicked`, `core_template_list_viewed`, `core_template_detail_viewed`, `core_template_cta_clicked`, `core_contact_form_submitted`, `core_early_access_submitted`, `core_auth_form_submitted`, `validation_templates_load_failed`, `validation_form_error`, `biz_pricing_cta_clicked` |
| **P1 Good to Have** | 7 | `activation_demo_clicked`, `activation_live_demo_clicked`, `core_product_cta_clicked`, `core_template_config_copied`, `core_contact_modal_opened`, `validation_template_detail_failed`, `perf_templates_api_latency` |
| **P2 OK to Have** | 1 | `activation_github_clicked` |

> Under tight billing: implement all 13 P0 events first. That gives you full funnel visibility. Add P1 when budget allows. P2 can wait indefinitely.
>
> Blog events (5 events, 3 funnels, 11 KPIs) are defined separately in `docs/POSTHOG_ANALYTICS_BLOG.md`.

---

## 1.7 Coverage by Page (Quick Reference)

This section confirms that **every page and surface** on nitrostack.ai has defined events, session usage, and KPIs. Use it to verify nothing is missing.

| Page / Surface | path_group or path | Events | Session / Funnel | KPIs |
|----------------|--------------------|--------|------------------|------|
| **Landing** (`/`) | `landing` | `activation_page_viewed`, `activation_docs_link_clicked`, `activation_demo_clicked`, `activation_external_signup_clicked` (from Products), `core_product_cta_clicked` | Web session; Site-to-Signup funnel (entry step) | Site-to-Signup Rate, Docs CTR, Demo engagement rate, Product page → CTA rate, Bounce rate, Entry path mix |
| **SDK** (`/sdk`) | `sdk` | `activation_page_viewed`, `activation_docs_link_clicked` (from page CTAs), `core_product_cta_clicked` (if from Products) | Web session; Product interest segment | Entry path mix, Product interest, Bounce rate |
| **Studio** (`/studio`) | `studio` | `activation_page_viewed`, `activation_studio_download_clicked`, docs/product CTAs as applicable | Web session; Site-to-Signup funnel (conversion step) | Studio download rate, Platform distribution, Site-to-Signup Rate, Bounce rate |
| **Cloud** (`/cloud`) | `cloud` | `activation_page_viewed`, `activation_external_signup_clicked`, early access link (page view only) | Web session; Cloud conversion funnel (entry) | Cloud funnel conversion, Entry path mix |
| **Pricing** (`/cloud/pricing`) | `cloud` (path = `/cloud/pricing`) | `activation_page_viewed`, `biz_pricing_cta_clicked` | Web session; Cloud conversion funnel; Site-to-Signup funnel | Pricing page effectiveness, Plan tier interest, Site-to-Signup Rate, Cloud funnel conversion |
| **Early access** (`/cloud/early-access`) | `cloud` (path = `/cloud/early-access`) | `activation_page_viewed`, `core_early_access_submitted`, `validation_form_error` (early_access) | Web session; Cloud conversion funnel; Site-to-Signup funnel | Early access conversion, Cloud funnel conversion, Site-to-Signup Rate, Form error rate |
| **Auth / Sign up & Sign in** (`/cloud/auth`) | `cloud` (path = `/cloud/auth`) | `activation_page_viewed`, `core_auth_form_submitted`, `validation_form_error` (auth) | Web session; Cloud conversion funnel; Site-to-Signup funnel | Auth conversion rate, Cloud funnel conversion, Auth method preference, Form error rate, Auth flow leakage segment |
| **NitroChat** (`/nitrochat`) | `nitrochat` | `activation_page_viewed`, `activation_docs_link_clicked`, `activation_live_demo_clicked` | Web session; Site-to-Signup funnel (engagement + conversion) | Live demo engagement rate, Content format preference, Bounce rate |
| **Blog** (`/blog`) | `blog` | Covered in `docs/POSTHOG_ANALYTICS_BLOG.md` (5 events, 3 funnels, 11 KPIs) | See blog document | See blog document |
| **Templates list** (`/templates`) | `templates` | `activation_page_viewed`, `core_template_list_viewed`, `perf_templates_api_latency`, `validation_templates_load_failed` | Web session; Templates pipeline funnel (step 1) | Templates API success rate, Templates API P95 latency, Entry path mix |
| **Template detail** (`/templates/[slug]`) | `templates` | `activation_page_viewed`, `core_template_detail_viewed`, `core_template_config_copied`, `core_template_cta_clicked`, `validation_template_detail_failed` | Web session; Templates pipeline funnel (steps 2–4) | Template discovery → action rate, Template → product rate, Template 404 rate |
| **Contact** (`/contact`) | `contact` | `activation_page_viewed`, `core_contact_form_submitted` (form_type: page), `validation_form_error` (contact_page) | Web session; Contact (page) funnel | Contact funnel completion (page), Contact rate, Site-to-Signup Rate, Inbound by product interest |
| **Contact modal** (any page) | — | `core_contact_modal_opened`, `core_contact_form_submitted` (form_type: modal), `validation_form_error` (contact_modal) | Contact (modal) funnel | Contact funnel completion (modal) |
| **Documentation (docs)** | *External* | **Clicks to docs** from nitrostack.ai only: `activation_docs_link_clicked` (source_page, source_section, source_product). No events for *pages inside* docs.nitrostack.ai — that site is a separate app and would need its own PostHog project if you want in-docs analytics. | Docs click is the engagement step in Site-to-Signup funnel | Docs click-through rate, Content format preference |

**Summary:** Templates (list + detail), Documentation (as destination from nitrostack.ai), Sign up (external click + auth page submit), Early access, Contact (page + modal), Pricing, SDK, Studio, NitroChat, and Landing all have events, session/funnel usage, and KPIs defined in this document. Blog is covered separately in `docs/POSTHOG_ANALYTICS_BLOG.md`. The only limitation is that **docs.nitrostack.ai itself** is out of scope; only *clicks from* nitrostack.ai to docs are tracked here.

---

## 2. Session Model

**One session type. Five analysis funnels.**

### Web Session — `P0 Must Have`

30 minutes of inactivity or browser close. PostHog's default session logic applies.

- First `activation_page_viewed` in the session defines the entry path.
- Last event timestamp defines the exit.
- Use for: entry path distribution, pages per session, session-based conversion, bounce rate.

### Funnels (built as saved funnels in PostHog, not custom session types)

#### Funnel 1 — Site-to-Signup — `P0 Must Have`

```
activation_page_viewed
    → any engagement event (docs click, product CTA, demo, live demo, download, template action)
    → conversion action (activation_external_signup_clicked OR core_contact_form_submitted
       OR core_early_access_submitted OR activation_studio_download_clicked
       OR activation_live_demo_clicked OR biz_pricing_cta_clicked)
```

Break down by: `utm_source`, `path_group`, `is_external_referrer`, device.

#### Funnel 2 — Templates Pipeline — `P1 Good to Have`

```
core_template_list_viewed
    → core_template_detail_viewed
    → core_template_config_copied
    → core_template_cta_clicked
```

Break down by: `template_slug`, `categories`, `cta` (studio vs cloud).

#### Funnel 3 — Cloud Conversion — `P0 Must Have`

```
activation_page_viewed WHERE path_group = 'cloud'
    → biz_pricing_cta_clicked OR activation_page_viewed WHERE path = '/cloud/early-access'
    → core_early_access_submitted OR activation_external_signup_clicked OR core_auth_form_submitted
```

#### Funnel 4 — Contact (Modal) — `P1 Good to Have`

```
core_contact_modal_opened → core_contact_form_submitted WHERE form_type = 'modal'
```

> Currently the modal has no trigger. This funnel activates when the modal is wired.

#### Funnel 5 — Contact (Page) — `P0 Must Have`

```
activation_page_viewed WHERE path = '/contact'
    → core_contact_form_submitted WHERE form_type = 'page'
```

---

## 3. KPI Framework

Every KPI below is computable from the 21 events defined in §1. Each KPI includes a plain-language definition, its priority, and the exact events used.

### Technical KPIs

| KPI | Priority | What it means in plain language | Formula | Events Used |
|-----|----------|--------------------------------|---------|-------------|
| Templates API success rate | `P0` | What percentage of the time does the templates page actually load without errors? | `core_template_list_viewed` / (`core_template_list_viewed` + `validation_templates_load_failed`) | `core_template_list_viewed`, `validation_templates_load_failed` |
| Templates API P95 latency | `P1` | How slow is the templates page for the slowest 5% of visitors? | P95 of `duration_ms` in `perf_templates_api_latency` | `perf_templates_api_latency` |
| Form error rate | `P0` | What percentage of form submissions fail, and on which form? | `validation_form_error` count / total form submit events, per `form_type` | `validation_form_error`, `core_contact_form_submitted`, `core_early_access_submitted`, `core_auth_form_submitted` |
| Template 404 rate | `P1` | How often do visitors land on a template page that no longer exists? | `validation_template_detail_failed WHERE reason = 'not_found'` / `core_template_detail_viewed` | `validation_template_detail_failed`, `core_template_detail_viewed` |

### Developer Experience KPIs

| KPI | Priority | What it means in plain language | Formula | Events Used |
|-----|----------|--------------------------------|---------|-------------|
| Docs click-through rate | `P0` | What fraction of visitors click through to documentation? | Unique users with `activation_docs_link_clicked` / unique sessions, by `source_section` | `activation_docs_link_clicked`, `activation_page_viewed` |
| Product page → CTA rate | `P1` | What fraction of landing page visitors click into a specific product? | `core_product_cta_clicked` / `activation_page_viewed WHERE path_group = 'landing'`, per `product` | `core_product_cta_clicked`, `activation_page_viewed` |
| Template discovery → action rate | `P1` | Of people who view a template detail page, how many take an action (copy config or click through to a product)? | Unique users with (`core_template_config_copied` OR `core_template_cta_clicked`) / unique users with `core_template_detail_viewed` | `core_template_config_copied`, `core_template_cta_clicked`, `core_template_detail_viewed` |
| Template → product rate | `P1` | Of people who view a template, how many click through to Studio or Cloud? | `core_template_cta_clicked` / `core_template_detail_viewed`, per `cta` | `core_template_cta_clicked`, `core_template_detail_viewed` |
| Demo engagement rate | `P2` | What fraction of landing page visitors click Watch Demo? | `activation_demo_clicked` / sessions WHERE `path_group = 'landing'` | `activation_demo_clicked`, `activation_page_viewed` |
| Live demo engagement rate | `P1` | What fraction of NitroChat page visitors try the live demo? | `activation_live_demo_clicked` / sessions WHERE `path_group = 'nitrochat'` | `activation_live_demo_clicked`, `activation_page_viewed` |
| Studio download rate | `P0` | What fraction of Studio page visitors download the app? | `activation_studio_download_clicked` / `activation_page_viewed WHERE path_group = 'studio'` | `activation_studio_download_clicked`, `activation_page_viewed` |
| Contact funnel completion (modal) | `P1` | Of people who open the contact modal, how many submit the form? | `core_contact_form_submitted WHERE form_type = 'modal'` / `core_contact_modal_opened` | `core_contact_form_submitted`, `core_contact_modal_opened` |
| Contact funnel completion (page) | `P0` | Of people who visit the contact page, how many submit the form? | `core_contact_form_submitted WHERE form_type = 'page'` / `activation_page_viewed WHERE path = '/contact'` | `core_contact_form_submitted`, `activation_page_viewed` |
| Early access conversion | `P0` | Of people who visit the early access page, how many submit the application? | `core_early_access_submitted` / `activation_page_viewed WHERE path = '/cloud/early-access'` | `core_early_access_submitted`, `activation_page_viewed` |
| Auth conversion rate | `P0` | Of people who reach the auth page, how many complete signup or signin? | `core_auth_form_submitted` / `activation_page_viewed WHERE path = '/cloud/auth'` | `core_auth_form_submitted`, `activation_page_viewed` |

### Business KPIs

| KPI | Priority | What it means in plain language | Formula | Events Used |
|-----|----------|--------------------------------|---------|-------------|
| **Site-to-Signup Rate** (North Star) | `P0` | What percentage of all site visitors take a meaningful conversion action within 7 days? | Unique visitors with ≥1 conversion action / total unique visitors, 7-day window | All conversion events, `activation_page_viewed` |
| Signup click rate | `P0` | What percentage of sessions result in someone clicking a signup button? | `activation_external_signup_clicked` / sessions, by `source_page` | `activation_external_signup_clicked`, `activation_page_viewed` |
| Pricing page effectiveness | `P0` | What percentage of pricing page visitors click a plan CTA? | `biz_pricing_cta_clicked` / `activation_page_viewed WHERE path = '/cloud/pricing'` | `biz_pricing_cta_clicked`, `activation_page_viewed` |
| Plan tier interest | `P1` | Which pricing plan (Hobby, Pro, Enterprise) gets the most clicks? | Distribution of `plan` values in `biz_pricing_cta_clicked` | `biz_pricing_cta_clicked` |
| Contact rate | `P0` | What percentage of sessions result in a contact form submission? | `core_contact_form_submitted` / sessions | `core_contact_form_submitted`, `activation_page_viewed` |
| Inbound by product interest | `P1` | Which products do people ask about when they fill out a contact form? | Distribution of `interests` array values across all `core_contact_form_submitted` events | `core_contact_form_submitted` |
| Content format preference | `P2` | Do visitors prefer docs, video demos, or live demos? | Ratio of `activation_docs_link_clicked` vs `activation_demo_clicked` vs `activation_live_demo_clicked` | `activation_docs_link_clicked`, `activation_demo_clicked`, `activation_live_demo_clicked` |

### Investment KPIs

| KPI | Priority | What it means in plain language | Formula | Events Used |
|-----|----------|--------------------------------|---------|-------------|
| Activation rate (web) | `P0` | What percentage of first-time visitors do something meaningful within 7 days? | % of first-time visitors who trigger ≥1 engagement or conversion event within 7 days | All events, `activation_page_viewed` |
| Cloud funnel conversion | `P0` | What percentage of Cloud page visitors convert (signup, early access, or pricing click)? | Conversion events from cloud pages / `activation_page_viewed WHERE path_group = 'cloud'` | Multiple |
| Entry path mix | `P1` | Which pages do visitors land on first? | Distribution of first `path_group` per visitor cohort | `activation_page_viewed` |
| Organic vs paid conversion | `P1` | Does organic traffic convert better or worse than paid traffic? | Site-to-Signup Rate segmented by presence/absence of `utm_source` | All conversion events, `activation_page_viewed` |
| Studio platform distribution | `P2` | What percentage of Studio downloads are Mac vs Windows vs Linux? | Distribution of `platform` in `activation_studio_download_clicked` | `activation_studio_download_clicked` |
| Auth method preference | `P2` | Do users prefer email signup or GitHub login? | Distribution of `method` in `core_auth_form_submitted` | `core_auth_form_submitted` |

> **Cost per conversion** is not computable from PostHog alone. Export conversion cohorts by `utm_*` and join with marketing spend data externally.

---

## 4. Insights Layer

### Funnels

| Funnel | Priority | Reference |
|--------|----------|-----------|
| Site-to-Signup | `P0` | §2 Funnel 1. Primary dashboard chart. Break down by utm, path_group, device. |
| Templates pipeline | `P1` | §2 Funnel 2. Identify which templates and categories have the best conversion. |
| Cloud conversion | `P0` | §2 Funnel 3. Identify where in the Cloud journey visitors drop off. |
| Contact (modal) | `P1` | §2 Funnel 4. Activates when modal trigger is wired. |
| Contact (page) | `P0` | §2 Funnel 5. Compare completion rate against other lead capture paths. |

### Behavioral Segments

| Segment | Priority | Definition | Use |
|---------|----------|------------|-----|
| Product interest | `P0` | `activation_page_viewed` by `path_group` (sdk, studio, cloud, nitrochat). Overlay with downstream conversion events per product. | Which product drives the most traffic and the highest conversion? |
| Auth flow leakage | `P0` | Users with `activation_page_viewed WHERE path = '/cloud/auth'` but no `core_auth_form_submitted`. | Is the auth page losing visitors? What friction exists? |
| High-intent visitors | `P1` | Users with ≥2 conversion actions in the same session (e.g., download + signup click). | Who are the most motivated visitors? What entry path do they use? |
| Template power users | `P2` | Users with ≥3 `core_template_detail_viewed` in a single session. | What do template-heavy visitors convert to? |
| Content format preference | `P2` | Compare `activation_docs_link_clicked`, `activation_demo_clicked`, `activation_live_demo_clicked` rates from landing and product pages. | Should investment go into docs, video, or interactive demos? |

### Health Monitors (trending dashboards)

| Monitor | Priority | Events | Alert Condition |
|---------|----------|--------|-----------------|
| Templates API health | `P0` | `validation_templates_load_failed`, `perf_templates_api_latency` | P95 latency > 3s or failure count > 5 in 1 hour |
| Form health | `P0` | `validation_form_error` by `form_type` | Error rate > 10% of submissions for any form_type |
| Broken templates | `P1` | `validation_template_detail_failed` by `template_slug` | Any slug with > 3 failures in 24 hours |

### Return Behavior — `P1 Good to Have`

Use PostHog's built-in retention analysis and the `$returning_user` Person property. Compare conversion rate for returning vs new visitors using property filters on `activation_page_viewed`.

No custom event needed. PostHog handles this natively.

---

## 5. Observability-Linked Metrics

| Metric | Priority | PostHog Source | External Correlation |
|--------|----------|----------------|----------------------|
| Templates API latency | `P1` | `perf_templates_api_latency.duration_ms` | Compare to backend APM for the mcpm.sh endpoint. Alert if P95 diverges. |
| Templates API failure | `P0` | `validation_templates_load_failed` with `status_code` | Correlate with mcpm.sh status page or uptime monitor. |
| Form server errors | `P0` | `validation_form_error WHERE error_type = 'server'` | Correlate with backend 4xx/5xx logs when form backends are connected. |
| Auth page drop-off | `P1` | `activation_page_viewed WHERE path = '/cloud/auth'` minus `core_auth_form_submitted` | Correlate with auth service error logs. |

> **Web Vitals belong in a RUM provider** (Vercel Analytics, Datadog RUM, etc.), not PostHog. PostHog measures behavior and conversion, not browser performance primitives. No LCP, INP, or CLS events are defined here.

---

## 6. SEO & Page Health (Behavioral Signals Only)

| Signal | Priority | How to Compute | What It Tells You |
|--------|----------|----------------|-------------------|
| Bounce rate by path_group | `P0` | Sessions with exactly one `activation_page_viewed` / total sessions, per `path_group` | High bounce on product or landing pages signals content, performance, or intent mismatch. |
| Entry traffic by path_group | `P1` | `activation_page_viewed` segmented by `path_group` and `is_external_referrer = true` | Which pages attract organic/referred traffic. Informs which pages rank. |
| Organic conversion rate | `P1` | Site-to-Signup Rate filtered to sessions where `is_external_referrer = true` and no `utm_*` present | Does organic traffic convert? Validates that SEO brings qualified visitors. |

> **No rank tracking in PostHog.** Ranking data belongs in Search Console, Ahrefs, or similar. PostHog measures the behavioral outcomes that SEO success produces.

---

## 7. Implementation Guide

### PostHog Initialization

```ts
// lib/posthog.ts
import posthog from 'posthog-js';

const POSTHOG_KEY = process.env.NEXT_PUBLIC_POSTHOG_KEY;
const POSTHOG_HOST = process.env.NEXT_PUBLIC_POSTHOG_HOST;

export const initAnalytics = () => {
  if (typeof window === 'undefined' || !POSTHOG_KEY) return;
  posthog.init(POSTHOG_KEY, {
    api_host: POSTHOG_HOST || 'https://us.i.posthog.com',
    capture_pageview: false,
    autocapture: false,
    disable_session_recording: true,
    persistence: 'localStorage',
  });
};

export const track = (event: string, properties?: Record<string, unknown>) => {
  if (typeof window !== 'undefined' && posthog.__loaded) {
    posthog.capture(event, {
      ...properties,
      send_instantly: properties?._outbound ? true : undefined,
    });
  }
};
```

### Path and path_group (centralized)

```ts
// lib/analytics-utils.ts
const PATH_GROUPS: Record<string, string> = {
  '/': 'landing',
  '/sdk': 'sdk',
  '/studio': 'studio',
  '/cloud': 'cloud',
  '/nitrochat': 'nitrochat',
  '/templates': 'templates',
  '/blog': 'blog',
  '/contact': 'contact',
};

export function getPathGroup(pathname: string): string {
  if (pathname.startsWith('/cloud')) return 'cloud';
  if (pathname.startsWith('/templates')) return 'templates';
  return PATH_GROUPS[pathname] ?? 'other';
}
```

### Event-to-Location Map

| Component / Page | File | Events to Emit |
|------------------|------|----------------|
| Root layout / client provider | `app/layout.tsx` (add client wrapper) | `activation_page_viewed` on every `usePathname()` change. Extract `path_group`, referrer, UTMs from URL. |
| Hero | `components/Hero.tsx` | "Get started" → `activation_docs_link_clicked` (source_section: hero). "Watch Demo" → `activation_demo_clicked` (source_section: hero). |
| Products | `components/Products.tsx` (via FeatureShowcase) | Internal CTAs → `core_product_cta_clicked`. "Read docs" CTAs → `activation_docs_link_clicked` (source_section: products, source_product). "Sign up" CTA → `activation_external_signup_clicked` (source_section: products, source_product: cloud). |
| FinalCTA | `components/FinalCTA.tsx` (via CallToAction) | Both buttons link to docs → `activation_docs_link_clicked` (source_section: final_cta). |
| Navbar | `components/Navbar.tsx` | Docs link → `activation_docs_link_clicked` (source_section: navbar). GitHub button → `activation_github_clicked` (source_section: navbar). |
| CloudNavbar | `components/CloudNavbar.tsx` | "Sign up" → `activation_external_signup_clicked` (source_section: navbar, destination_url: cloud.nitrostack.ai). "Contact Us" → outbound click to cloud.nitrostack.ai/contact (not tracked — tracked by Cloud app). Docs link → `activation_docs_link_clicked` (source_section: navbar). |
| Footer | `components/Footer.tsx` | Documentation → `activation_docs_link_clicked` (source_section: footer). GitHub → `activation_github_clicked` (source_section: footer). |
| Cloud hero | `components/ui/cloud-hero-section.tsx` | "Apply for Early Access" → internal `#early-access` anchor (no outbound event; page view already captured). "Sign up" → `activation_external_signup_clicked` (source_section: hero, destination_url: app.nitrostack.ai). |
| Cloud pricing | `components/ui/pricing-component.tsx` | All plan CTAs → `biz_pricing_cta_clicked` (plan, cta_label, destination, billing_period). No other event fires from these CTAs. |
| Early access form | `app/cloud/early-access/page.tsx` | Submit success → `core_early_access_submitted` (role). Error → `validation_form_error` (form_type: early_access). |
| Auth page | `components/ui/auth-page.tsx` | Form submit (signup/signin) → `core_auth_form_submitted` (flow, method: email). GitHub button click → `core_auth_form_submitted` (flow, method: github). Error → `validation_form_error` (form_type: auth). |
| ContactModal | `components/ContactModal.tsx` | Open (`isOpen` → true) → `core_contact_modal_opened` (source_page). Submit success → `core_contact_form_submitted` (form_type: modal, interests, company_size_bucket). Error → `validation_form_error` (form_type: contact_modal). |
| Contact page | `app/contact/page.tsx` | Submit success → `core_contact_form_submitted` (form_type: page, interests, company_size_bucket). Error → `validation_form_error` (form_type: contact_page). |
| NitroChat page | `app/nitrochat/page.tsx` | "Try Live Demo" buttons → `activation_live_demo_clicked` (source_section: hero / final_cta). "View Docs" buttons → `activation_docs_link_clicked` (source_section: hero / final_cta, source_product: nitrochat). |
| Studio page (download) | `app/studio/page.tsx` | Download buttons in DownloadShowcase and final CallToAction → `activation_studio_download_clicked` (platform, format, source_section). |
| Blog | `app/blog/page.tsx` | See `docs/POSTHOG_ANALYTICS_BLOG.md` for all blog events. |
| Templates list | `app/templates/page.tsx` | After API success → `core_template_list_viewed` (template_count). Around API call → `perf_templates_api_latency` (duration_ms, success). On API failure → `validation_templates_load_failed` (error_message_hash, status_code). |
| Template detail | `app/templates/[slug]/page.tsx` | After data fetch → `core_template_detail_viewed` (template_slug, template_name, categories). Copy URL → `core_template_config_copied` (content_type: url). Copy config → `core_template_config_copied` (content_type: full_config). Studio/Cloud CTA → `core_template_cta_clicked` (cta). On 404 → `validation_template_detail_failed` (reason: not_found). On network error → `validation_template_detail_failed` (reason: network). |

### User & Group Identification

- On auth completion (when backend confirms): `posthog.identify(user.id)` and set Person properties (`email`, `name`, `org_id`).
- If organizations exist: `posthog.group('organization', org_id, { name, slug })`.
- PostHog automatically merges anonymous events with the identified user on the first `identify()` call.

---

## 8. Excluded Events & Metrics

### Events NOT tracked (with reason)

| Excluded | Reason |
|----------|--------|
| Separate entry events per page type (landing_entered, product_page_entered, cloud_funnel_entered) | Redundant with `activation_page_viewed` + `path_group` filter. |
| Section scroll / viewport visibility (IntersectionObserver) | Low signal. CTA clicks capture intent. Session recordings capture visual behavior when needed. |
| General page performance (page_ready, LCP, INP, CLS) | Static Next.js site. Use Vercel Analytics or RUM. PostHog only tracks the one API-dependent page. |
| Return visit event | PostHog tracks `$returning_user` natively. No custom event needed. |
| Blog events (search, filter, post clicks, empty state) | Covered in `docs/POSTHOG_ANALYTICS_BLOG.md`. Not part of this document. |
| CloudNavbar "Contact Us" click | Links externally to `cloud.nitrostack.ai/contact`. The Cloud app's analytics handles that destination. |
| Hover, focus, scroll depth, generic button clicks | No defined KPI. High volume, low signal. |
| Heartbeat / ping | 30-minute session gap is sufficient. |
| Raw autocapture pageviews | `activation_page_viewed` with `path_group` replaces this at controlled volume. |

### Metrics NOT used (with reason)

| Excluded | Reason |
|----------|--------|
| Total page views as KPI | Vanity. Use conversion rates and path_group distributions. |
| Unbounded totals (total signups, total contacts) | Prefer rates and per-session metrics. |
| Cost per conversion | Requires external spend data. Export PostHog cohorts by `utm_*` and join externally. |
| Web Vitals percentiles | Belongs in RUM provider. PostHog is not a performance monitoring tool. |

---

## 9. Summary Checklist

- [ ] PostHog init: `capture_pageview: false`, `autocapture: false`. Custom events only.
- [ ] All 13 P0 events implemented first. Then P1. Then P2.
- [ ] `path_group` logic centralized in `lib/analytics-utils.ts`. Used in `activation_page_viewed` and all funnel definitions.
- [ ] Outbound link events fire with `send_instantly: true`.
- [ ] P0 funnels built in PostHog: Site-to-Signup, Cloud conversion, Contact (page).
- [ ] P0 dashboards: Funnel health, Form health, Templates API health.
- [ ] P1 dashboards (when budget allows): Templates pipeline, Product interest, Broken templates.
- [ ] `identify()` called on login. `group()` called on org switch when applicable.
- [ ] ContactModal trigger wired to a UI element so `core_contact_modal_opened` can fire.
- [ ] No events or metrics from §8 (Excluded) implemented.
- [ ] Each event tested: fires exactly once per trigger, carries correct properties, maps to its listed KPIs.

---

This document is the single source of truth for NitroWeb PostHog analytics. Any change to events or KPIs must update this file.
