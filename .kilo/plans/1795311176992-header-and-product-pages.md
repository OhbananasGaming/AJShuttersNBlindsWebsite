# Plan: Wire up "Request a quote" forms to Formsubmit.co

## Context
All 5 pages with a contact/quote form currently POST to `mailto:info@ajshutters.com.au`, which is unreliable (requires a desktop mail client and often fails on mobile). The CTA copy already references `ajshuttersnblinds@gmail.com`.

## Goal
Point every quote form at Formsubmit.co so submissions are emailed to `ajshuttersnblinds@gmail.com`, with spam protection (honeypot) and a thank-you redirect.

## Affected files
index.html, products/blinds.html, products/Curtains.html, products/Shutters.html, products/OutdoorBlinds.html

## Changes per file (contact section form)
1. Replace `action="mailto:info@ajshutters.com.au"` with `action="https://formsubmit.co/ajshuttersnblinds@gmail.com"`.
2. Add hidden inputs inside the form:
   - `<input type="hidden" name="_subject" value="New quote request — AJ Shutters N Blinds">`
   - `<input type="hidden" name="_captcha" value="false">`
   - `<input type="hidden" name="_template" value="table">`
   - `<input type="hidden" name="_next" value="https://www.ajshuttersnblinds.com.au/thank-you.html">`
3. Rename the honeypot field from `company_website` to `_honey` (Formsubmit's recognized honeypot name) in both the input `name` and its label.
4. Align the contact email displayed in the CTA copy to `ajshuttersnblinds@gmail.com` (already correct).

## One-time activation (manual, by user)
- After deploying, submit the form once; Formsubmit sends a confirmation email to `ajshuttersnblinds@gmail.com`.
- Click the activation link. Subsequent submissions arrive as emails.

## Validation
- `grep` confirms no remaining `mailto:info@ajshutters.com.au` references.
- Each form has `action="https://formsubmit.co/ajshuttersnblinds@gmail.com"` and the four hidden inputs.
- Honeypot field named `_honey`.
- Forms still disable the submit button on submit (`onsubmit` unchanged).

## Risks
- `_next` thank-you page does not exist yet; either create `thank-you.html` or point `_next` to an existing anchor. Recommend creating a simple thank-you page or redirecting to `index.html#contact`.
- Formsubmit requires the first activation email to be confirmed before live submissions work.
- If the site is later moved to a custom domain, update `_next` accordingly.
