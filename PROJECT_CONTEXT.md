# Project context

## Objective
Implement an original, static founder portfolio for Akshay Singh Parihar based on the supplied 15-page master handoff PDF.

## Source precedence
The CV controls factual claims. The mood board sets visual direction. The user selected the side-profile photo with hand in front from the handoff and explicitly requested it remain unchanged in the personal section. The other source photographs and private CV contact details stay unpublished. The embedded deployment workflow was superseded by the user’s request to create code and not deploy.

## Decisions
- Dependency-free HTML/CSS/JS with CSS illustrations, as the workspace began empty.
- Dark-first charcoal palette, cool blue environmental light, restrained orange signal accent, Space Grotesk/DM Sans/DM Mono with system fallbacks.
- Public GitHub profile is the only external contact link; private phone/email remain unpublished.
- The selected side-profile photo is embedded unchanged, losslessly extracted from the PDF image object and displayed without cropping or retouching.
- KYN Write is described as a platform concept, and Lungwell as a concept stage idea with nothing built yet, based on the supplied Word document.
- Project cards open same-page slide stories; research rows and the personal summary open profile notes.
- The personal summary reflects a hands-on, broad-curiosity, iteration-oriented founder profile inferred from the CV and project direction. Longer notes are optional.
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
