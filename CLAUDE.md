# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Static HTML/CSS/JS website for a Pennsylvania-based LLC offering legal support, translation, marriage officiation, immigration assistance, and basic accounting services. No build step, no framework, no JS dependencies — open `index.html` directly in a browser. The only external resources are Google Fonts (Fraunces + Inter), loaded via `<link>` in `index.html` with system-font fallbacks.

## Running Locally

Open `index.html` in any modern browser. No server required.

## Architecture

Three files drive the entire site:

- **`script.js`** — Single `CONFIG` object at the top is the only place business information lives. On `DOMContentLoaded`, JavaScript reads `CONFIG` and injects values into DOM elements by ID. To change the business name, phone, email, address, languages, or service areas, edit only the `CONFIG` object at the top of `script.js`.
- **`index.html`** — Static structure. Dynamic fields are empty placeholder elements with IDs (e.g., `id="hero-title"`, `id="contact-phone"`). Do not hardcode business info here.
- **`styles.css`** — All theming is through CSS custom properties defined in `:root` at the top of the file. Colors, spacing, typography, shadows, radii, and motion are all variables — change the palette by editing those variables only, not scattered inline values.

## Key Conventions

**Adding a new service:** Add a service card in the `#services` section of `index.html`, add the service name as an `<option>` in the contact form's `#service` select, and add relevant FAQ entries. No JS changes needed unless the service needs dynamic content injection.

**Adding a new dynamic field:** Give the element a unique `id` in `index.html`, then read it in the appropriate `populate*()` function in `script.js`. Follow the null-check pattern already used (`if (element) element.textContent = ...`).

**Contact form flow:** On submit, `validateForm()` runs client-side validation, then a `mailto:` link is constructed from `CONFIG.EMAIL_ADDRESS` and opened. No backend; form data goes to the business email via the user's mail client.

**`updateConfig()`** is exposed on `window` for live testing in the browser console — useful for previewing content changes without editing files.

**Scroll-reveal animations:** Elements with class `reveal` fade in when scrolled into view (IntersectionObserver in `initScrollReveal()`). The hidden state is gated behind the `js` class on `<html>` (added by `script.js`), so content stays visible if JavaScript fails. `prefers-reduced-motion` disables the effect.

## Legal Disclaimers

The site prominently states "Not a law firm. No legal advice provided." in the hero, contact, and footer sections. Do not remove or weaken these disclaimers. Services must stay within Pennsylvania UPL (Unauthorized Practice of Law) rules and 8 CFR § 292 for immigration.

## Assets

Place images (logo, favicon, og-image) in the `assets/` directory and reference them with relative paths. No images are currently committed.
