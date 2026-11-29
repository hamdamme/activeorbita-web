# Active Orbit Website Roadmap

Completion reflects the tracked refresh scope, not all future development.

## Project Overview

| Item | Details |
| --- | --- |
| Purpose | Wholesale product discovery and quote inquiries |
| Objectives | Apply the approved visual direction and improve product-photo clarity |
| In scope | Homepage, neutral styling, product photos, catalog browsing, product cards and quote selection |
| Out of scope | Hosting migration, paid services, checkout, inventory claims |
| Last updated | 2026-11-29 |

Existing accomplishments include the product catalog, quote basket, contact form, company logo and favicon. This plan preserves those features.

## Project Phases and Task Tracking

### Phase 1: Homepage and photography — Completed

- [x] Apply the approved product-photo hero, brand accents and visual category navigation — Completed.
- [x] Compare featured image sources and integrate verified resolution improvements with source records — Completed.
- [x] Verify responsive layout, links, lint and production build — Completed. Desktop and 390px mobile checks passed, including menu and category navigation; scoped lint, all 12 existing tests, and production build passed.

### Phase 2: Release — Completed

- [x] Review and merge the feature pull request, then verify production deployment — Completed. PR #1 merged; production homepage and all three replacement images verified.

### Phase 3: Neutral professional styling — Completed

- [x] Replace blue interface accents and tinted backgrounds with a neutral palette; verify desktop/mobile layout, lint and build — Completed. White backgrounds, charcoal controls, neutral borders, and preserved logo.
- [x] Merge and verify production delivery of the neutral styling — Completed. PR #2 merged and production verified.

### Phase 4: Catalog and product cards — In Progress

- [x] Bring category choices above products and make secondary filters compact and category-aware — Completed.
- [x] Standardize product cards with direct quote-list actions and explicit package selection — Completed.
- [x] Verify filtering, quote contents, responsive layout, lint and build; publish a reviewable pull request — Completed. PR #3 is open for review. All 14 tests, scoped lint and production build passed. Browser checks confirmed category resets, pagination, empty results, required package selection, quote contents and mobile layout.
- [ ] Owner review, merge and authorized production delivery — Planned.

### Phase 5: Policies and business location — In Progress

- [x] Add privacy, cookie and site-terms pages grounded in current website behavior — Completed.
- [x] Add business address, square optional Google Map, footer links and form privacy notice — Completed.
- [x] Verify policy navigation, map behavior, mobile layout, lint and build; update the review request — Completed. All 14 tests, scoped lint and production build passed. Browser checks confirmed policy navigation, map load/unload, square dimensions and mobile fit. Included in PR #3.
- [ ] Owner confirms business practices and policy wording before authorized production release — Planned.

## Progress Summary

12/14 tasks (86%); phase 5/5; 3 completed phases; 2 phases remaining.
Estimated remaining development: ~1 session, plus owner review. Catalog improvements are authorized; production release awaits approval.

## Scope Evolution

The policy and location follow-up adds four tasks. The public address is provided by the owner. Policies describe the actual website implementation; retention practices and legal wording need owner confirmation before publication. No paid services or sales-policy commitments are introduced.


The catalog follow-up adds four tasks: category-first navigation, consistent cards, direct quote selection, and verification/release. Completed homepage and neutral-palette work remains preserved.

The neutral styling follow-up replaces interface blue with white, charcoal and subtle gray while retaining the logo and product imagery. The original homepage refresh remains completed. Image work prioritizes featured items: Everest diesel oil, brake drums and radiators have higher-resolution originals; Crest's source provides no extra resolution, and Mobil's source download returns HTTP 403.

## Dependencies and Remaining Work

Responsive and build verification passed. The owner reviews and merges pull requests and authorizes production deployment. Future exact-package photos depend on accessible manufacturer assets or supplier photography; representative-photo labels remain in place.

## Next Milestone

Owner review of PR #3, including the catalog refresh, policies and business location; confirm policy wording and authorize production delivery.
