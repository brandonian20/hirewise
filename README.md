# HireWise — IS 201 final project

Static four-page website. No build step, dependency installation, API keys or backend. Open `index.html` in a browser, or serve locally with `python3 -m http.server 8000` from this directory and visit `http://localhost:8000`. For GitHub Pages, upload the contents of this directory to a public repository and select the relevant branch and root in Settings > Pages.

## Integration
- Nica: HireWise identity, accessible assessment/intake, repeated-compute interaction and four-page organization.
- Elias: recruitment-specific variables, Philippine context, evidence metadata, seven original indicators, rule trace and ethical lens approach (adapted).
- Tim: modular engine/presentation separation, assessment quality, audit feasibility, interaction truth tables and testing approach (adapted rather than wholesale copied).
- New: CIA-related controls, two new indicators, additional conditional rules, animated symbolic pipeline, consequence transitions and causal explorer.

## Model
15 policy variables, 9 indicators, 36 direct rules, 11 interactions (10 pairwise, one three-variable). 1,889,568 combinations. Scores are illustrative indices, not applicant probabilities. Presets are deterministic multi-start coordinate searches, not global optima; the rights lens includes non-negotiable exclusions. Evidence and assumptions are documented in the rule explorer. Coefficients are illustrative and not empirically calibrated. The model does not represent actual hiring decisions. No real data is collected.

## QA
`node tests/model.test.cjs` — tests 10,000 seeded samples, all local interaction truth-table cells and six presets, checking bounds, trace arithmetic, rule reachability, citation keys, invalid input and no all-100 result in tested states. Not exhaustive global enumeration. Chromium DOM tests used inlined copies of all four pages because local URL navigation was blocked by the execution environment. Checked desktop and 390px width, controls, presets, reset, interaction activation, motion toggle, methodology filter and references; no page errors observed. Actual local/hosted navigation and external links still need verification.

## Evidence and release notes
- The 15 December 2026 source review and its scope are documented in EVIDENCE-REVIEW.md.
- Scores are hypothetical educational indices; independent expert calibration and complete full-text verification are not claimed.
- The public-facing pages contain no submission reminders. This archive does not include a presentation video or locally downloaded stock photographs; preserve any existing deployed media when updating the site.
- Published-site navigation and media availability were not verified in this packaging pass.

## Version 2 — guided experience and live sandbox
The simulator opens in guided mode with 15 unanswered decisions grouped into four themes. No score is revealed until the learner completes and reviews all decisions. The live sandbox retains immediate feedback and presets, with category-based controls; reference choices fill any unanswered fields when entering live mode. Changing a live policy or applying a preset adopts the resulting full configuration. Guided results compare with the reference policy. Choices are retained within the open page, not after reload. Pipeline cards display the actual active rule contributions by stage, with cross-stage interactions assigned to the latest involved stage; decorative looping motion has been removed. Finite reveal transitions, motion pause and reduced-motion preferences remain.

Version 2 browser checks (Chromium with inlined local sources due to URL restrictions): all 15 guided decisions, hidden results, review and editing, reveal, restart, live categories, policy changes, motion toggle, reset and 390px width; no page errors. Model tests still pass. Hosted navigation remains unverified.

## Version 3 — relatable examples and category navigation
Each guided decision includes a neutral, hypothetical everyday recruitment example below the options. Examples provide context without revealing scores or recommending an answer. Live sandbox categories now have Previous/Next category buttons at the end of the controls, with a category counter, preserved selections, and focus returned to the category controls. The last category has no Next button. The scoring model is unchanged.

Version 3 validation: 10,106 model cases passed; Chromium tests using inlined sources verified all 15 examples, guided flow, category navigation in both directions, boundary buttons, result reveal, reset, and 390px layout without page errors. Hosted navigation and academic source verification remain pending.

## Version 4 — pipeline motion and consequence disclosures
Pipeline stages now highlight when they enter the viewport instead of animating immediately off-screen. Replay stages repeats the finite highlights, and the motion control disables them (including respect for the OS reduced-motion preference). Stage cards have neutral backgrounds; colored contribution chips and labeled statuses distinguish positive, negative and mixed adjustments without assigning an overall ethical verdict to a stage. Consequence summaries now have a full-row hover/focus highlight and a rotating right-aligned chevron. The guided final review and explicit results reveal remain unchanged. Chromium tests using inlined local sources covered guided review/reveal, viewport-triggered animation, replay, pause/resume, hover, expand/collapse, returning to review, live categories, reduced motion and mobile width. The scoring engine is unchanged. Hosted navigation and source verification remain pending.

## Version 4.1 — guided option explanations
Replaces the separate real-life example panel with plain-language, applicant-centered descriptions beneath every selectable guided option. The descriptions clarify the policy without revealing scores or recommending an answer. No scoring, review or live sandbox changes.

## Version 4.2 — editorial refinement
Removed decorative eyebrow labels across the four pages, simplified headings and homepage sections, retained functional question numbering, and added two credited Pexels recruitment photographs as external URLs. Network access prevented bundling or verifying the image files in this environment; internet access is needed to display them. No scoring or simulation-flow changes.

