# Quality verification

Five improvement passes on Northline's demo:

1. **Visual direction:** Reviewed the 1440px Chromium baseline and replaced the unsupported diagonal arrow glyph. Tightened the architectural graphic caption and used the real browser render as the portfolio image.
2. **Core workflow:** Added a planning horizon and preview to make the locally downloaded brief useful beyond collecting form values. Chromium verifies that the saved file exactly matches the preview.
3. **Mobile and accessibility:** Added visible focus, a 44px modal close target, and no-script navigation. Tested 320px reflow, mobile navigation, arrow-key tabs, Escape dismissal, and restoration of focus to the case launcher.
4. **Edge cases and performance:** Invalid or whitespace-only input cannot create a brief, and HTML-like input stays literal. Added restrictive security headers and an asset-only page with no external fonts, trackers, or package runtime; five static resources plus the icon are under 26 KB uncompressed.
5. **Release walkthrough:** Re-ran browser checks from a clean page, confirmed mobile and desktop interaction paths, and checked the final production HTML, static assets, and deployment headers separately. The portfolio capture uses the actual 1440×900 browser view.

The demo does not create leads, contact anyone, or collect or store user data.

## Expansion: ten new capabilities and ten tested refinement passes

The baseline capability tabs, case modals, horizon selection, plain-text download, and instantaneous brief preview are retained and are not counted as new.

| Pass | New capability and why | Verification |
|---|---|---|
| 1. Scenario discovery | Added four-sector keyword/sector search so one short list serves different buyers. A post-reset render avoids showing pre-reset fields; the empty state gives recovery guidance. | Combined “exception owner” with Logistics, found exactly one case, then verified no-match and reset-to-four states. |
| 2. Buyer handoff | Connected each scenario to a matching planner sector; moved focus after closing the case so keyboard users can continue. | Opened the logistics case, activated the handoff, checked Logistics selection and active focus. |
| 3. Engagement decisions | Added a diagnostic/pilot/rollout output comparison; responsive table scrolls locally instead of widening the page. | Verified all formats in the table and safe narrow-screen overflow with it open. |
| 4. Scope estimate | Added a transparent illustrative time band driven by engagement, footprint and preparation, not a quote. | Four or more teams in a pilot showed 8–10 weeks with missing inputs; reduced to 7–9 when preparation changed. |
| 5. Preparation | Added a readiness checklist tied to clear missing prerequisites. | Assigned owner and baseline; confirmed the remaining advice explicitly asked for a pilot team. |
| 6. Deliverable scoping | Added per-format selectable project outputs and a removable attached plan; empty attachments are rejected. | Tried zero deliverables, then attached only the Outcome scorecard; preview included only that deliverable and matching overview, and remove cleaned the preview. |
| 7. Draft continuity | Added explicit save, restore and deletion in local browser storage. Nothing saves or transmits without the corresponding control. | Reloaded, restored the project and plan, deleted storage, and verified unavailable draft while fields remained usable. |
| 8. Structured interoperability | Added versioned JSON export and import with type, enum and size checks. Invalid import leaves typed content unchanged. | Parsed the real download, rejected bad schema, and round-tripped a changed project field and exact selected output. |
| 9. Print-ready handout | Added an actual print action and a stylesheet that excludes every site element except the brief text. | Tested action dispatch, confirmed the UI/hero were invisible in print media, and rendered a PDF. |
| 10. Frictionless copy | Added clipboard copy with focus/select fallback where permission is unavailable, a visible hero planner link, and retained minimal no-JS fallback. | Exercised clipboard outcome, regenerated and reviewed 1440×900 Chromium capture, and passed the complete desktop/mobile regression alongside the release byte check. |

All examples and time bands are fictional; local drafts are optional and there is no real enquiry submission, data delivery or backend.

## Editorial redesign and touch follow-up

- Replaced the dark lime visual system and stacked-block motif with warm ivory, editorial serif display type, cobalt detail, and an original field-note diagram of an operations engagement. The screenshot is a 1440×900 Chromium render of the actual site.
- Added illustrative milestones computed from the format and time band and carried into the printable/exportable brief. Verified Pilot and Rollout milestone text in saved brief previews.
- Added session-only pin/compare for scope alternatives. Verified the pinned 8–10 week plan remains unchanged while the current estimate updates to 7–9 weeks; verified removal clears the comparison.
- Added case-specific fictional sample briefs. Verified one-tap loading into a blank brief and a separate explicit confirmation before replacing populated fields. Saved drafts are not changed by this action.
- Verified the responsive dashboard at 320px and 390px with touch emulation, including 44px targets, mobile nav entry and destination focus, safe width when the comparison table is open, and full sample-brief loading and replacement on a phone. The first 390px test showed native anchor navigation was overriding focus; the revised handoff preserves the section URL and focus together.
- Re-ran the desktop regression for search, sectors, case dialogs, estimator, readiness, attachments, formats, local drafts, JSON validation, copy, and print/PDF.

