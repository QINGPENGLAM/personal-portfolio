# TODO

## 2026-12-11 · Dreamweaver P3 Gold

- [x] Add a Dreamweaver case study with gameplay screenshots and a platform selection link for P3 Gold.

## Release review

- Review and action the ordered findings in `docs/PUBLIC_PROJECT_CODEBASE_AUDIT_2026-08-11.md`
- Resolve the Priority 0 audit findings: public evidence boundary for the Montage repository, `myOwnRedis` rehash correctness, empty/duplicate repositories, Calculator percent behavior, and n8n runtime artifacts
- Review Phase 10 using `docs/PRODUCTION_CHECKLIST.md`, including archive filters, live links, 404 states, evidence-dashboard counts, chart labels, mobile layout, and interpretation copy
- Recheck the 2026-08-16 repository and live-deployment snapshot before a future release if repository visibility, Pages configuration, descriptions, languages, or activity has changed; update the Experience and Skills evidence panels from the same snapshot
- Recheck the 2 unavailable Pages candidates before changing their unlinked status: `project-0009-montage-product-video-generator` and `AI-Town`
- For future pushes, wait for the gated GitHub Pages workflow and verify the deployed title, routes, social image, and subpath assets directly after release
- Decide whether to deploy the supplied contact worker and configure an email provider
- Decide whether an external privacy-conscious analytics collector is needed; local mode sends nothing
- Replace project placeholders only when approved screenshots, repository links, or live URLs are available

## Deferred production services

- Contact Worker hosting, KV binding, email provider credentials, and delivery verification
- Optional privacy-conscious analytics collector and endpoint verification

## Zelda portfolio entry

- [x] Add a dedicated Zelda page and matching project card using existing components.
- [x] Include all supplied contributions and technologies; exclude Unity source links.
- [x] Replace `GAME_DOWNLOAD_URL` with the verified public v1.0 playable ZIP asset URL.
- [x] Replace the labeled image placeholder with both user-supplied gameplay screenshots.
- [ ] Publish and verify the final portfolio and download; add its link to DESIGN.txt and share in the course exhibition channel.


## P2 Gold portfolio entry — 2026-10-16
- [x] Locate Unity P2 project and inspect P1 data/card/page/download patterns.
- [x] Inspect Builds/P2Build.zip: MacBuild.app and WindowBuild are present; no Assets, Packages, ProjectSettings path segments or .cs files found in the archive inventory.
- [x] Obtain approval of the bounded in-chat design before editing product code.
- [x] Add matching P2 card/page with mechanics, contributions, Unity/C#, and controls using existing components.
- [x] Add both supplied screenshots and activate the public P2Build.zip release asset URL (HTTP 200).
- [x] Run applicable build, lint, unit and route/mobile checks; preserve P1 entry and release URL.
- [ ] Verify current Windows moving-and-shooting behavior separately; archive inspection is not runtime testing.

- [x] Publish the updated portfolio and verify its deployed P2 page, both images, download destination, mobile layout, and retained P1 page.

- [x] Add the requested Explore P1 Gold footer card to P2 and verify navigation across desktop/mobile browsers.
- [x] Verify the updated P2-to-P1 footer link after deployment.


## Resume update — 2026-10-24
- [x] Replace the public resume PDF with the user-supplied newest version.
- [x] Verify byte equality and confirm existing preview/download references resolve to the same asset path.
- [ ] Publish the updated resume through the existing release workflow when requested.


## SELENE homepage preview — 2026-10-24
- [x] Discard the task-owned Monsoon reconstruction, code, assets and dependencies.
- [x] Integrate the supplied lunar layers and scroll choreography into the existing portfolio homepage.
- [x] Preserve actual profile, project content, resume and 3D world routes.
- [x] Check 390/768/1280/1920 widths, image loading, navigation, skip-to-portfolio and theme contrast.
- [x] Run unit tests, lint, production build and unchanged performance budgets; independent source review.
- [ ] User visual review of the local SELENE preview; no commit or deployment requested.


### SELENE deck follow-up — 2026-10-24
- [x] Add the scrolling project deck with actual project data, existing imagery and case-study links.
- [x] Make Explore My 3D World visible in the opening and persist in the home navigation.
- [x] Verify centered focus, neighboring-card clicks, keyboard navigation and compact phone layout.
- [x] Preserve static grid fallback and all original performance budgets.
- [ ] User visual review of the updated local preview.