## Version 5 — editorial photography and simulation features
Restores the V4.1 mixed sans-serif and italic Georgia homepage headline while retaining the V4.2 removal of decorative labels. Adds a manual, credited three-photo carousel with an editorial fallback. Pexels image files could not be downloaded or loaded in the restricted environment; external URLs need verification and local bundling before deployment. The applicant journey is a user-controlled four-stage SVG sequence with policy-dependent text and review/appeal visuals; it represents available procedures rather than applicant outcomes. Includes saved-policy comparison, a personalized index summary, and browser-local guided progress (no personal records or server storage). The methodology now contains a limited uniform ±20% coefficient sensitivity check. No scoring coefficients or core predicates were changed. Removed Mariel from the group roster and recorded Brandon's integration contribution based on his instructions; other final contributions remain to confirm. Browser testing used inlined source and a mocked localStorage object because real navigation/storage origin access was blocked. Verified guided flow, hidden results, journey navigation, policy saving and selection, live categories, mobile width and credits; no page errors observed. Real reload persistence, externally hosted images, full motion/keyboard testing, live deployment, source verification and presentation remain pending.

### V5.1
Recruitment pipeline is static; motion controls belong to the applicant journey. Ethical chain reactions are native expandable disclosures, with triggered rules first and open state preserved during recalculation. No scoring changes.

## V5.2 — Applicant-centered journey

The results now lead with three fictional applicant perspectives (Andrea, Miguel and Sofia). Each of four stages includes locally rendered SVG illustrations, fictional dialogue, policy-specific explanations, and an expandable list of actual active model rules. Contributions remain organization-wide indices, not personal scores; rules may appear at more than one stage. No individual hiring outcome is predicted. The journey supports manual controls, optional playback and reduced motion. The static recruitment pipeline, policy comparison, scoring engine and other pages remain in place. The V5.1 archive is the rollback baseline.

Validation: 10,106 model configurations and Chromium interaction checks for all 12 persona/stage views, guided reveal, rule disclosure, playback, live updates, mobile width and reduced motion passed. Browser checks used inlined sources, not hosted navigation. Academic evidence and remote homepage stock-image loading remain unverified.

## V5.3 — photographic applicant journey
Replaces SVG people/scenes with attributed Pexels photographs, policy-dependent overlay text and reduced-motion-aware transitions. Images prefer local JPEGs and fall back to Pexels URLs. Image downloads were blocked in the authoring environment; run `python3 download-photos.py` once on a network-enabled machine to cache the seven photographs locally. This is optional and is not a build step. Fictional names and circumstances are not claims about photographed people.


## V5.4 — Applicant profiles

- Optional **Meet the applicants** link on guided questions opens a native accessible dialog without exposing results. The same profiles are available in the results journey.
- Three fictional profiles describe education, experience, skills, career goals and relevant personal circumstances. These are narrative context only, not scoring inputs or required employer data.
- Each journey stage now adds applicant-specific context to its policy explanations. The model, rule effects and citations remain unchanged.
- Existing stock photography filenames and attribution are preserved. Copy any previously downloaded JPEGs into `assets/photos/`; the optional downloader now includes request headers and validates JPEGs, but the provider may still return HTTP 403. Missing photos have a neutral fallback.
- Verified in Chromium using inlined local sources: all three profiles, pre-result visibility, escape and focus return, all 15 guided questions, all 12 persona/stage views, rule disclosure, score invariance across personas, live mode and 390px mobile dialog width. External photo loading and live hosted navigation were not verified.
- Existing model regression suite passes 10,106 cases.

## V5.4.1 — Simplified applicant journey controls

Removed journey autoplay and the manual motion toggle. Scene and photo transitions play automatically when a scene is rendered, respecting the system reduced-motion setting. Learners advance at their own pace using stage tabs or Previous/Next. A dedicated View applicant profile button opens the currently selected applicant in the existing accessible dialog. The scoring model is unchanged.

## V5.5 — Custom fictional applicant

Use **Meet the applicants** before answering guided questions, or **Your applicant** in the results journey. Select the custom profile tab, set the fictional name, age and circumstances, then choose **Use this applicant**. Select the custom applicant again to revisit the journey; **View applicant profile** opens the editor. Edits do not modify policy scores, and no individual hiring prediction is made. Custom information is held in page memory only (refreshing clears it); do not enter real personal information. The default three applicants are preserved. All 10,106 existing model checks passed; Chromium checks with inlined sources verified creation before results, switching personas, editing, four stages, score invariance and mobile width. Direct hosted navigation and external photography were not verified. Copy previously downloaded images into assets/photos/ before deployment.

### V5.6 usability update
- Dedicated independent profile actions on each applicant card; custom applicant retains its editor.
- Compact photo/quote header with full-width policy explanations, two columns where space permits.
- Stable Previous/Next controls above the changing content and additional navigation below it; bottom navigation returns directly to the next scene's controls. Live changes preserve the current stage.
- Scroll-aware results contents toolbar, with current section indication, responsive popup, and an automatically opened side rail on wide guided-results screens. It stays hidden before results are revealed.
- Existing model and evidence unchanged. Chromium interaction checks used inlined sources because direct file navigation was blocked. External photography was blocked during testing; local photo filenames remain unchanged.

### V5.7 applicant impact refinements
- Explicit positive, negative, mixed and neutral applicant-specific narrative classifications, with text labels and tinted left borders. These are qualitative implications, not individual hiring outcomes or score changes. Generic context without a specific implication remains neutral.
- Custom applicant access, referrals, education, language, work samples and salary context influence classifications.
- Reset fields and Use this applicant share matching dimensions, with secondary/primary styling preserved. Reset also clears stale name validation errors.
