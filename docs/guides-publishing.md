# Publishing a RunToMax guide

The index is `app/(en)/guides/page.tsx`. Each guide is a static Next.js route under `app/(en)/guides/`, except the already-published interval guide, whose existing URL must remain valid. The website is a static export deployed from `main` through GitHub Pages.

Before publishing:

1. Choose a specific question relevant to runners, and check search results and original sources. Product-specific questions and broader educational questions can coexist; answer broader questions honestly rather than implying RunToMax is the only option. Do not invent search volume or testimonials.
2. Verify product steps, feature availability and screenshots against the current shipping iPhone/Watch app. Simulator examples must contain only synthetic data and be labelled where appropriate. If verification is unavailable, leave the article unpublished.
3. For training or health claims, consult appropriate reliable sources, represent uncertainty and avoid promises of injury prevention or outcomes. Avoid fabricating author credentials or first-hand testing.
4. Add an accessible route with unique metadata and canonical URL, a relevant link to the app and links to relevant guides or feature pages. Add the article to the `guides` array on the index and to `app/sitemap.ts`. The publication date must reflect actual release, not a fabricated revision or test date. Add a definition in `app/_lib/guides.ts` and render `GuideDetails` for visible editorial attribution, release applicability, dates and matching article/breadcrumb JSON-LD. Use `pageMetadata` for page-specific social previews. Document release-source checks in `docs/public-release-facts.md`; distinguish those from device testing. Reuse the existing website-guides campaign link where applicable.
5. Run `npm ci`, `npm run build` and `python3 scripts/check-seo.py`, inspect the static pages and links at mobile and desktop sizes, and check consent behavior if touched. Use a branch and pull request; merge only when authorized. Verify GitHub Pages and the live URL after deployment.

Create at most one well-checked article per day; a day with no publishable guide is preferable to an inaccurate or duplicate article. Review Search Console and App Store campaign aggregates over time. Search Console impressions are not website visits; website clicks to the App Store are not downloads, and App Store campaign metrics can be delayed or withheld below privacy thresholds.

## Weekly guide measurement

Use the same completed Monday through Sunday in all three tools. Record the first production date of site-wide tagging so partial weeks and the earlier treadmill-only events stay identifiable.

1. In Search Console, use Performance, Web search, Pages and export clicks for English and French guide articles. Keep each canonical path as its own row.
2. In GA4 Explorations, filter Event name to exactly `guide_app_store_click`. Use Page path and Link ID as rows and Event count as the value. Taps include all traffic sources and repeat taps from readers who accepted analytics. To compare Google search traffic, also filter Session source / medium to `google / organic`. Do not add the generic outbound click event to these counts.
3. In App Store Connect Analytics, filter First-Time Downloads by the `website-guides` campaign. Record a single total across guides and languages. Record withheld or unavailable data explicitly and check a trailing 28-day range separately when the weekly figure is hidden. Keep historical campaigns separate when comparing periods.

Use the shared English or French guide store URL for every article link and give each placement a stable, unique HTML ID beginning with `app-store-`. The Apple campaign stays the same across placements. [Apple campaign reporting](https://developer.apple.com/help/app-store-connect-analytics/acquisition/campaign-links/)

## December 21, 2026 · Website measurement

Guide taps keep `guide_app_store_click` and the `website-guides` campaign. The English treadmill link now uses `app-store-treadmill-next-run`. Its former position used `app-store-treadmill-health`, which the French article still uses.

Homepage, hub, FAQ and feature links use `website_app_store_click` and `website`. The English homepage has `app-store-nav`, `app-store-hero`, `app-store-pricing` and `app-store-footer`. The separate beginner plan campaign stays separate. Both custom events require analytics consent and send a clean page URL, the placement ID and a known store URL. Count each event once and check Link ID in GA4 Explore before comparing positions.

Compare complete weeks using distinct consenting users who tapped divided by distinct consenting viewers of the same page in the same segment. Keep Google clicks and Apple first downloads separate. Log raw counts and avoid inferring installs when Apple withholds the campaign breakdown.