### Deck correction — 2026-10-24
- [x] Replace the vertical pinned-scroll deck with direct horizontal scrolling and previous/next buttons.
- [x] Remove the lower duplicate project-card grid.
- [x] Verify horizontal arrows/scrolling, keyboard focus, responsive widths and retained recruiter details.


### Four-point usability correction — 2026-10-24
- [x] Make Quick Portfolio View a direct jump past the cinematic intro, with destination focus.
- [x] Apply a consistent font hierarchy across the portfolio UI.
- [x] Replace the mixed purple/teal UI palette with the lunar palette.
- [x] Increase world and all-projects action prominence.
- [x] Verify desktop/mobile quick jump and actual project-page navigation, tests/lint/build/budgets.


### 2026-10-24 — Cosmic background polish
Implemented the requested space atmosphere: fixed decorative star field with soft edge nebulae, gentle opacity twinkling, and star accents on dark buttons. Background is noninteractive and hidden from assistive technology; reduced motion keeps stars static. The project reel exposes the shared background. No dependencies or content changes.


2026-10-24 cosmic intensity revision: increased edge nebula opacity and spread, star brightness/size/density, and minimum twinkle visibility after user found the first pass too subtle. Production build/TypeScript passed; browser screenshot verified stronger atmosphere with readable content. Reflection: decorative contrast must be assessed against the actual dark surface; the initial effect was too restrained.


## HRS case-study draft — 2026-10-25
- [x] Build problem, interactive top-down workflow and Database/Cloud decision columns.
- [x] Add the planned AI placeholder and Projects entry link.
- [x] Verify static build, tests, lint, performance and responsive disclosure behavior.
- [ ] Refine interview wording and personal ownership with user feedback; subsequent presentation sections remain deferred.


## HRS node popups — 2026-10-25
User requested popups instead of inline dropdowns. Supersedes the native disclosure design: workflow, database and cloud nodes now open labeled native modal dialogs with a dimmed/blurred backdrop. Close button, Escape and outside-click dismiss; background scroll is locked and restored; focus stays within the popup and returns to the originating node. Small screens constrain popup height with internal scrolling and a sticky close bar. Original explanations remain available in a no-JavaScript fallback. Node layout does not expand.


## HRS motion and branch clarity — 2026-10-25
Added a 260ms fade/lift/scale popup entrance and 170ms exit, with matching backdrop fades. Close button, Escape and outside-click use the same delayed close path; modality/scroll lock remain until close. A 250ms fallback handles interrupted exit animations, timers are cleaned up, and reduced motion closes immediately without CSS animations. Larger outlined Yes/No pills now sit directly on stronger directional rails. Desktop branch spacing increased; mobile branch labels use a wider rail.

## Publication checkpoint — 2026-10-25
- [x] Verify existing homepage/HRS changes before the requested push.
- [ ] Resolve the eight Chromium color-contrast accessibility failures; deployment gate may block release.
- [x] Implement the approved skills evidence improvements after the current-change push.

## Skills evidence verification — 2026-10-25
- [x] Verify languages for all 39 archived repositories, seven manifests and three public Unity gameplay scripts.
- [x] Add missing TypeScript/Next.js/Unity skills and sourced case-study, repository and role connections.
- [x] Add connection counts, skill search, source filters and usable pointer/keyboard/touch navigation.
- [x] Verify 62 unit tests, lint, production build/TypeScript and all five budgets.
- [x] Verify 31 existing critical-flow checks and 10 final skills checks across Chromium, Firefox and mobile Chrome (13 total intentional skips).
- [x] Verify scoped explorer accessibility in light and dark themes; visually inspect desktop and mobile.
- [ ] Review and authorize publication of the new skills work if desired.
- [ ] Resolve the previously recorded site-wide contrast failures separately; scoped explorer checks now pass.


## HRS interview content revision — 2026-10-25
Updated the problem/ownership copy using the user’s account: research-institute staff spent30–60 minutes daily opening Scholar/WoS alerts, copying details and checking multiple criteria; the user designed and built the Python automation. This is a user-reported baseline, not measured time saved. Replaced checkpoint/pagination jargon with saved PostgreSQL message IDs/status and100-ID result batches using nextPageToken. Explained From-address routing, Beautiful Soup4+lxml/urllib.parse/regex parsing, ordered DOI/WoS/URL/title deduplication and distinct email-versus-paper recovery state. Removed the requested backfill, source-quality and dated-local-guard lines. The PubMed-unmatched branch now opens AI check, explicitly planned until connected.


