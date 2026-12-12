# Plan: Mobile menu animation, blue background, unified underline-style buttons

## Context
Current mobile menu uses `hidden` attribute (no animation), white/linen background, and two items are big blue `.btn.btn-primary` buttons while others are nav links — inconsistent. User wants: pull-down animation revealing items one-by-one, blue (primary) background, all items same simple underline style (white text), no big blue buttons.

## Goal
- Mobile menu panel slides down from top with staggered item reveal.
- Panel background = primary blue (`var(--ink)`), text white (`var(--linen)`).
- All menu items (Gallery, Reviews, 4 products, Call, Get A Free Quote) use the simple underline nav-link style (`nlink t-linen`), white text, no `.btn`.

## Changes

### A. CSS (css/site.css)
Replace the mobile menu CSS block with:
```
.hdr-mobile-menu{max-height:0;opacity:0;overflow:hidden;transform:translateY(-12px);transition:max-height .45s ease,opacity .35s ease,transform .35s ease,padding .35s ease;padding:0 1.25rem;background:var(--ink);color:var(--linen)}
.hdr-mobile-menu.is-open{max-height:700px;opacity:1;transform:translateY(0);padding:1.25rem}
.hdr-mobile-nav{display:flex;flex-direction:column;gap:.85rem}
.hdr-mobile-nav > *{opacity:0;transform:translateY(-8px);transition:opacity .35s ease,transform .35s ease}
.hdr-mobile-menu.is-open .hdr-mobile-nav > *{opacity:1;transform:translateY(0)}
.hdr-mobile-menu.is-open .hdr-mobile-nav > *:nth-child(1){transition-delay:.05s}
... (nth-child 2..10 with .05s increments)
.hdr-desktop-nav{display:flex;align-items:center;gap:2rem}
.hdr-desktop-cta{display:flex;align-items:center;gap:.75rem}
.hdr-desktop-row2{display:block}
.hdr-hamburger{display:none}
@media (max-width:640px){
  .hdr-hamburger{display:inline-flex;flex-direction:column;gap:4px;background:none;border:0;cursor:pointer;padding:.5rem}
  .hdr-hamburger span{display:block;width:22px;height:2px;background:var(--linen);border-radius:2px}
  .hdr-desktop-nav,.hdr-desktop-cta,.hdr-desktop-row2{display:none!important}
}
```
Note: `.hdr-mobile-menu` no longer uses `display:none`/`hidden`-driven; visibility controlled by `.is-open` class + max-height. Keep `hidden` attribute for no-JS fallback but JS removes it on load.

### B. HTML (all 6 pages)
In each page's `#mobile-menu` nav, change the two button anchors from
`<a href="tel:..." class="btn btn-primary text-[.9rem] px-5">Call 0405 955 131</a>`
and
`<a href="#contact" class="btn btn-primary text-[.9rem] px-5">Get A Free Quote</a>`
to
`<a href="tel:..." class="nlink t-linen">Call 0405 955 131</a>`
and
`<a href="#contact" class="nlink t-linen">Get A Free Quote</a>`.
Also change Gallery/Reviews links in mobile menu from `t-ink` to `t-linen` for consistency on blue background.

### C. JS (all 6 pages)
Replace the hamburger toggle logic (which used `menu.hidden`) with class-based toggling:
```
var btn = document.querySelector('.hdr-hamburger');
var menu = document.getElementById('mobile-menu');
if(btn && menu){
  menu.removeAttribute('hidden');
  btn.addEventListener('click', function(){
    var open = menu.classList.toggle('is-open');
    btn.setAttribute('aria-expanded', String(open));
  });
  menu.querySelectorAll('a').forEach(function(a){
    a.addEventListener('click', function(){ menu.classList.remove('is-open'); btn.setAttribute('aria-expanded','false'); });
  });
  document.addEventListener('keydown', function(e){ if(e.key==='Escape'){ menu.classList.remove('is-open'); btn.setAttribute('aria-expanded','false'); } });
}
```

## Affected files
css/site.css, index.html, Gallery.html, products/blinds.html, products/Curtains.html, products/Shutters.html, products/OutdoorBlinds.html

## Validation
- Mobile: clicking hamburger slides the blue panel down; items fade/slide in one-by-one.
- All menu items white text, simple underline style (no blue buttons).
- Desktop: mobile menu hidden, two-row header unchanged.
- Hide-on-scroll still works.

## Risks
- `max-height: 700px` must exceed actual menu height; adjust if content grows.
- Removing `hidden` via JS means no-JS users see the collapsed panel (max-height 0) — acceptable.
- Ensure the toggle JS replaces (not duplicates) the previous `hidden`-based version.
