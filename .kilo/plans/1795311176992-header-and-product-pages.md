# Plan: Add Request a Quote contact section to Gallery.html

## Context
Gallery.html ends its gallery grid and goes straight to the footer; it has no contact/quote section. The user wants the same "Request a quote" section used on product pages added to the bottom of Gallery.html, using the Formsubmit.co form markup.

## Goal
Insert the contact/quote section (left column CTA copy + contact details, right column form card) immediately before `</main>` in Gallery.html, using root-relative asset paths (`assets/...`) and the standardized Formsubmit.co form.

## Section source
Reuse the contact section from `products/blinds.html` (already updated with CTA copy, email/website/service area, disclaimer, and the Formsubmit form), adjusting:
- Paths: `../assets/...` → `assets/...`, `../css/site.css` stays (already linked at top).
- Keep the form exactly as provided (target="_blank", action https://formsubmit.co/9dfe21a6eefd5322b05d5c8fe052f342, hidden fields, honeypot, inputs, button).
- Keep the reveal/intersection-observer script at the bottom.

## Affected files
Gallery.html

## Validation
- Gallery.html renders the quote section above the footer.
- Form submits to Formsubmit.co in a new tab.
- All asset paths resolve (root-relative).
- No duplicate/stray markup; `</main>` still closes after the section.

## Risks
- Must insert before `</main>` and after the gallery section's closing `</section>`.
- Keep the existing footer and script unchanged.
- Ensure the form markup matches the user-provided version exactly.