## HRS homepage card — 2026-10-26

- [x] Add clickable homepage HRS project card and concept illustration, preserving existing projects and HRS content.
- [x] Verify homepage/HRS tests (8 passed), scoped ESLint, TypeScript, SVG XML and route/image references.
- [ ] Publish only if the user requests it.


## Interview About Me — 2026-10-26

- [x] Add photo-left/copy-right About Me section above projects using the supplied script and exact portrait.
- [x] Check desktop/mobile placement, portrait load, no overflow, project anchor and HRS navigation.
- [x] Fix scoped day-theme contrast; scoped WCAG checks pass in day/night.
- [x] Existing focused tests12 passed; scoped lint and TypeScript passed.
- [ ] Publish only on explicit request.


## Circular portrait — 2026-10-26

User requested a circle photo frame. Changed only AboutMe imageFrame to a square aspect ratio and50% border radius; original image and content preserved. Applies on desktop and mobile. CSS-only reversible change; browser geometry verification recorded in this task. No commit/push/deploy. Reflection:no new reusable rule.


## Company-neutral homepage copy — 2026-10-26

User clarified that the public homepage must address recruiters from any company. Replaced the Intuit-specific motivation in AboutMe with a general commitment to simplifying complex tasks, understanding user needs, clear experiences and reliable systems. Retained USAA as actual past experience. Earlier interview-specific homepage wording is superseded. Copy-only change; no layout, commit, push or deployment changes. Reflection:keep target-company motivation in interview materials rather than a general public portfolio.


## Compact HRS workflow — 2026-10-26

- [x] Tighten workflow nodes/connectors/branch spacing, retaining all explanations.
- [x] Verify approximately35% shorter desktop chart, mobile no overflow, popup interaction and5 existing HRS tests.


## Homepage IA timeline — 2026-10-26
- [x] Add user-supplied ENG 101 and SI 539 roles with supplied dates and general professional teaching-support descriptions.
- [x] Add straight vertical homepage line, nodes, branches, and accessible expandable role entries.
- [x] Preserve existing roles and keep shared experience page and dated index valid.
- [x] Verify 65 unit tests, four desktop/mobile browser checks including no-JavaScript expansion, lint, TypeScript, and production build.
- [ ] Resolve total static-export size budget before release; current export 12,624 KiB exceeds 11,719 KiB.

- [x] Center the desktop experience rail and alternate cards on its two sides; retain readable mobile layout.

- [x] Let alternating timeline cards size to content within a readable maximum width instead of stretching across each side.

- [x] Replace homepage inline role expansion with HRS-style popups, retaining centered alternating cards and a no-JavaScript full-role link.

- [x] Move Contact from header menus to the homepage after skills and education; keep the direct contact route available.

- [x] Animate Quick Portfolio View within the current homepage, with reduced-motion and keyboard-focus support.

- [x] Remove the visible local-demo delivery-mode line from both shared contact forms.

- [x] Connect the supplied Web3Forms public access key to both shared contact forms.
- [ ] After publication, submit a real message and confirm inbox delivery.

- [x] Clearly mark Name, Email and Message as required, keep Company optional, and verify malformed emails never reach the provider.

- [x] Disable Submit until all required contact fields are valid; re-disable on invalid edits or successful form reset.

- [x] Show a red inline email-format warning while invalid text is entered, and clear it when corrected.

- [x] Audit .gitignore; protect local env/Worker secrets and generated artifacts; stage removal of tracked .DS_Store files while preserving local copies.


## Light-theme contrast — 2026-10-27
- [x] Correct light-theme accents, secondary text, surfaces, borders and project-card opacity.
- [x] Verify 15 routes and interactive contact/role/HRS states on desktop and mobile (32 contrast checks).
- [ ] Resolve the existing total static-export budget before release (12,630 KiB / 11,719 KiB).

- [x] Fix the carousel progress-bar null-reference crash with callback lifecycle guards and a late-resize regression.


## Shared queue before AI — 2026-10-27

- [x] Correct PubMed-unmatched routing into shared queue before optional AI and CSV/Sheet output.
- [x] Validate source order, branch continuation, both active statuses,8 tests,lint/TypeScript and desktop/mobile browser checks.


## Candidate metadata label — 2026-10-27

- [x] Clarify metadata preparation versus later AI text-evidence preparation; retain compact layout.


