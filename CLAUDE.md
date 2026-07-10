# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A single-page personal landing site for Ugochukwu Okoronkwo (U-go Support Hub), deployed on Vercel. There is no build step, no package.json, no lint, and no tests — the entire site lives in `index.html` (HTML + CSS + JS in one file), plus one Vercel serverless function.

## Commands

- Preview locally: any static server works, e.g. `python3 -m http.server 8000` from the repo root (note: `/api/subscribe` won't work under a plain static server; use `vercel dev` if the newsletter endpoint matters).
- Deploy: `vercel --prod` (framework "Other" / static, no build command).

## Architecture

Three files matter:

- `index.html` — everything: styles in one `<style>` block (design tokens as CSS custom properties in `:root` — zinc/shadcn dark aesthetic, acid-green `--accent: #B8F23D`, Geist fonts), markup, and two `<script>` blocks at the bottom:
  1. Main script: the `LINKS` object (single source of truth for all outbound URLs — every `<a data-link="key">` element gets its href assigned from it at load), `NEWSLETTER_ENDPOINT` (`"/api/subscribe"`; set to `""` to show an honest "opening soon" message instead), and the motion engine (scroll progress, IntersectionObserver reveals via `.rv` classes, stat counters, nav spy, magnetic buttons, card tilt). All motion respects `prefers-reduced-motion`.
  2. `type="module"` script: Three.js hero scene (particle globe), imported from the jsdelivr CDN. Degrades gracefully if WebGL or the CDN fails.
- `api/subscribe.js` — Vercel serverless function (CommonJS) that forwards `{ email }` POSTs to the beehiiv API. Requires `BEEHIIV_API_KEY` and `BEEHIIV_PUBLICATION_ID` env vars in Vercel; keeps the API key server-side. The front-end only checks `res.ok`, so return 2xx on success and non-2xx on any failure.
- `vercel.json` — clean URLs and security headers.

## Conventions

- To change any social/booking/drive URL, edit the `LINKS` object only — never hardcode hrefs on the `data-link` elements (they're `href="#"` placeholders).
- Keep the site self-contained and static-deploy friendly: no build tooling or npm dependencies. External resources are limited to Google Fonts and the Three.js CDN import.
- New animated elements should use the existing `.rv` reveal classes / IntersectionObserver and must respect `prefers-reduced-motion` like the rest of the motion engine.
