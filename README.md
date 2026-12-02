# Northline® | Dyvona corporate demo

A fictional operations advisory firm, designed as a client-facing example of a polished B2B corporate site. It includes keyboard-operable capabilities, case studies, a responsive navigation menu, and a browser-local project brief builder. Sample case studies are not claimed client outcomes. The brief builder does not transmit or persist user input.

## Run
```sh
python3 -m http.server 4173 --directory public
```

Open http://localhost:4173. The site uses dependency-free HTML, CSS, JavaScript, and original SVG assets. Vercel serves `public/` directly; no backend, secret, or build is required. Before repurposing it as a real company site, replace all fictional copy and decide how to securely intake real enquiries.

## Verification

The browser test checks responsive reflow, keyboard service selection, case-study modal dismissal, and the contents of the downloaded sample brief. The GitHub Actions browser job runs against the actual static files and uploads the desktop homepage as a workflow artifact.