## Intended required AI stage — 2026-10-27

- [x] Chart-only required AI stage with explicit incomplete/manual-review export and clear implementation boundary.
- [x]8 tests,scoped lint/TypeScript and desktop/mobile browser checks pass.
- [ ] Future runtime enforcement of this policy/exact label is separate work; not authorized by this chart-only request.


## Pages repair — 2026-10-27

- [x] Diagnose actual failed Actions run and reproduce both static budget failures.
- [x] Optimize image/lazy-load local guide data without raising budgets.
- [x] Repair verified cross-browser initialization/focus/scroll issues; all71 units,lint,TypeScript,build,5 budgets,182 core checks+1 world check pass (42 intentional skips).
- [ ] User reviews,commits and pushes repair through GitHub Desktop.
- [ ] Verify subsequent GitHub Actions deployment and live site; not yet performed.


## Queue-label typography — 2026-10-27

- [x] Match both shared-queue labels to surrounding caption fonts; browser confirmed12px Manrope.
- [x] Verify metadata preparation and AI text-extraction responsibilities against pipeline source.


## Combined metadata/queue — 2026-10-27

- [x] Combine diagram nodes,retain popup detail andverify browser,5 tests,lint andTypeScript.


## AI popup copy trim — 2026-10-27

Removed the exact user-selected required-stage/opt-in/cloud-status passage from the AI popup. Separate implementation note below the chart remains. Updated wording assertions;5 HRS tests pass. No behavior or deployment change. Reflection:no new rule.


## AI-assisted development/evaluation — 2026-10-27

- [x] Keep first-stage ChatGPT/Codex content and replace old harness/WoS examples with a clearly labeled Evaluation stage.
- [x] Verify71 units,lint/TypeScript,build/budgets and desktop/mobile rendering.
- [ ] General automated review-workflow implementation remains future work in HRS project notes.


## Results and reflections — 2026-10-27

- [x] Refocus on user-stated AI-structuring lessons,cloud complexity and next-time planning;retain real results/boundaries.
- [x] Verify71 units,lint/TypeScript,build/budgets and desktop/mobile layout.


## Engineering considerations — 2026-10-28

- [x] Add six what-if scenarios using existing HRS cards/dialogs and chapter navigation.
- [x] Verify unit tests, lint, production build, budgets and desktop/mobile dialog behavior.

- [x] Restore five main chapters; move concerns after Results as an optional section.

- [x] Remove the selected workflow footer and update its presentation assertion (2026-10-29).

- [x] Align cloud section order with the supplied script and place tradeoffs last (2026-10-29).

- [x] Remove the selected dated cloud footer (2026-10-29).

- [x] Remove the selected AI-assisted reference sentence (2026-10-29).

- [x] Keep tradeoffs inside the existing database/cloud columns (2026-10-29).

- [x] Remove the selected cloud-validation sentence from Results (2026-10-29).

- [x] Remove the selected Results footer (2026-10-29).


## Code cleanup — 2026-11-01

- [x] Audit imports/references before removing dead code and duplicate exports.
- [x] Remove retired root site code and unused app code/styles; preserve original media.
- [x] Pass lint, TypeScript, all 71 unit tests, Pages-base-path build, and size budgets.
- [x] Complete read-only code review; no actionable issues found.
- [x] Finish desktop/mobile browser checks: Chromium 53 passed/3 configured skips; focused desktop/mobile run 17 passed/7 configured skips.


## Ignore rules and audio review — 2026-11-01
- [x] Verify existing exclusions and absence of tracked files matching ignore rules.
- [x] Ignore local editor/agent/cloud state, swap files, and desktop metadata.
- [x] Explain legacy image/ assets and project notes before changing tracking.
- [x] Confirm the sound toggle generates a beep and explain that no background track exists.
- [x] User chose: ignore legacy image/ originals and keep project notes tracked.


## Reuse legacy project images — 2026-11-01
- [x] Ignore /image/ and untrack its 65 originals without deleting local files.
- [x] Preserve project notes in Git and verify originals byte-for-byte.
- [x] Inspect legacy raster images and corroborate seven repository mappings.
- [x] Prepare a concrete archive-card image design for scope confirmation.
- [x] User approved updating the current portfolio archive cards.
- [x] Add seven image previews and pass 74 unit tests, lint/TypeScript/build/budgets, three browser engines and desktop/mobile axe/layout checks.


