# Internova Lab

A private, buildless studio website for a founding team offering website redesigns and rebuilds. Serve `dist` through Sites.

## Direction

Warm paper, graphite, vermilion accents, DM Sans and Instrument Serif. The working name “Internova Lab” expresses a considered next chapter for an existing business. It is a placeholder, not a trademark or domain availability claim.

The hero introduces “Websites built to earn trust.” The ordinary page includes the offer, The Standard, interactive transformation, Four disciplines / One room, The Terms, and approach/enquiry. The fictional Linden & Co. concept uses an interiors image sourced from Unsplash (`photo-1600607687920-4e2a09cf159d`). No client history, testimonials, results, or performance metrics are implied.

## Main interactions

- Keyboard and pointer accessible before/after comparison with endpoint and split buttons.
- Desktop/mobile concept preview switch.
- A native modal opens the existing comparison over the scroll film, preserves its controls, and restores focus and scroll position on close.
- Direct hero actions lead to the redesign and the inline enquiry; the footer names the current chapter.
- Process sheets open into three separate, nearly flat reading frames on wide screens. Narrow or short screens show one full sheet at a time, with keyboard-accessible step controls and live text descriptions. Chapter navigation lands in the expanded reading state.
- Mobile navigation, escape dismissal, and in-page navigation.
- Expandable approach details.
- Validated enquiry brief with copy, text download, and edit flow.

The enquiry form is an explicitly labeled local preview. It does not send data, call a server, or retain personal information across reloads. Connect a verified team inbox or form endpoint and update the copy before using the site for actual outreach. Change the footer's private-concept label when appropriate. No external integrations or analytics are installed.

Static assets and fonts are served locally. `noindex` and `robots.txt` supplement Sites access control; they do not replace it. Maintain owner-only Sites access until the owner authorizes a change.

## Verification

`node --check dist/app.js` checks syntax. Functional verification is performed using Happy DOM against the real HTML and JavaScript, including negative validation cases. A full rendered-browser visual pass requires available browser control.

## Full-screen scroll film

The default experience is a continuous full-screen presentation in `dist/film.css`, `dist/sections.css`, and `dist/film.js`. Native scroll position acts as the playhead for a persistent CSS 3D world: an outdated website separates into interface layers, is rebuilt with a new visual identity, gains a mobile companion, then transitions through the studio process into the enquiry. All nine chapters share one clock: the browser continues through The Standard, the phone becomes the workshop focus, and the three papers spread across the central viewing area for the process before gathering into a handover stack alongside The Terms. Browser and phone paths are raised, and supporting copy clears before an object crosses its space. There are no editorial visibility gates or paused timeline segments. The existing DM Sans and Instrument Serif font families are preserved.

Nine chapters share continuous camera, lighting, color, and composition changes. Chapter navigation and a keyboard-accessible timeline allow direct scrubbing. Nothing autoplays and wheel/touch scrolling is not intercepted. All artwork is original HTML/CSS using the existing concept photo; no assets or code from studio.et are embedded.

The opening and closing chapters use warm paper, with darker interludes for the audit and craft. A restrained grid, consistent margins, an open two-column workshop layout, and agreement rows give the chapters one editorial system. The original requested hero, standard, discipline, and terms copy is retained.

The closing chapter (#09, formerly #06) places a wider enquiry form beside the message on desktop and below it on mobile. Form inputs are 16 px, labels are 13 px, and the notice is 12 px. “Plan my redesign” focuses this inline form. “Read as a page” restores the full ordinary site, interactive comparison, and the same enquiry form. Moving between views preserves the form's entered details and result state. On mobile and short desktop viewports, long editorial copy pans within its chapter as the main document scrolls; those chapters do not introduce nested scroll containers. The ordinary page is also the system reduced-motion, short landscape viewport, and no-JavaScript fallback. A view preference is stored locally. The full-film animation is functionally tested in both scroll directions, at representative widths, and across view changes.

## Motion refinement

The visual playhead follows native scrolling with brief time-based damping (60 ms on desktop, 50 ms on mobile). Direct timeline input bypasses damping. Process sheets use 320 px native widths, a 365 px open pitch, and 17 px native body text; responsive framing keeps the body text at least 14 px in the checked reading states. The three wide-screen frames do not overlap. Compact frames reserve space for the header and reading controls. Camera, phone, paper, and color tracks use precompiled monotone cubic interpolation to carry velocity through keyframes without overshoot; scene entrances and exits use continuous-acceleration easing. Layout and mobile text measurements are cached outside the frame loop, unchanged styles and accessibility states are skipped, and animation stops when settled or hidden. Resize preserves the playhead. The phone enters within the visual side of the responsive scene, stays near the vertical centre, and crosses into the workshop after the previous copy clears. The central process reading state holds its geometry while native scrolling determines when it gathers into the next chapter.

Checks cover equal timing at 30/60/120 Hz, direction reversal, immediate timeline scrubbing, camera continuity, bounds, background-tab suspension, resize, view switching, the full narrative/enquiry flow, object visibility across the former cut points, mobile copy panning, projected phone bounds at six desktop sizes, and the comparison modal's controls, focus, state retention, scroll restoration, Escape handling, central subject positions, non-overlapping sheet frames, readable effective type size, compact focus controls, and text contrast. These are functional and mathematical composition checks, not a rendered-browser performance benchmark. Rendered-browser verification was unavailable for this update.
