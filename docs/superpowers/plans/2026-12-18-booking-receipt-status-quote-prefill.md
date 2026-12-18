# Booking form loading, request status link and flash quote prefill

The owner's approved scope ("Blank Tattoo booking improvements"), with the design decisions it left open. Historical once merged: current behavior is in the area docs.

## Global constraints

- Tenant isolation, RLS and the public API's `no-store` rules hold for every new read. No staff note, contact detail, price or client's free text (idea, notes) in the status answer.
- The status token is only ever in a URL fragment and the `X-Inquiry-Token` header: never a path, a query string, storage or a log.
- Manual quote issuance, deposit rules and quote revisions do not change.
- No live payments and no real client messages. Production QA waits for a deploy.

## Decisions

1. **Loading.** The server's HTML holds a loading line and, always, the chat links. Three failures are covered: no JavaScript (a `<noscript>` line replaces the loading one), the page's own script never arriving (CSS alone reveals "Taking too long?" with Retry after 10 s, no script needed) and the form's chunk failing (an alert with Retry). Retry is a plain link to the same `/book` address, query included, so the flash design, artist and piece survive, a new deploy's chunk names are picked up, and it works without JavaScript. Nothing was typed yet, so a reload loses nothing.
2. **Status link.** `inquiry_links`, one row per inquiry made in the intake's transaction: a random 256-bit token returned once in `InquiryReceipt.statusToken`, only its SHA-256 stored, 12 months. No nonce and no APP_KEY derivation: nobody needs to show the link again, so there is nothing to rebuild. Dead when expired, or when the inquiry is deleted or anonymised.
3. **Status read.** `GET /api/v1/tenants/{tenant}/inquiry-status` with `X-Inquiry-Token`. Answers `reference`, `submittedAt`, `artistName`, `preferredDates`, `state` and `nextSession`. Every dead link is the same 404. Rate-limited per address and per token.
4. **States.** `received` (new), `reviewing`, `quoted`, `deposit_pending`, `on_hold`, `booked`, `in_progress`, `healing`, `completed`, and one `closed` for a declined inquiry and a declined or cancelled project, so the page never says which staff decision closed it.
5. **Session.** A tattoo or touch-up session shows only from `booked` on: before that it is tentative. A consultation shows as soon as it is scheduled, held requests included (a hold cancels no session). A closed request shows none.
6. **Page.** `/request-status#<token>`, the deposit page's shell, headers and frame. The fragment stays in the address bar, unlike the review page's, because the client has to be able to save the page.
7. **Quote prefill.** `inquiries.flash_price` (paisa, null without a listed price) is copied from the design row the intake holds locked. The inquiry guard trigger freezes it. The first quote's form starts from it, says where it came from, and stays editable. Older requests have none and start blank: the price at the time is unknown.

## Task 1: Form loading

**Files:** `apps/storefront/src/intake/components/intake-mount.tsx`, `apps/storefront/src/studio/components/inquiry.tsx`, `apps/storefront/src/studio/copy.ts`, `apps/storefront/src/styles.css`, `apps/storefront/test/intake/section.test.ts`

- [ ] Failing tests: the server's HTML has the loading line, the noscript line, the delayed Retry to the same address and both chat links, for a general and a flash request; the failed view has an alert, Retry and the chat links.
- [ ] Implement, run `test/intake/section.test.ts`.

## Task 2: Flash quote prefill

**Files:** a migration, `intake_service.ts`, `projects_controller.ts`, `inertia/components/{projects.ts,quote_card.tsx}`, tests in `tests/functional/inquiries/intake_service.spec.ts` and `tests/functional/projects/project_page.spec.ts`

- [ ] Failing tests: the price is captured; a later listing edit changes nothing; unpriced and general requests hold null; the page's `form.startingPrice` is the captured price for the first quote only.
- [ ] Implement, run the two specs.

## Task 3: Status link and read on the platform

**Files:** `packages/types/openapi.yaml`, a migration, `app/modules/inquiries/{inquiry_links.ts,inquiry_status.ts,inquiry_status_limits.ts}`, a model, two services, a guard middleware, a controller, a transformer, `start/routes.ts`, `start/kernel.ts`, `config/cors.ts`, the isolation cases and the RLS catalog guard

- [ ] Failing tests: state and session rules (unit); the receipt's token opens the status; unknown, expired, anonymised and other-studio tokens are the 404; the answer's exact keys; `no-store`.
- [ ] Implement, codegen, run the focused specs.

## Task 4: SDK and React

**Files:** `packages/types/src/index.ts`, `packages/sdk/src/client.ts`, `packages/react/src/{queries,hooks}.ts` and their tests

- [ ] Failing tests: the token rides in the header, never the URL; the query is always stale and never retries a 4xx.
- [ ] Implement, run both packages' tests.

## Task 5: Receipt and status page

**Files:** `apps/storefront/src/booking/{copy.ts,components/booking-review.tsx}`, `intake-form.tsx`, new `src/request-status/` and `src/routes/request-status.tsx`, `src/studio/theme/html.ts`, `scripts/check-page.mjs`, tests

- [ ] Failing tests: the receipt's copyable reference, summary, next step, unconfirmed dates and status link; the page's states, milestones and session; the dead link; the guard against storage, logging and `#` links.
- [ ] Implement, regenerate routes, run the focused tests.

## Task 6: Docs and whole-branch checks

- [ ] Update the area docs, requirements, data model and SDK guide.
- [ ] Biome, typecheck, the packages' and storefront's tests, the platform's focused specs.
- [ ] Browser pass: slow load, blocked chunk, blocked page script, no JavaScript, Retry keeping the flash design, the receipt, the status link in a fresh session, a bad link.

## Review Focus

- A token or a private field leaking: the receipt, the status answer, logs, the page's HTML, a Referer.
- A status that says more than the studio told the client (a tentative session, a decline).
- The loading line stuck on screen with no way on, in any of the three failures.
- A prefilled price silently issued, or one that follows a later listing edit.
