# Cross-Border Lab Terminology Checker (MVP)

A zero-cost, client-side QA prototype that flags unit-conversion risks, specimen mismatches, and translation traps in short English, Chinese, and Japanese laboratory or public-health snippets.

> **Disclaimer:** Research and QA prototype only — not for clinical diagnosis, triage, or patient-care decisions.

## Features

- **Longest-first span matching:** Prevents overlapping aliases (e.g., *Creatinine Clearance* vs. *creatinine*) from firing duplicate cards.
- **Match provenance (`matched_by`):** Shows which English term, alias, Chinese term, or Japanese term triggered each match.
- **Nearby unit & scale checks:** Extracts numeric units within a ±45-character window and flags scale mismatches (e.g., `g/L` vs. `g/dL`, `μmol/L` vs. `mg/dL`, `mmol/L` vs. `mg/dL`) and concentration traps (e.g., `10% formaldehyde`).
- **One-click CSV export:** Downloads `lab-terminology-qa.csv` with base risk, effective risk, unit flags, and reviewer notes.
- **Phone-friendly & serverless:** Static HTML, CSS, and JS with no backend or paid APIs; deployable via GitHub Pages.

## Project Structure

- `index.html` — Page layout, input area, sample loader, and results container.
- `style.css` — Responsive styling and risk-level badges (`HIGH`, `MEDIUM`, `LOW`).
- `app.js` — Curated 10-term dataset, span matcher, unit-scale rules, and CSV exporter.

## Quick Start (Mobile or Desktop)

1. Upload `index.html`, `style.css`, and `app.js` to a GitHub repository.
2. Enable **GitHub Pages** under **Settings → Pages** (branch: `main`, folder: `/ (root)`).
3. Open the published URL, tap **Load Sample Notice**, inspect the risk cards, and test **Export CSV**.

## Standards & Attribution Notes

- **LOINC:** Reference identifiers are included for prototyping; verify current LOINC release terms and attribution requirements before any external distribution or translated publication.
- **ICD-11:** Future expansions mapping diagnoses should cite the exact WHO ICD-11 release/version used.

## Known MVP Limitations

- The ±45-character window can associate a nearby unit with the wrong analyte in dense multi-value tables.
- Scale thresholds are heuristic screening rules, not clinical reference intervals.
- Current dataset contains 10 curated entries; expand `TERMS` carefully to avoid unintended alias collisions.
- 
