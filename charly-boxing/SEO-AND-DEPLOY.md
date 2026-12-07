# Charly Boxing — SEO and production checklist

## Vercel project
- Repository: `donpapig/Charly-boxing`
- **Root Directory must be `charly-boxing`** (all deployable HTML, assets, API and config are inside this folder).
- Framework preset: Other / static site with Node serverless API.
- Redeploy the latest commit from `main` after confirming the root directory.

## Environment variables (Vercel → Settings → Environment Variables)
- `SUPABASE_URL`: project HTTPS URL.
- `SUPABASE_ANON_KEY` (legacy anon JWT) or `SUPABASE_PUBLISHABLE_KEY`: public insert key. Prefer anon key where available.
- `SUPABASE_SERVICE_ROLE_KEY`: server-only elevated key used by the protected CRM read/update endpoints. Never place it in HTML, browser JavaScript, or client-visible environment variables.
- `ADMIN_PASSWORD`: strong unique CRM password.
- `SESSION_SECRET`: cryptographically random secret, at least 32 characters.

Run `supabase-schema.sql` in Supabase SQL Editor. Verify the public insert policy is enabled and that service-role access works. CRM login deliberately has no fallback password; lead submissions deliberately do not pretend to persist in ephemeral server memory.

## Search indexing
1. Confirm the production canonical host. Current metadata/sitemap use the Vercel deployment host. If a custom domain is verified and permanently configured, update canonical, Open Graph, JSON-LD and sitemap URLs consistently to that domain.
2. Add the verified canonical site to Google Search Console.
3. Submit `/sitemap.xml`; use URL Inspection → Request indexing for the homepage, /adultes, /enfants and /booking.
4. Keep the Google Business Profile name, category, phone, service area and landing page accurate and consistent. Avoid fake reviews or keyword-stuffed business names.
5. Replace testimonials with verified, permissioned customer reviews only. Do not mark fabricated testimonials as Google reviews.
6. Confirm page images load, mobile layout is usable, WhatsApp booking opens, and the contact phone is correct after each deploy.

## SEO basics now in source
- Unique canonical URLs and page descriptions for all four public pages.
- Open Graph/Twitter share metadata and image alt descriptions.
- Homepage LocalBusiness/SportsActivityLocation + WebSite + FAQ JSON-LD.
- BreadcrumbList JSON-LD on Adultes, Enfants and Booking.
- Sitemap and robots directive aligned with deployment host.
- Baseline HTTP security headers in Vercel config.
