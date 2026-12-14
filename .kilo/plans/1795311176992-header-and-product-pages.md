# Plan: Update "The AJ difference" section copy on index.html

## Context
`index.html` section `<!-- ================= INTRO ================= -->` (lines ~101-115) currently has an eyebrow "The AJ difference", a large display paragraph ("Light is the thing you live with every day..."), and a 3-column grid of three short supporting paragraphs. User wants this section to showcase the provided three-paragraph copy.

## Goal
Replace the display paragraph and the three grid paragraphs with the provided copy, keeping the eyebrow and section wrapper.

## New copy (3 paragraphs)
1. "At AJ Shutters N Blinds, we believe the right window furnishings can transform your home. Whether you're looking for modern blinds, elegant curtains, timeless plantation shutters or practical outdoor shading, we have solutions to suit your home, lifestyle and budget."
2. "We bring together quality products, contemporary designs and personalised service to help you create spaces that look beautiful and feel comfortable."
3. "From the initial consultation and measuring through to product selection and installation, we're here to make the process simple."

## Changes (index.html, lines ~105-113)
Replace:
```
<p class="display reveal" style="font-size:clamp(1.7rem,4vw,3.1rem);line-height:1.18;letter-spacing:-.018em;font-weight:360">
  Light is the thing you live with every day. We make it yours —
  <span class="ital t-brass-deep">measuring each window, explaining your options</span>, and fitting shutters and blinds that sit flush, work smoothly, and look like they were always meant to be there.
</p>
<div class="mt-12 grid sm:grid-cols-3 gap-8 reveal">
  <p class="text-[.98rem] leading-relaxed t-soft">A genuinely local specialist based in Harrisdale, working with homeowners who want their window coverings done once and done right.</p>
  <p class="text-[.98rem] leading-relaxed t-soft">Designs shown and explained at the quote, with an easy, no-pressure, no-obligation approach from the very first visit.</p>
  <p class="text-[.98rem] leading-relaxed t-soft">Quality materials, top-notch measurements and attention to detail — reflected in five-star reviews from across the community.</p>
</div>
```
with:
```
<div class="mt-6 space-y-6 reveal max-w-3xl">
  <p class="text-[1.05rem] leading-relaxed t-soft">At AJ Shutters N Blinds, we believe the right window furnishings can transform your home. Whether you're looking for modern blinds, elegant curtains, timeless plantation shutters or practical outdoor shading, we have solutions to suit your home, lifestyle and budget.</p>
  <p class="text-[1.05rem] leading-relaxed t-soft">We bring together quality products, contemporary designs and personalised service to help you create spaces that look beautiful and feel comfortable.</p>
  <p class="text-[1.05rem] leading-relaxed t-soft">From the initial consultation and measuring through to product selection and installation, we're here to make the process simple.</p>
</div>
```

Keep the eyebrow `The AJ difference` and the section wrapper.

## Affected files
index.html

## Validation
- Section renders the three new paragraphs; old "Light is the thing..." and the three old supporting lines are gone.
- `text-[1.05rem]` is defined in site.css (yes, `.text-\[1\.05rem\]` exists).
- Layout: single column of paragraphs within max-w-5xl container; no overflow.
- Other sections (process, etc.) unchanged.

## Risks
- Removing the large display headline changes the visual weight of the section; the eyebrow remains as the section label. Acceptable per user request.
- Exact whitespace/indentation must match for the edit to succeed; use the surrounding context (eyebrow line + closing `</div></section>`).
- No CSS changes needed.