## Selected background music — 2026-11-01
- [x] Locate the supplied Downloads MP3 and verify official track/license details.
- [x] Copy it unchanged and add click-to-load loop/pause/volume controls.
- [x] Handle failed/canceled starts and preserve playback across client routes.
- [x] Keep core/JS/CSS limits; bound the exact optional music asset and full export.
- [x] Verify 77 unit tests, build, 12 cross-browser music cases, and desktop/mobile axe/layout.


## Music defaults and fading controls — 2026-11-01
- [x] Remove the visible track link; retain licensing/provenance file.
- [x] Fade controls after3 seconds and retain hover/focus/touch access.
- [x] Attempt default playback, fall back to an eligible user interaction, respect manual pause.
- [x] Pass77 unit tests and24 browser cases plus lint/types/build/budgets and desktop/mobile axe/layout.


## Pages CI repair — 2026-11-01
- [x] Inspect run41308626525 logs and identify all seven browser failures.
- [x] Reproduce network-idle timeout and Linux Firefox native audio-sink failure.
- [x] Fix CI audio setup, guide readiness and volume/control browser assertions.
- [x] Pass lint, TypeScript,77 unit tests, production build and budgets; read-only review.
- [x] Complete final Linux four-browser coverage in batches:218 distinct passes/42 configured skips, plus1 fresh-world pass; no retries on final batches.
- [x] User pushed repair through GitHub Desktop; subsequent Actions runs41315241976 and41358531180 completed quality/deploy successfully.

## Optional portfolio RAG — 2026-11-01
- [x] Approve free-only OpenRouter + independent Worker + public lexical retrieval design.
- [x] Implement bilingual/project aliases, bounded public corpus and proposed labels.
- [x] Implement strict request/output/citation validation and persistent atomic quotas.
- [x] Integrate existing widget, short follow-ups, source links, disclosure, cancellation and local fallback.
- [x] Verify unit tests, types/lint/build/budgets, configured desktop/mobile mocked browser flows and local SQLite concurrency/restart behavior.
- [x] Complete independent read-only review and regressions for both P2 findings.
- [x] User privately configured the OpenRouter key and Cloudflare secrets; user confirmed Workers Free.
- [x] User privately checked free-request allowance: used0/limit50/remaining50 before latest evaluation.
- [ ] Complete provider availability/precise rate-limit diagnosis without purchasing credits or relaxing privacy.
- [x] Deploy Worker and prepare the real frontend endpoint plus mocked release-browser gate in Pages workflow.
- [x] Verify one real source-linked English answer against public HRS data (PostgreSQL17/Cloud SQL).
- [ ] Complete Chinese follow-up/proposed-status/adversarial live evaluation when free service is available; setup samples span a natural UTC rollover:12 agent attempts,2 English successes; Chinese quality remains unverified. Retain labeled local fallback.
- [x] User pushed RAG commit0cf9508 through GitHub Desktop; Actions41358531180 succeeded and live assets contain the configured Worker URL.


## Reported online AI fallback — 2026-11-01
- [x] Verify current failure is upstream429, independently of site daily cap.
- [x] Distinguish daily/minute site quotas, provider throttling and timeout in UI; style notice separately.
- [x] Retrieve education for reported question and return expected graduation/explicit unknowns in local mode.
- [x] Pass107 unit tests,8 mocked desktop/mobile checks, lint/types/build/budgets.
- [x] Preserve quotas/privacy; verify pinned-free English success and record Chinese output/rate-limit failures honestly.
- [x] User explicitly chose to retain OpenRouter free models; Cloudflare Workers AI migration declined and not implemented.
- [ ] Publish the frontend fix/provider choice through user-authorized release and verify new live behavior.

## More local static questions — 2026-11-01
- [x] Expand common prompts5→25 and local answers for profile, education, resume, contact, named projects/roles, HRS and skill evidence.
- [x] Prioritize named subjects and fix Java/JavaScript plus API/capital and intern/internet matching boundaries.
- [x] Keep unsupported personal facts unavailable and HRS AI explicitly proposed.
- [x] Bound prompt-list scrolling, preserve mobile input and allow reopening questions after an answer.
- [x] Pass131 units, lint/types/build/budgets and14 desktop/mobile browser cases (local6, configured mocked8); no real AI calls.
- [ ] User publishes local questionnaire/fallback improvements through GitHub Desktop; verify the resulting release.

