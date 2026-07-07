# Ugochukwu Okoronkwo — Landing Page

A clean, 21st.dev / shadcn–style single-page landing for U-go Support Hub.
Static, self-contained: everything lives in `index.html` (no build step, no dependencies).

## Edit your links (one place)
Open `index.html`, scroll to the `<script>` near the bottom, edit the `LINKS` object:

```js
const LINKS = {
  calendly:  "https://calendly.com/ugochukwuokoronkwo01/30min",
  instagram: "https://www.instagram.com/hugo_light_of_the_world",
  linkedin:  "https://www.linkedin.com/in/PASTE-YOUR-HANDLE",   // ← paste real URL
  twitter:   "https://x.com/PASTE-YOUR-HANDLE",                 // ← paste real URL
  facebook:  "https://www.facebook.com/PASTE-YOUR-HANDLE",      // ← paste real URL
  drive:     "https://drive.google.com/drive/folders/..."
};
```

## Newsletter
`NEWSLETTER_ENDPOINT = ""` → the form shows an honest "opening soon" message.
Paste a Formspree / Beehiiv / webhook URL to collect real signups.

## Deploy to Vercel
From this folder:

```bash
vercel login        # one-time, opens browser / device code
vercel --prod       # deploys; first run asks a few setup questions
```

Accept the defaults when prompted (project name, scope). The framework is
"Other" / static — no build command needed. Vercel returns a live `*.vercel.app` URL.

### Custom domain
In the Vercel dashboard → Project → Settings → Domains → add your domain and
follow the DNS instructions.
