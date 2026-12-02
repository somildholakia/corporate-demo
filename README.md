# Northline® | Dyvona corporate demo

A fictional operations advisory firm and client-facing B2B site. Explore capabilities, search nine scenarios across six sectors and three objectives, and move a sector from a case study into a scope planner. Compare formats, adjust an illustrative time range, check preparation, choose deliverables, pin an alternative, review computed milestones, then attach the plan to the sample brief. Download a fictional sector preparation guide or carry a scenario’s evidence and decision gate into an export. A case can also populate a complete fictional brief after confirming any replacement of existing edits.

The brief supports plain-text download, explicit local draft save/restore/delete, versioned JSON import/export, clipboard or manual-copy export, and a print/PDF layout. No form is transmitted, and the site only writes a draft to browser storage when you click **Save draft**. All case studies and estimates are fictional; they should not be treated as client outcomes, a quotation, or a delivery promise.

Run locally with `python3 -m http.server 4173 --directory public`, then visit http://localhost:4173. It uses dependency-free HTML, CSS, JavaScript, and original SVG assets. Vercel serves `public/` directly; no backend, secret, or install is required.

The Chromium test checks the desktop/mobile buyer journey, baseline interactions, local draft handling, exports, and print layout. GitHub Actions uploads an authentic desktop view. See [verification](docs/verification.md) for individual passes and evidence.