## Editorial content and twelve follow-up refinements

The ivory/ink/cobalt homepage, diagram, type hierarchy, and visuals remain unchanged. The richer library adds five scenarios, two sectors, decision gates, and reusable preparation details. Every scenario and time range remains illustrative.

| Pass | Inspection and refinement | Evidence |
|---|---|---|
| 1. Library structure | A sector was formerly treated as the case ID, preventing two examples in the same sector. Separated case identity from sector and added five distinct fictional scenarios. | Nine stable cards render, including multiple cases in manufacturing, software, and retail. |
| 2. Portfolio credibility | New examples can imply client proof if introduced without context. Labelled the new cards and all dialog case objectives as fictional and added professional services and facilities to discovery. | Six selectable sectors, explicit disclosure at entry and in fictional dialog. |
| 3. Findability | A raw whitespace split failed some hyphenated or accented intent terms. Pre-indexed case text using Unicode normalization and added an objective filter. | Retail + Scale + “click-and-colléct” finds the correct inventory scenario, reset restores nine and puts focus in search. |
| 4. Useful case detail | Generic challenge/approach copy lacked a decision to make. Added example evidence, measures and approval gates to each case. | Kickoff dialog presents both evidence and a usable gate; no numerical outcome is claimed. |
| 5. Planner handoff | A case launch lost its example format and site footprint. Connected the richer case presets to both, retaining baseline case behavior. | The kickoff case selects Professional services, Pilot and two/three teams and places focus on the sector control. |
| 6. Preparation | A time number alone does not tell a team how to prepare. Added six sector guides with inputs, decision gates and explicit scope boundaries. | The Professional services card displays fictional templates and excludes actual client material. |
| 7. Useful standalone notes | A buyer might want checklist notes without replacing a working brief. Added a separate local download. | Browser inspected the actual file name and bytes, including the fictional disclosure and decision gate. |
| 8. Stale guidance | Switching sectors could preserve an old scenario context. The planner now drops incompatible case references. | Switching from a kickoff case to Utilities clears its cue and changes guidance to priority vocabulary. |
| 9. Brief continuity | A populated sample used to carry only sector, outputs and estimate. Added the selected fictional scenario, evidence and decision gate to the brief. | Explicit replace still protects existing fields; the new Facilities sample carries its case and data to the preview. |
| 10. Compatibility | Adding a scenario ID could break earlier v2 drafts or attach the wrong sector after an import. Validated optional IDs against allowed case/sector pairs, preserving v2. | Downloaded v2 JSON contains the scenario; a legacy export and mismatched case each import safely without an unrelated scenario. |
| 11. Privacy and performance | More content cannot add trackers, form targets or implicit saves. Kept the static architecture and indexed each case only once. | No external-origin requests, writes, page errors, or unsaved local draft; 68,943 raw static bytes (22,310 gzip bytes across seven files). |
| 12. Phone and fallback | The extra fields could make the filter row overflow. The same editorial tokens now use one- and two-column phone filter layouts. | 320/390px reflow and tap, 44px close control, focus continuity, and nine static no-JavaScript cards; original print/PDF, drafts and downloads pass. |

## Product-led portfolio visual follow-up

Refined the ivory editorial page into a calm ink-and-teal product presentation with modern sans typography, unified focus and sizing, and one useful engagement workspace as the hero focal point. The original field-note diagram remains, recolored to the new family. The workspace format buttons operate the actual engagement planner: choosing Pilot changes the same format and estimate used in the full planner; later changes to scope and industry are reflected back in the workspace. The illustrative label and static sample remain when JavaScript is unavailable.

Verified real desktop and 320px/390px Chromium touch interaction, 44px first-screen controls, two-way shared planner state, nine case scenarios, local draft and import/export, and print. The original twelve proof checks still pass unchanged. There are no new requests to external origins, background animations or intake endpoints.
