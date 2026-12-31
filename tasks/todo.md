# Pass 3 — singularity homepage + P1 security

Same branch `cursor/marketing-redesign-390d`. Do not merge. Do not open live DB or Stripe.

## Design
- [x] Capture pass-2 before screenshots (desktop + phone)
- [x] Reactive twin orb in hero that responds to typing / demo state
- [x] Ungated live demo in/under hero (no account)
- [x] XP/level feature cards with progress bars and unlock states
- [x] Scroll motion, glow/scanline/particle field, Built by HapaWire
- [x] Keep Montserrat, conversion CTAs, prices, policy wording
- [x] prefers-reduced-motion, no phone overflow, sane LCP

## Security
- [x] Checkout: server allowlist of exact Stripe price IDs from plans
- [x] generate-twin and cowork require auth
- [x] Public `/api/demo-generate-twin` with tight limits
- [x] Upgrade next (and shadcn if needed); audit no critical
- [x] Account delete: video_jobs + voice-samples storage objects

## Ship
- [x] Tests, lint, build
- [x] After screenshots including demo in use
- [ ] Push, refresh share link, update PR 109 body

## Review
Homepage now opens on a reactive twin orb and an ungated text demo. Real generate-twin and cowork require a session. Checkout rejects unknown price IDs. `npm audit --omit=dev` reports 0 critical. Live database and Stripe were not opened.
