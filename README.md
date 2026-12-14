# Akshay Singh Parihar — Portfolio

A responsive, static portfolio built from the supplied master handoff. It uses semantic HTML, CSS illustrations and vanilla JavaScript so the content stays readable without a framework runtime or WebGL.

## Run locally

Open `index.html` in a browser, or serve the folder with any static file server. No build step, package install, API key or environment variable is required.

## Deploy later

This folder can be deployed as a static site to Vercel. For the Vercel dashboard, choose the project root, set the framework preset to **Other**, leave the build command empty, and set the output directory to `.`. No deployment has been performed for this handoff.

## Content and privacy

- Factual project and biography claims are grounded in the CV pages of the private PDF.
- The supplied reference photos and private CV contact details are not included. The portrait panel is an explicitly labeled CSS placeholder pending approval of a public portrait.
- Contact currently points to the public GitHub profile. Add an email only after approving a public address.
- The hero Earth, satellite, map, forest and healthcare diagrams are original CSS illustrations, not real maps, telemetry, project screenshots or measured results.
- Groot's current behavior is described as NASA FIRMS detection display with rule-based alert scoring. Model training and the autonomous analyst remain future plans.
- The assistant is a local FAQ over this page only. It is not an LLM and cannot access private data.
- No authenticated admin is included. A static site cannot provide secure content management without a backend and identity provider.

## Design and accessibility

Dark-first palette follows the handoff, with a persistent light theme, responsive navigation, keyboard-operated project dialogs, semantic landmarks, a skip link, visible labels and reduced-motion support. The motion button disables decorative transitions and reveals content immediately. No audio, external analytics, tracking or WebGL is used.

Google Fonts are optional; local sans-serif fallbacks keep the page usable if the font service is unavailable.

## Animation inventory

| Effect | Status | Implementation |
| --- | --- | --- |
| Layered hero atmosphere / 3D parallax | Substituted | CSS radial Earth and orbit layers; no pointer tracking |
| Pinned AMAR chapter heading | Deferred | Standard readable section flow avoids scroll trapping |
| Line-by-line reveal | Substituted | IntersectionObserver section reveals |
| Sideways text | Deferred | Not needed for the content length |
| Stacking career/research cards | Substituted | Responsive project grid and ordered research list |
| Scroll progress scenes | Substituted | Lightweight reveal observation; no ScrollTrigger dependency |
| Genie transition | Deferred | No chapter transition needed |
| Clip-path reveal | Shipped | CSS forest and illustrative visual masks |
| 3D card zoom | Substituted | Keyboard-accessible detail dialogs |
| Fixed Earth/satellite scene | Substituted | CSS artwork flows inside the hero; no fixed canvas |
| Exploded satellite/data layers | Deferred | No verified model or need for extra geometry |
| 3D pointer parallax | Deferred | Static CSS fallback is lower-cost and motion-safe |
| 3D page flythrough | Deferred | Replaced with ordinary section navigation |
| Object momentum | Deferred | No draggable object |
| 3D product flip | Substituted | Accessible project dialog presents the same details |
| Hyperspace transition | Deferred | Avoids disorienting navigation |
| Card arc carousel | Deferred | Standard grid supports keyboard and touch better |
| Focus-frame portrait slider | Deferred | No approved portraits supplied for publication |
| Before/after hero | Deferred | No verified product-state comparison supplied |
| Spiral gallery | Deferred | Private source photography is not published |
| Image accordion | Deferred | No approved public photo variants |
| Cylindrical carousel | Deferred | Grid is the standard fallback |
| Liquid distortion | Deferred | No WebGL or image filter dependency |
| Organic CTA | Substituted | Clear hover/focus response without obscuring label |
| Particle portrait | Deferred | Would require an approved portrait |
| ASCII animation | Deferred | Optional terminal intro omitted for fast direct access |
| Dither explosion | Deferred | No decorative page transition |
| Liquid cursor reveal | Deferred | Pointer-only interaction omitted |
| Particle disintegration | Deferred | No particle or portrait layer |
| Cinematic shader transition | Substituted | CSS atmosphere and simple opacity reveals |

## QA status

The source is plain HTML/CSS/JS and was reviewed against the 15-page PDF visually and as extracted text. No automated tests or browser matrix have been run in this environment. Performance, Lighthouse scores, console status, mobile browser rendering and accessibility audit results are unmeasured. These are not claimed as passed.
