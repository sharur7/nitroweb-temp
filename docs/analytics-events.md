# Nitroweb analytics events (PostHog)

Super properties (registered in `lib/posthog.ts` on init): `product` = `web`, `surface` = `marketing`, `environment` (`production` \| `staging` \| `development`), `app_version`.

Opt-out: `DO_NOT_TRACK=1` or `NEXT_PUBLIC_TELEMETRY_DISABLED=1`, or CI / `NODE_ENV=test` (no capture).

## Identity

- **`identifyWebLead(email)`** — Lead flows without a NitroCloud user id: distinct id `web_lead_<hash>`, person property `email`, used before Cloud signup.
- **`identifyWithUserEmail(userId, email, …)`** — After successful university hackathon API registration, using API `data.id` (team id) as distinct id until a dedicated user id exists.
- **`identifyUser({ id, email })`** — Optional helper for stable NitroCloud-style ids (same as `identifyWithUserEmail` with attribution).

Events below include **`user_email`** where the submitter’s email is known (lowercased).

## Event dictionary

| Event | When | Key properties | Where |
| --- | --- | --- | --- |
| `web_cta_clicked` | Click a CTA to `cloud.nitrostack.ai` | `cta_id`, `destination` (origin+path), `source_page`, `source_section`, `cta_label` | `components/ui/cta-3.tsx`, `Hero.tsx`, `Navbar.tsx`, `cloud-hero-section.tsx`, `feature-showcase.tsx`, `pricing-component.tsx`, `app/templates/[slug]/page.tsx` |
| `university_hackathon_registration_submitted` | Hackathon registration succeeds | `university_id`, `university_name`, `team_id`, `team_name`, `team_size`, `is_individual`, `user_email` | `app/university/[id]/UniversityHackathonContent.tsx` |
| `hackathon_registration_submitted` | Same as above (canonical name aligned with Cloud #26; duplicate for one release) | same | same |
| `university_hackathon_registration_success` | Legacy name (kept) | `universityId`, `universityName`, `teamId` + newer snake_case props | same |
| `university_hackathon_registration_attempt` | Submit attempt | `university_id`, `university_name`, `team_name`, `user_email`, legacy `universityId`… | same |
| `university_hackathon_registration_failed` | API error | `error_code`, `user_email`, legacy props | same |
| `university_application_submitted` | University program form | `user_email`, `role`, `university_name`, counts/flags (no free-text body) | `app/university/UniversityProgramContent.tsx` |
| `students_university_nominated` | Student nomination | `user_email`, `year`, `university_name`, flags | `app/students-program/StudentsProgramContent.tsx` |
| `startup_program_application_submitted` | Startup form | `user_email`, `role`, length metrics | `app/startup-program/StartupProgramContent.tsx` |
| `free_poc_application_submitted` | Free POC API success | `user_email`, `has_mcp_server`, flags | `app/free-pocs/FreePocsContent.tsx` |
| `get_demo_requested` | Demo modal API success | `user_email`, flags | `components/GetDemoModal.tsx` |
| `core_early_access_submitted` | Early access form submit | `user_email`, `role`, length metrics | `app/cloud/early-access/page.tsx` |
| `core_contact_form_submitted` | Contact page / modal | `user_email`, `form_type`, `role`/`company_size` where applicable | `app/contact/page.tsx`, `components/ContactModal.tsx` |
| `core_auth_form_submitted` | Marketing auth UI (email flows) | `flow`, `method`, `user_email` | `components/ui/auth-page.tsx` |

All other existing events (`activation_page_viewed`, `core_product_cta_clicked`, etc.) inherit the super properties via `posthog.register`.
