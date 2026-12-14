# Project context

## Objective
Implement an original, static founder portfolio for Akshay Singh Parihar based on the supplied 15-page master handoff PDF.

## Source precedence
The CV controls factual claims. The mood board sets visual direction. The private source photographs are identity references only and are not approved for publication by the brief. The embedded deployment workflow was superseded by the user’s follow-up request to create code and not deploy.

## Decisions
- Dependency-free HTML/CSS/JS with CSS illustrations, as the workspace began empty.
- Dark-first charcoal palette, cool blue environmental light, restrained orange signal accent, Space Grotesk/DM Sans/DM Mono with system fallbacks.
- Public GitHub profile is the only external contact link; private phone/email remain unpublished.
- No portrait source is exposed. The About portrait art is a labeled placeholder.
- FAQ answers are local, finite, sourced from published page content, and identify unknowns.
- No fake admin, fake live map feed, fake performance metrics, or deployed model claims.

## Files
- `index.html`: portfolio structure, content, metadata and structured data.
- `styles.css`: design system, illustrations, responsive layout, themes and reduced motion.
- `script.js`: navigation, theme and motion preferences, dialogs and FAQ.
- `assets/favicon.svg`: original mark.
- `README.md`: setup, deployment-later notes, privacy, animation inventory and QA status.

## Status
Implementation written. Local browser checks and automated QA remain unrun. No GitHub push or Vercel deployment was performed.
