# AI Makers Lab app: context, findings and implementation plan

**Superseded in part (2026-11-27).** The vault's Implementation Plan and Technical Architecture and Safety notes now set the Vercel-first architecture and are the source of truth. This file predates that direction. Where they disagree, the vault wins. The main differences: this file's F1 (no server-side sandbox) and phases that assume Vercel Functions only are replaced by Vercel Sandbox, Drives, Blob, and AI Gateway. Guardians now get an account. Students may use any web library and may upload images and sound. Ages are 7 to 14. Section 7 below records the decisions made on 2026-11-27. Sections 1, 3, and 8 to 10 still describe the earlier approach and should be replaced or removed.

Status: draft for review. Source: the five planning notes in the NoahOS vault (AI Makers Lab, Product Experience, Curriculum and Pilot, Technical Architecture and Safety, Implementation Plan), read on 2026-11-27, plus the current state of this repo.

This file covers the app part of the site: students and an instructor signing in, a safe place to build projects with an AI assistant, a curriculum, and instructor oversight. The public marketing site already exists in this repo and is not part of this plan, except where the app touches it.

## 1. What we are building

AI Makers Lab is an instructor-led program where young people learn to imagine, specify, test and explain things they build with AI. The program comes first, the software supports it. V1 is a small, closed pilot, not a public product.

