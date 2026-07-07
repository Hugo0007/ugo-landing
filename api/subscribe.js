// Vercel serverless function — forwards newsletter signups to beehiiv.
// Keeps the beehiiv API key server-side (env vars), so it never ships to the browser.
//
// Required Vercel environment variables (Production + Preview):
//   BEEHIIV_API_KEY        — beehiiv API v2 key (Settings → API)
//   BEEHIIV_PUBLICATION_ID — looks like "pub_xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
//
// The front-end form in index.html POSTs { email } here and only checks res.ok,
// so we return 2xx on success and a non-2xx status on any failure.

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

module.exports = async (req, res) => {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = process.env.BEEHIIV_API_KEY;
  const publicationId = process.env.BEEHIIV_PUBLICATION_ID;
  if (!apiKey || !publicationId) {
    console.error("beehiiv env vars missing");
    return res.status(500).json({ error: "Newsletter not configured" });
  }

  // Vercel parses JSON bodies automatically, but guard for string bodies too.
  let body = req.body;
  if (typeof body === "string") {
    try { body = JSON.parse(body); } catch { body = {}; }
  }
  const email = (body && body.email ? String(body.email) : "").trim().toLowerCase();
  if (!EMAIL_RE.test(email)) {
    return res.status(400).json({ error: "Invalid email" });
  }

  try {
    const r = await fetch(
      `https://api.beehiiv.com/v2/publications/${publicationId}/subscriptions`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          reactivate_existing: false,
          send_welcome_email: true,
          utm_source: "ugo-landing",
          referring_site: "ugo-landing.vercel.app",
        }),
      }
    );

    if (r.ok) {
      return res.status(200).json({ ok: true });
    }

    const detail = await r.text();
    console.error("beehiiv error", r.status, detail);
    return res.status(502).json({ error: "Subscription failed" });
  } catch (err) {
    console.error("beehiiv request threw", err);
    return res.status(502).json({ error: "Subscription failed" });
  }
};
