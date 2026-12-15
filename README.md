# Akshay Singh Parihar — Portfolio

A responsive, static portfolio built from the supplied master handoff. It uses semantic HTML, CSS illustrations and vanilla JavaScript so the content stays readable without a framework runtime or WebGL.

## Run locally

Open `index.html` in a browser, or serve the folder with any static file server. No build step, package install, API key or environment variable is required.

## Deploy later

This folder can be deployed as a static site to Vercel. For the Vercel dashboard, choose the project root, set the framework preset to **Other**, leave the build command empty, and set the output directory to `.`. No deployment has been performed for this handoff.

## Content and privacy

- Factual project and biography claims are grounded in the CV pages of the private PDF.
- One user-selected side-profile reference photo is included exactly as extracted from its embedded RGB pixels, without retouching or cropping. The other photo references and phone number are not included. The user explicitly approved publishing `akshayphi87@gmail.com`.
- Contact links to the approved email address and the public GitHub profile.
- The hero Earth and Groot map use original SVG artwork. Project-slide diagrams are generated as local SVG scenes; they are illustrations, not live imagery, telemetry, project screenshots or measured results.
- KYN Write is presented as a proposed platform design. Lungwell is explicitly described as a concept with nothing built yet.
- Groot's current behavior is described as NASA FIRMS detection display with rule-based alert scoring. Model training and the autonomous analyst remain future plans.
- The floating portfolio guide searches the published profile and project content using local browser code. It accepts free-text questions, links answers back to relevant field notes, and says when the site does not contain an answer. It is not a general GPT or hosted LLM and cannot access private data.
- No authenticated admin is included. A static site cannot provide secure content management without a backend and identity provider.

## Design and accessibility

Dark-first palette follows the handoff, with a persistent light theme, responsive navigation, keyboard and touch operated in-page project slideshows, a floating chat guide, semantic landmarks, a skip link, visible labels and reduced-motion support. The motion button disables decorative animation and reveals content immediately. No audio, external analytics, tracking or WebGL is used.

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
| 3D product flip | Substituted | Accessible project slideshow presents the same details with a per-slide visual |
| Hyperspace transition | Deferred | Avoids disorienting navigation |
| Card arc carousel | Deferred | Standard grid supports keyboard and touch better |
| Focus-frame portrait slider | Deferred | The selected original portrait is displayed as supplied; no additional portraits are approved |
| Before/after hero | Deferred | No verified product-state comparison supplied |
| Spiral gallery | Deferred | The selected portrait is shown in the profile only; other private source photography is not published |
| Image accordion | Deferred | No approved public photo variants |
| Cylindrical carousel | Deferred | Grid is the standard fallback |
| Liquid distortion | Deferred | No WebGL or image filter dependency |
| Organic CTA | Substituted | Clear hover/focus response without obscuring label |
| Particle portrait | Deferred | The source portrait is kept untouched and not processed into particles |
| ASCII animation | Deferred | Optional terminal intro omitted for fast direct access |
| Dither explosion | Deferred | No decorative page transition |
| Liquid cursor reveal | Deferred | Pointer-only interaction omitted |
| Particle disintegration | Deferred | The portrait is not processed into an animated layer |
| Cinematic shader transition | Substituted | CSS atmosphere and simple opacity reveals |

## QA status

The source is plain HTML/CSS/JS and was reviewed against the 15-page PDF visually and as extracted text. JavaScript syntax, diff whitespace, duplicate HTML IDs and referenced local assets were checked successfully. No browser interaction/device matrix, performance, Lighthouse, console or accessibility audit has been run, so those results are unmeasured and are not claimed as passed.