- Pilot assumptions (not validated): one instructor, one classroom, 6 to 12 students, six weekly sessions of about 90 minutes, ages roughly 9 to 13, private projects, invite-only.
- Three roles: **student**, **instructor**, **parent or guardian**. Guardians do not get an account or dashboard in V1. They give consent through an emailed link and make data requests through the instructor.
- Three experiences: **learning** (lessons, reflection, progress), **making** (Maker Studio: chat on one side, live preview on the other, automatic saving, version history), **teaching** (roster, progress, every student's work, feedback, safety alerts).
- Hard requirements from the notes: students see only their own work, an interrupted or failed build never destroys the last working version, the instructor can find and review every student's work without developer tools, families are told clearly what the instructor can see, and no child account activates until consent and a readiness gate pass.
- Explicitly deferred: public sign-up, public gallery or publishing, parent dashboard, multi-organization admin, visual curriculum authoring, collaborative editing, terminal or package manager for students, billing, native apps, student-selectable models. The full list is in section 10.

## 2. Where the repo is today

- Vite 8, React 19, TypeScript, React Router. A single-page app, deployed on Vercel, with `vercel.json` sending every URL to `index.html`.
- English and Spanish marketing pages, blog, 65 project pages, 8 self-hosted games. Language comes from the `/es` path prefix.
- The site's CSS is the old site's compiled Tailwind file. There is no Tailwind build, so only classes already in `src/styles/site.css` work. New app screens cannot rely on utility classes.
- No login, no backend, no database, no tests, no `api/` folder, no Supabase project yet.
- The sign-up forms still need a backend (`VITE_LEAD_ENDPOINT`). The server pieces in this plan can serve that too (see Phase 0).

## 3. Findings that shape the plan

These are where my read of the notes leads to a different or sharper plan than the vault's. Each one is a recommendation for you to confirm.

**F1. Browser-only projects do not need a server-side sandbox.**
The vault's candidate stack (Vercel platform template, Claude Agent SDK or Codex, Vercel Sandbox, Redis) is built for projects that run on a server. V1 projects are small HTML, CSS and JavaScript files that only ever run in the student's browser. So the model can return the changed files as text, the server validates and saves them, and the browser shows them in a locked-down iframe. That removes the sandbox, the coding-agent SDK, credential brokering, network egress policy, per-project VMs and Redis from V1. It also removes most of the cost and latency risk, and most of the attack surface the vault's risk register worries about. The price: no npm packages, no server code, no big frameworks in student projects. That matches the V1 scope already ("browser-based projects", "no terminal or package manager").

**F2. The template license problem goes away.**
The vault blocks the project on the Vercel template having no license. If we do not use the template, there is nothing to resolve. We build a small generate, validate, save loop ourselves.

**F3. The notes only discuss US law (COPPA). The program appears to be in Spain.**
The site is for Alicante. That means GDPR and Spanish data protection law, not only COPPA. Spain sets the age of digital consent at 14 (to be confirmed by counsel), so every student in a 9 to 13 pilot needs verified guardian consent. Other consequences to raise with a lawyer early: a data protection impact assessment for children's data, data processing agreements with each vendor (Supabase, Vercel, the AI provider, the email sender), transfers of children's text to US providers, a privacy notice and consent text in Spanish (and English), and who the data controller is. The plan makes the choices that are hard to reverse now (Supabase region, what data we collect) and leaves the legal method pluggable.

**F4. Children aged 9 to 13 should not need an email address.**
Students get username and passphrase accounts that the instructor creates. Under the hood these are Supabase Auth users with a synthetic address that never receives mail. Self-signup is turned off in Supabase. Guardians and the instructor use real email.

**F5. Project storage can be plain Postgres.**
A project is a few small text files. Each successful change stores a full snapshot of the files as JSON in a versions table. No object storage, no Redis, no persistent sandbox. Restore means "make an earlier snapshot current". This is also how "a failed change cannot destroy the last good version" is guaranteed: a new version is saved as a candidate and only becomes the current version after the preview confirms it loaded.

**F6. Put the business rules in Postgres, not in many endpoints.**
Row-level security (RLS) plus a handful of database functions (RPC) enforce who can read and change what, and do the safe state changes (confirm a version, restore a version, submit a project). Vercel Functions are used only for things the browser must not do: calling the AI model, sending email, and using Supabase admin powers (create and ban users). Fewer endpoints means fewer places to forget an authorization check. The vault already says authorization must hold at the data layer.

**F7. Lessons need two kinds of content, and instructor notes must never reach the student's browser.**
Curriculum is written as Markdown in the repo (as the vault suggests), but a sync script loads it into database tables. Student-facing content, instructor-only notes, and assistant-only context live in separate tables with different access rules. If lessons were bundled into the front end, a student could read the teaching notes.

**F8. Moderation can stay inside one vendor.**
Use a second, small and cheap model call from the same approved provider to classify student input and assistant output. This avoids adding another subprocessor that receives children's text. A simple pattern check for personal information (emails, phone numbers, addresses) runs first and warns the student.

**F9. Preview isolation is simpler than the vault assumes, and still strong.**
A `sandbox="allow-scripts"` iframe without `allow-same-origin` gets its own opaque origin, so it cannot read the app's cookies, storage, DOM or tokens. With the preview delivered inline (`srcdoc`) there are no preview URLs to leak or authorize, and a content security policy inside the frame blocks all network access. One residual risk: a frame can navigate itself to an outside website, which a CSP cannot stop. The frame holds no secrets, and a static check of generated code (reject outside URLs, `fetch`, `WebSocket`, `window.open`, `location` and similar) covers most of it. Treat this as a tested, accepted residual risk for an adult-rehearsed pilot.

**F10. Two small repo facts.**
`vercel.json` currently rewrites everything to `index.html`; it must exclude `/api/`. New app screens need their own styling approach (section 4).

**What stays exactly as in the vault:** the product scope, roles, the Discover, Imagine, Make, Experiment, Debug, Reflect, Share lesson shape, the six-week outline, the pilot success criteria, the consent-gated activation, the readiness gate before any child account, the cross-phase test gates, and the deferrals.

## 4. Architecture

```
Browser (React app, /app routes, lazy-loaded)
   |  supabase-js (anon key, user session)         |  fetch
   v                                               v
Supabase (EU region)                      Vercel Functions (api/)
  Auth: instructor email login,             studio/message  -> AI provider
        student username login               instructor/*   -> Supabase admin API
  Postgres: tables + RLS + RPC functions     consent/*      -> email provider
  (no storage buckets in V1)                shared _lib: auth check, limits,
                                             moderation, model provider
Preview: sandboxed iframe, inline, no network, in the browser only
```

**Stack decisions**
- Frontend: the existing Vite and React app. App code lives in `src/app/` under the `/app` path, lazy-loaded so the marketing bundle does not grow.
- Backend: Vercel Functions in `api/` (TypeScript), same repo, same deploy. Check the current maximum function duration for streaming responses when setting this up.
- Data and auth: Supabase. Migrations in `supabase/migrations/`, tests in `supabase/tests/` (pgTAP), local stack through the Supabase CLI.
- AI: one provider behind a small `ModelProvider` interface in `api/_lib/`. My lean is Anthropic, a Sonnet-class model for building and a Haiku-class model for moderation, because one vendor covers both. Pending the provider terms check in Phase 0.
- Data fetching in the app: TanStack Query, with simple polling (15 to 30 seconds) for the instructor views. No realtime sockets in V1.
- Styling: plain CSS with CSS Modules for the app, reusing the site's colors and fonts as CSS variables. Do not add Tailwind: loading its base styles would change the marketing pages. Revisit only if app styling becomes painful.
- Language: the app UI starts English-only, but all text goes through a tiny `t()` dictionary from day one so Spanish can be added without a rewrite. Consent and privacy text must exist in the language guardians read, which is likely Spanish and English.
- Tests: Vitest for logic, pgTAP for database policies, Playwright for the few end-to-end flows that matter.

**Environments**
- Local: Supabase local stack, `.env.local`, fake data only.
- Staging: one Supabase project, used by Vercel preview deployments. Fake data only. Never real children's data.
- Production: one Supabase project in the EU region. Created once, region cannot change later without a migration.
- Secrets: public values use `VITE_` (Supabase URL and anon key). Server-only: service role key, AI key, email key. Never in the browser.

**Proposed layout (added to the repo as phases land)**
```
api/                     Vercel Functions
  _lib/                  auth check, supabase admin client, model provider, moderation, limits
  studio/message.ts      the AI call
  instructor/            create student, reset passphrase, pause, resume
  consent/               public consent endpoints
src/app/                 app UI: auth, student, studio, teach, consent
src/shared/              types and validation shared by api/ and src/ (file rules, version schema)
supabase/migrations/     schema, RLS, functions
supabase/tests/          pgTAP tests
supabase/seed.sql        demo classroom with fake students
content/curriculum/      lesson Markdown (source of truth)
scripts/                 content sync, owner-run data export and delete
```

## 5. Data model

Kept deliberately small. One classroom is the unit of access. No organizations table in V1 (multi-organization is deferred), but every table that holds student data carries a classroom reference so that rule-writing stays simple and a second classroom would not need a redesign.

- `profiles`: one row per auth user. Role (student or instructor), display name, status, username, birth year (not full birth date), classroom.
- `classrooms`: name, instructor, retention date, daily usage limits, a studio on/off switch.
- `guardian_consents`: student, guardian name and email, hashed one-time token with expiry, notice version, consent version, language, status (pending, granted, withdrawn), timestamps.
- `lessons`: slug, week, title, student-facing body, objectives. `lesson_instructor_notes` and `lesson_assistant_context`: separate tables, no student access. `lesson_availability`: which lessons the instructor has opened for the classroom.
- `lesson_progress`: student, lesson, state (not started, in progress, submitted, complete), reflection text.
- `projects`: owner, classroom, optional lesson, name, current version, soft-delete.
- `project_versions`: project, number, files as JSON, summary, status (candidate, saved, failed), the message that produced it. Never edited after saving.
- `messages`: project, role, content, moderation result. One conversation per project.
- `submissions`: project, the exact version submitted, lesson, reflection, status (submitted, returned, complete). `feedback`: submission, instructor, text.
- `safety_events`: student, project, message, category, severity, action taken, review status, notes.
- `audit_log`: who viewed what sensitive student data and when (instructor access to conversations is logged, as the vault requires).
- `usage_events`: student, project, tokens in and out, estimated cost, time. Drives the daily limit.
- `data_requests`: guardian access or deletion requests, who handled them, outcome.

**Student status:** `invited` (created, waiting for consent) then `ready` (consent granted, credentials not issued) then `active`. Also `paused` (instructor or safety) and `withdrawn` (consent withdrawn). A student can sign in and use the studio only when status is `active`. This is checked in RLS and in every function, not only in the interface.

**Permission rules (each one gets automated negative tests)**
- A student reads and writes only rows they own.
- An instructor reads and writes only rows for students in classrooms they manage.
- Instructor-only and assistant-only lesson tables have no student policy at all.
- Saved versions are append-only. Only database functions change a project's current version.
- The service role key exists only in `api/`. Anything sensitive the browser needs goes through a function that checks the caller first.
- Guardians never use a child's session. The consent link carries a random, hashed, expiring token.

## 6. Key flows

**Enrollment and consent.** Instructor adds a student (first name, birth year, guardian name and email). The system creates the student as `invited` and emails the guardian a link. The guardian reads the notice (AI use, what the instructor can see, vendors, retention, their rights), confirms, and the status becomes `ready`. The instructor then issues a username and passphrase (the passphrase is shown once; "reset" issues a new one) and the status becomes `active`. Withdrawal pauses the account immediately and queues deletion.

**One Maker Studio message.** The browser sends the message and project id to `api/studio/message`. The function checks the session, student status, studio switch and daily limit, runs the personal information check and input moderation, then calls the model with the lesson context, current files and recent messages. The model streams a short explanation and returns the changed files. The function validates them (file count, size, allowed file types, static safety check), runs output moderation, and stores the messages and a `candidate` version. The browser shows the candidate in the preview iframe. When the preview loads without an error, the browser calls `confirm_version`, which makes it current and saved. If it errors, the function retries once automatically with the error message, and otherwise the student keeps the last working version and gets a plain explanation. Usage is recorded either way.

**Submission.** The student submits a specific saved version with a reflection. That version is copied by reference into a submission and cannot change, even if the student keeps editing. The instructor gives feedback or returns it for revision.

## 7. Decisions needed

Answers recorded on 2026-11-27. The full detail and the consequences for each phase are in the vault's Implementation Plan under Decisions recorded.

- **D1. Age range.** Decided: the range aikidsclub.org offers, ages 7 to 14. Under-13 participation is intended.
- **D2. Owners.** Decided: Noah Shrader for every role. Independent legal review is still needed.
- **D3. Language.** Decided: English for the pilot.
- **D4. AI provider.** Decided: Vercel AI Gateway, with OpenAI and Anthropic switchable. Written provider confirmation is still open.
- **D5. Supabase region.** Decided: an EU region.
- **D6. Email sender.** Decided: Resend.
- **D7. Guardian consent method.** Decided in direction: a guardian account for every student, using the standard method counsel confirms. The pilot location and counsel's view are still open.
- **D8. Budget and cost cap.** Deferred. Must be set before any child account activates.
- **D9. Libraries.** Decided: any web libraries. Web only, hosted on Vercel. Native and mobile app development is later.
- **D10. Images and sound.** Decided: students may add both.
- **D11. Curriculum text.** The product owner writes it in the vault.
- **D12. Refresh rate and alerts.** Decided: starting defaults held in configuration. The vault plan states them.
- **D13. Retention period and who runs deletion.** Still open. Decided so far: students and instructors can both delete projects.

## 8. Implementation phases

Each phase ends with a short checklist that must be true before the next one starts. Effort ranges are planning guesses for one experienced builder using AI tools. They exclude legal review, provider approval, curriculum writing and design. The vault estimated 27 to 40 days overall; dropping the server sandbox should land at the low end, if nothing else grows.

### Phase 0: Decisions and foundation (1 to 2 days, plus waiting on others)

Goal: the hard-to-reverse choices are made and an empty, connected app shell exists.

Build:
- Answer or schedule D1 to D8. Record answers in a `docs/decisions.md` (short, dated).
- Create the staging and production Supabase projects (production in the chosen EU region). Turn off public sign-up. Set up Supabase CLI, `supabase/` folder, local stack.
- Set up the environment variables in Vercel for preview and production, and a `.env.example` update.
- Add the `api/` folder with one health-check function. Change `vercel.json` so the SPA rewrite excludes `api/`.
- App shell under `/app`: layout without the marketing header, route guard placeholder, `t()` dictionary, CSS tokens, `noindex` metadata. Add `Disallow: /app` and `/consent` to `robots.txt`.
- Add Vitest and a CI check (typecheck, lint, tests) that runs on every push.
- Optional side item: implement `/api/lead` with the same function setup so the marketing forms work (store in a `leads` table that no client can read, email the owner).

Done when:
- [ ] Decisions D1 to D8 are recorded, with owners named.
- [ ] Staging and production Supabase exist; production is in the EU region; sign-up is disabled.
- [ ] `/app` loads in a Vercel preview deployment, the health-check function returns, and the marketing site is unchanged.
- [ ] CI passes on the branch.
- [ ] Nothing child-related is deployed or reachable.

### Phase 1: Maker Studio spike with adults (2 to 3 days)

Goal: prove the core loop (talk, generate, preview, save, restore) is good enough, fast enough and cheap enough before building around it. Local only, adult testers, no accounts.

Build:
- The generation contract in `src/shared/`: allowed files (`index.html`, `style.css`, `script.js`, a few more at most), size limits, the model's response format, and the static safety check.
- The `ModelProvider` interface and one implementation. One model call that both talks to the student and returns changed files (split into two roles only if quality demands it).
- The preview component: composes the files into one document, injects the CSP and a tiny error reporter, renders in a `sandbox="allow-scripts"` iframe, and reports load success or error through `postMessage` (the parent treats messages as untrusted and checks the sender).
- A throwaway dev-only page and in-memory versions to exercise it. It must not be included in production builds.
- Measurement notes: time to first working result, time per change, tokens and cost per message, success rate over about 30 scripted prompts including broken-code and failure-recovery cases.
- A first malicious-preview test: generated code that tries to reach the network, read the parent, open windows, navigate away, loop forever, or flood messages.

Done when:
- [ ] An adult can describe a game, see it work, change it, hit a bad build, and recover the last good version.
- [ ] The preview blocks network access, parent access, popups and downloads in the malicious test set; the self-navigation residual risk is documented.
- [ ] Latency and cost per message are recorded and the daily cap (D8) is set from real numbers.
- [ ] The go or no-go on the "no server sandbox" decision (F1) is written down. If it is a no-go, stop and revise this plan before Phase 2.
- [ ] Provider terms and retention mode (D4) are confirmed in writing, or the pilot is clearly marked blocked.

### Phase 2: Database, accounts, classrooms and consent (5 to 7 days)

Goal: the private relationship among instructor, classroom, students and guardians exists and is enforced by the database.

Build:
- Migrations for all tables in section 5 (including retention fields and the empty `safety_events`, `audit_log`, `usage_events`, `data_requests` tables so later phases do not need schema surgery). Helper functions for RLS. Generate migrations, review them, and apply to staging only with approval.
- RLS policies for every table, and the RPC functions: confirm version, restore version, submit project (stubs now, used in Phase 3 and 4).
- `supabase/seed.sql`: one demo classroom, one instructor, a few fake students in each status, so every later phase can be exercised.
- Instructor login (email plus password, account created by you). Student login (username plus passphrase). Sign-out, session handling, a clear message for paused or withdrawn students.
- `api/instructor/`: create student, reset passphrase, pause, resume (using the admin API).
- `api/consent/` and the public `/consent/:token` page: shows the notice in the guardian's language, records versioned consent, supports withdrawal. Guardian email through the chosen sender.
- Student home (placeholder with "no lesson yet") and instructor roster (names, status, consent state). Restore the "Log in" link on the marketing header and footer, pointing at `/app`.
- Playwright smoke tests for sign-in and the consent flow.

Done when:
- [ ] The instructor can create the classroom, add a student, and the guardian can consent through the emailed link in a staging test.
- [ ] A student cannot become `active` without granted consent, and withdrawing consent pauses them immediately.
- [ ] pgTAP tests pass for: student reads another student's data, student reads instructor-only tables, instructor reads another classroom, paused and withdrawn students, expired and reused consent tokens, direct database access with the anon key, and the service role not being reachable from the browser.
- [ ] The seed script resets staging to a known state in one command.
- [ ] The privacy notice and consent text have been reviewed by the legal owner (D2), or the phase is marked as blocked on that review and no real child data is collected.

### Phase 3: Maker Studio in production (6 to 8 days)

Goal: a signed-in student can create a project, iterate with the assistant, close the browser, and come back to the same working state, safely.

Build:
- Projects list ("My Projects") and the Studio screen: chat, preview, save state, version history, restore, full-screen play. Read-only code view only if cheap.
- `api/studio/message`: auth, status check, studio switch, daily limit, personal information check, input and output moderation (Haiku-class classifier with a written policy: blocked, allowed with guidance, alert the instructor, immediate escalation), the model call, validation, candidate version, usage record. Streams progress to the browser.
- Preview confirmation and automatic retry once, then a plain-language failure with the last working version still open. Cancel button that stops the request.
- Safety events written whenever moderation flags something (the instructor screen comes in Phase 5).
- A studio on/off switch per classroom as an emergency stop, and a per-student daily limit with a readable "come back tomorrow" message.
- Project and conversation persistence across sign-out, expired session and device change.

Done when:
- [ ] A student test account can build, change, close the browser, sign in on another device, and see the same project and conversation.
- [ ] A failed or cancelled change never alters the current version, and restore returns exactly the chosen files.
- [ ] One student cannot read, list, restore or preview another student's project, messages or versions, via the app or the API directly (automated negative tests).
- [ ] Moderation handles a written set of test prompts (unsafe request, personal information, self-harm language, prompt injection in student text and in file content) according to the policy; every flagged item creates a safety event.
- [ ] The kill switch and the daily limit work and are tested.
- [ ] The malicious-preview tests from Phase 1 are rerun against production code and pass.
- [ ] Logs show build, moderation and usage states without storing more student content than needed.

### Phase 4: Curriculum and guided learning (4 to 5 days, plus content writing)

Goal: a student can complete one full lesson, make a project, reflect and submit it.

Build:
- Lesson Markdown format in `content/curriculum/` with front matter (week, title, objectives, parts) and separate sections for student content, instructor notes and assistant context. A validated sync script loads it into the lessons tables.
- Lesson availability controlled by the instructor (a simple open or close per lesson).
- Student Curriculum and lesson screens following Discover, Imagine, Make, Experiment, Debug, Reflect, Share. Lesson context panel inside the Studio.
- Lesson-aware assistant context (objective, guidance, starter project). The assistant still completes simple requests directly instead of lecturing.
- Starter projects per lesson. Independent projects (no lesson) still work.
- Reflection input, progress states, and submission of a chosen saved version (immutable, section 6).
- Week 1 content written and rehearsed end to end first, then weeks 2 to 6 as content-only work that needs no code changes.

Done when:
- [ ] A student completes a full lesson and submits without any manual database edit.
- [ ] A submitted version is unchanged after the student keeps editing the project.
- [ ] A student cannot read instructor notes or assistant context through the app or the database.
- [ ] An adult rehearsal of week 1 finds no blocking navigation or comprehension problems.
- [ ] Adding or editing a lesson needs only a Markdown change and the sync script.

### Phase 5: Instructor experience (4 to 6 days)

Goal: the instructor can run a session and understand every student's current work from one place.

Build:
- Overview: current lesson, who is active, recent projects, build failures, limit hits, open safety items.
- Roster with status, consent state, lesson progress, last activity. Actions: open or close a lesson, reset passphrase, pause or resume a student.
- Student detail: projects, live preview (same component as the student), version history, submissions.
- Conversation review with a short notice that access is logged, and an `audit_log` entry for each view of a student's messages.
- Feedback on a specific submitted version, mark complete, return for revision.
- Safety alerts list with review status and notes; usage view against the daily limit.
- Polling refresh every 15 to 30 seconds. No screen sharing or remote control.

Done when:
- [ ] The instructor finds every student's current project and lesson state without developer tools.
- [ ] Feedback attaches to the correct submitted version, and a returned submission reopens for the student.
- [ ] Every conversation view is logged, and the instructor can see only their own classroom (tested).
- [ ] During a rehearsal the instructor spots a failed build, a limit hit and a flagged message and responds to each.
- [ ] The family-facing notice describes exactly what this screen shows.

### Phase 6: Pilot readiness (5 to 7 days, plus external review time)

Goal: a complete simulated workshop runs safely, and everything the vault lists as required before a child account is in place.

Build and run:
- Owner-run scripts (not UI): export one student's data, delete one student's data (including messages, versions and the auth user), and a scheduled retention job. Test them against staging with fake data. Use them to handle guardian access and deletion requests.
- Load test above the planned cohort size (for example 20 simultaneous students) and failure tests: provider outage, slow responses, dropped network, session expiry mid-build.
- Full security pass: cross-student and cross-classroom negative tests over the database, the API and the preview; the malicious-code and prompt-injection sets; secrets review (nothing sensitive in the browser bundle or logs).
- Safety exercises with the written policy: what gets blocked, what alerts the instructor, what escalates, how the family is told, who is called.
- Monitoring and cost alerts, incident runbook, rollback steps, emergency stop drill, support contact path for families.
- Weeks 1 to 6 content complete, instructor runbook, and an adult-only simulation of a full 90-minute session on the real devices, browser and network.
- Final provider and vendor check: configuration, retention mode, subprocessor list and data flows match what the notice says.

Done when:
- [ ] All critical security and privacy tests pass, with recorded evidence.
- [ ] No open critical or high safety issue.
- [ ] A simulated session finishes within its timebox with the planned staffing.
- [ ] The last good project state survives every tested failure.
- [ ] A guardian export and deletion request has been completed end to end in staging.
- [ ] Notices, consent text, contact path and withdrawal work, and counsel has signed off (D2, D7).
- [ ] Named owners have signed off product, curriculum, safety, privacy and operations. Passing tests does not replace legal and provider approval.

Until this checklist is complete, no real child account is created.

### Phase 7: Live pilot and iteration (six weeks)

Goal: learn whether students gain real creative agency and whether the instructor can deliver the program.

- Run the six weekly sessions. Record observations: where students get stuck, what the assistant misunderstands, confusing states, instructor workload.
- Watch build success, latency, safety events, access problems and cost weekly.
- Change content and product only between sessions, with a short change log.
- Collect student, instructor and guardian feedback. Complete the disclosed retention or deletion process afterward.

Exit: students finish with a capstone, results are compared with the success criteria in the vault's Curriculum and Pilot note, every incident has a written resolution, and the keep, change, defer or stop list for a second cohort exists.

## 9. Why this order

- The spike comes before the schema because the version format, file limits and message shape come from what the generation loop really needs, and because it is the biggest feasibility and cost risk. If it fails, nothing else should be built.
- Accounts and consent come before the production Studio because Studio rules (who owns a project, who may call the model, daily limits) depend on identity and status.
- The moderation pipeline, safety events, usage limit and kill switch are built inside the Studio phase, not later, because the model is talking to children from the first production message.
- Curriculum comes after the Studio because lessons attach to projects, starter projects and the assistant context.
- The instructor experience comes after both because it only reads what they produce. Its tables (`audit_log`, `safety_events`) exist from Phase 2 so there is no late schema change.
- Seed data, retention fields and consent versions are in Phase 2 so later phases never stop to add them.
- Hardening and the readiness gate are last, but the negative tests start in Phase 2 and grow with each phase, so Phase 6 is a confirmation, not a first look.

## 10. Explicitly deferred

Public registration, public publishing and galleries, social features, multiple organizations and districts, a parent dashboard or full learning management system, visual curriculum authoring, collaborative editing or remix, a full code editor, terminal or package manager, server-side student code, arbitrary databases or deployments, native apps, multiple student-selectable models, certificates, gamification, subscriptions and billing, image or sound uploads, realtime instructor updates, and a Spanish app UI unless D3 says otherwise.

## 11. Main risks and where each is handled

- Consent or notices that families cannot understand or that counsel rejects: D1, D3, D7 and the Phase 2 and 6 gates.
- Spanish and EU data protection requirements not yet reviewed: F3, Phase 0 decisions, Phase 6 sign-off.
- Cross-student access: RLS tests from Phase 2 on, repeated in Phases 3, 5 and 6.
- Harmful or manipulative assistant output: moderation and policy in Phase 3, exercises in Phase 6.
- Preview misbehavior: F9, malicious-code tests in Phases 1, 3 and 6.
- Lost work: candidate then confirmed versions, append-only history, recovery tests in Phases 3 and 6.
- Provider ineligible or terms change: D4, plus the `ModelProvider` interface.
- Cost: measured in Phase 1, capped per student per day, with a kill switch, alerts in Phase 6.
- The plan getting bigger: any new item must replace something or wait for the second cohort.