## Animated guide reply — 2026-11-01
- [x] Add short animated-dot preparation and progressive complete-word chunks.
- [x] Preserve source text/Unicode and local/AI labels; defer source links until completion.
- [x] Cleanly cancel/unmount, respect reduced motion, and follow output without overriding manual scrolling.
- [x] Pass135 units,20 desktop/mobile browser cases, lint/types/build and all existing budgets; no real AI calls.
- [ ] User publishes the presentation change through GitHub Desktop if desired.

## Chat panel opening/closing — 2026-11-01
- [x] Add opening/exit fade, slide and subtle scale matching the existing panel style.
- [x] Retain exit DOM inertly until completion, with watchdog cleanup and repeated-Escape guard.
- [x] Preserve draft/reopen, focus return, reply presentation and reduced-motion behavior.
- [x] Pass135 units,32 targeted browser cases, lint/types/build and unchanged budgets; no live model calls.
- [ ] User publishes chat motion changes through GitHub Desktop if desired.

## CI cancellation timing — 2026-11-02
- [x] Identify WebKit Cancel click racing a short completed reply in Actions41446783024.
- [x] Wait for panel entrance and freeze preparation with Playwright clock; advance clock for fresh answer.
- [x] Pass12 four-browser presentation tests, lint and types.
- [x] Start failed-job rerun (attempt2) on existing pushed commit.
- [ ] Publish local test stabilization through GitHub Desktop and verify release result.


## Accessibility cleanup — 2026-11-11
- [x] Rebuild the current checkout and reproduce axe failures before product edits.
- [x] Fix carousel/status-text contrast, unsupported visual labeling and chat landmarks.
- [x] Expand axe coverage beyond serious WCAG-only findings to all default rules.
- [x] Verify 70 desktop/mobile browser cases, 135 units, lint/types/build and budgets.
- [ ] If the original 67 findings persist, compare the exact URL, state and expanded node selectors with the current build.


## Hackathon 2 source publication — 2026-11-11
- [x] Inspect the actual private-course implementation and verification boundaries.
- [x] Copy only application source/tests/config/scripts into fresh public history.
- [x] Exclude staff materials, private history, internal logs and runtime/credentials.
- [x] Verify 303 backend tests, 3 frontend tests, Ruff/build and 24 simulated browser cases.
- [x] Publish and verify the separate PUBLIC repository and matching remote commit.
- [x] Add project, real simulated-UI screenshot, case study and dated timeline milestone.
- [x] Verify portfolio unit tests, route/mobile navigation and four theme/layout axe scans.
- [ ] Publish portfolio changes when requested, including a deliberate review of the pending accessibility cleanup.


## Compact intro controls — 2026-11-11
- [x] Reduce both opening choices further after user feedback; keep 44px tap targets.


## Skills CI correction — 2026-11-11
- [x] Reproduce the failed keyboard fixture and verify the corrected order in all four browsers.
- [ ] Push the fixture correction and verify a fresh Actions/deployment run.


## Course project case studies — 2026-11-13
- [x] Inspect Hackathon 1 requirements/design/runtime and Agentic tutorial/project2 sources; classify both as course-based.
- [x] Add approved English cards/pages at /projects/taskr-ai-planner/ and /projects/where-on-the-map/ without copying source or linking repositories.
- [x] Verify unit tests, lint, types, build, export budgets, desktop/mobile accessibility and homepage/index navigation.
- [ ] Publish portfolio changes when requested; these additions remain local.


## Public content cleanup — 2026-11-17
- [x] Review public source/content and assistant paths for owner-facing planning notes.
- [x] Move removed text into docs/INTERNAL_CONTENT_REVIEW_2026-11-17.md.
- [x] Verify tests, lint/types, production export, budgets and exclusion of review notes.

- [x] 2026-11-17: Default background music off; verify explicit playback and desktop/mobile music flows.

- [x] Restore owner-selected category 3: six HRS engineering scenarios.

- [x] Match chat Cancel request styling to existing chat buttons and verify desktop/mobile cancellation.

- [x] Repair stale HRS browser expectation from run 44098091338; verify locally.
- [x] Confirm CI repair run 44103060320 completed quality and deploy successfully.
- [x] Owner approved story-bank chat design; implemented grouped local choices and six curated public stories.

- [x] Push grouped story feature; run 44105142116 quality/deploy and live desktop/mobile checks passed.

- [x] Fix and reproduce the stale homepage assertion from Pages run 50689312224.
