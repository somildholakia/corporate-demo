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
