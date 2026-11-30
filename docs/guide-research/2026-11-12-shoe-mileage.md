# November 12, 2026 — running-shoe mileage guide

## Editorial choice and duplicate check

Question: how can an Apple Watch runner keep mileage for each pair of shoes, including distance accumulated before using RunToMax?

Checked the published guide registry and the website PR list. Published topics cover intervals, treadmill correction, running without iPhone, pace fields, Ultra controls and Stryd power. Existing draft topics cover FIT export, heart-rate straps, track lanes, missing maps, pauses and GPX routes. None covers shoe assignments or starting-mileage overlap. Prepare only this one new article today.

Search Console could not be opened: the connected Chrome tool failed before navigation. No Search Console metrics, keyword volume, ranking, traffic or expected-download claim is made.

## Opened original sources

- [Shoe mileage tracking, r/AppleWatch](https://www.reddit.com/r/AppleWatch/comments/1wx6f02/shoe_mileage_tracking/). Retrieved November 12. Search labels it last month; the opened cached page has relative 9-days-ago labels and was crawled last month. An absolute posting date could not be confirmed; this is not described as a newly posted November question. One runner asks about keeping shoe mileage after changing watch ecosystems. Replies describe Strava and retaining another service, with differing preferences. This establishes an individual question, not prevalence or proof that one app is best. The post's hardware wording is not used as product evidence.
- [How Do I Add Gear to My Activities on Strava?](https://support.strava.com/en-us/articles/15402143-how-do-i-add-gear-to-my-activities-on-strava). Official support, dated September 10, 2026; retrieved November 12. Documents shoes, defaults and changing gear on an activity. The guide offers it as an alternative, without suggesting RunToMax synchronizes those assignments.
- [RunToMax App Store listing](https://apps.apple.com/us/app/runtomax-running-coach-plan/id6767669260). Retrieved November 12; current listed version 1.3.5, dated October 22. Release source checked separately as recorded in public-release-facts.md. No rating, testimonial or download claim copied.

The article uses original prose and no third-party artwork, competitor plans, medical claims or invented credentials. The mileage example is synthetic. No real workout or health records were opened.

## Verification required before publication

Use a shipping 1.3.5 test installation with synthetic runs, not the development redesign or the owner's personal history:

1. Confirm Watch → Shoes, the Pro gate, add/edit labels and visible units.
2. Create two synthetic pairs, with starting distance 240 km and zero. Assign one synthetic 10 km saved run; confirm 250 km for the first pair.
3. Reassign to the second pair, then Unassigned; confirm both totals and that the run distance stays unchanged.
4. Check that assigning historical runs already covered by the starting figure adds their distance; correct the starting amount and confirm the resulting total.
5. Confirm Watch-recorded test runs arrive on iPhone and become assignable; no physical shoe identification is expected.
6. Owner approves this exact article; set its actual publication date, enable discovery through the existing registry/index/sitemap filtering and repeat export checks.

Device blocker: iPhone Mirroring reported iPhone Not Found. The walkthrough above is not completed. There are no new app screenshots or claimed first-hand tests. Keep the PR draft and do not merge or deploy.

## Website checks

- `npm ci`: passed from the existing lockfile; no dependency changes.
- `npm run build -- --webpack`: passed including TypeScript and 27 static routes. Default `npm run build` first failed on restricted Google Fonts access; its network-enabled retry hit the environment's Turbopack internal port restriction. Existing React 18 deprecation warning only on the successful build. No package-script or deployment-configuration changes.
- `python3 scripts/check-seo.py`: passed for all 22 published pages. A separate exported-draft check passed one H1, canonical/social metadata, article and breadcrumb schema, no publication timestamp, noindex, hidden index card, sitemap exclusion, internal links and the existing website-guides campaign URL. The existing sitemap derives entries automatically from published guide definitions; no manual sitemap entry is appropriate while unpublished.
- Local in-app browser: 320, 390 and 1440 px widths, no horizontal overflow. Mobile header/instructions and desktop layout visually inspected; no browser error logs. All guides navigation worked and the draft was absent from the rendered index. Viewport override reset after checks.
- App Store campaign link followed its redirect to HTTP 200. Both original citations opened successfully; local links checked against exported files. Analytics/consent code was not touched.
- `git diff --check`: passed. Screenshots are retained locally at `~/Developer/runtomax/output/guide-trial/2026-11-12/` and are website previews, not app screenshots.

**Remaining blockers:** physical shipping-device walkthrough and article-specific owner approval. No production publication, merge or deployment performed. Search Console remains unavailable; no demand figures claimed.

## November 22 review for the November 23 publishing slot

A [runner moving from Garmin to Apple Watch](https://www.reddit.com/r/AppleWatch/comments/1wx6f02/shoe_mileage_tracking/) missed being able to track each pair’s miles. The guide explains how to carry a total forward and how to correct a run assigned to the wrong pair. A manual log works too. [Strava’s gear support](https://support.strava.com/en-us/articles/15402143-how-do-i-add-gear-to-my-activities-on-strava) documents another option for runners who already use Strava. No authenticated Search Console data was available for this question.

The US store lists version 1.4.1. The November 21 release archive contains iPhone and Watch apps at 1.4.1 (65). In build-65 source at 78bb6a0b the iPhone path is You → Gear and routes → Shoes. The library supports a starting distance, a Watch picker and a default pair. Saved workouts let the runner correct the shoe. These steps supersede the November 12 instructions.

On an isolated iPhone simulator, the shoe library displayed synthetic active and retired pairs, their distances, Add a pair, and Choose shoes on Apple Watch. Eleven tests in ShoeBaseKmTests and WatchShoeSelectionTests passed, including a temporary example that starts a pair at 240 km, assigns a 10 km run and then transfers it to a second pair. The original pair returned to 240 km and the second pair showed 10 km. Watch selection and correction were checked in release source and simulator tests. No physical Watch run was recorded.

The production export and SEO checks passed for 34 published pages. At 375 px and 1280 px, the draft displayed without overflow and its guide-hub link worked. Canonical and social metadata, article and breadcrumb markup, draft noindex and exclusion from the hub and sitemap were checked. The original complaint, Strava support and App Store links resolved. Publication date is unset. The November 23 candidate awaits approval for this article.

## November 24 release recheck

The November 23 VO₂ max publication filled the previous slot. The original runner’s complaint still applies. Apple’s US listing now reports 1.4.2, and the archived iPhone and Watch apps both report 1.4.2 (66). Compared the submission tag `v1.4.2-b66-submission` (`e777f6d0`) with build-65 source `78bb6a0b`. The shoe store, library, You tab, run-detail view, Watch picker and shoe test files are identical. Verified the instructions against that tag. The 11 simulator tests and visual walkthrough recorded above ran on build-65 source. No additional device test is claimed for build 66. The draft awaits the owner’s approval.

## November 27 candidate for publication

The November 26 article covered Garmin treadmill calibration. The November 27 deployment updated links in two existing articles. The live index and open PRs contained no published shoe guide, so this candidate reuses PR #45.

Reopened the [original runner complaint](https://www.reddit.com/r/AppleWatch/comments/1wx6f02/shoe_mileage_tracking/) and [Strava’s gear instructions](https://support.strava.com/en-us/articles/15402143-how-do-i-add-gear-to-my-activities-on-strava). The runner wanted to keep shoe mileage after moving from Garmin to Apple Watch. In the [US English autocomplete response](https://suggestqueries.google.com/complete/search?client=firefox&hl=en&gl=us&q=apple%20watch%20shoe%20mileage), Google suggested “can apple watch track shoe mileage”. This informed the title. Both attempts to open the authenticated Search Console performance report timed out. No shoe-specific impressions or search volume were verified.

Apple’s US lookup returned 1.4.3. Checked both archived bundles at build 67 and inspected the build-67 watch configuration, picker, iPhone shoe library and workout details. The isolated macOS harness ran 35 tests across five suites using release source, including picker visibility, default selection and protection of an iPhone correction. The earlier simulator test and synthetic mileage example are described above. No fresh paired-device run was recorded. This check supersedes the previous release notes for the candidate.

The branch uses November 27 as the intended publication date. Confirm the actual Jerusalem date before merging if approval arrives later.

The production webpack export passed TypeScript and generated the static article. All 39 public pages passed the SEO check, including the hub, sitemap, llms.txt, social metadata and article markup. Chrome opened the article from the English hub at 320, 390 and 1440 pixels without horizontal overflow. The App Store campaign link returned HTTP 200.

## November 28 candidate, checked November 27

The [original runner](https://www.reddit.com/r/AppleWatch/comments/1wx6f02/shoe_mileage_tracking/) switched back from Garmin and missed tracking distance per pair. The guide explains how to carry forward an existing total and assign subsequent runs. On November 27, 2026, [Google autocomplete, US English](https://suggestqueries.google.com/complete/search?client=firefox&hl=en&gl=US&q=apple%20watch%20shoe%20mileage) returned “apple watch shoe mileage tracker”, “apple watch track shoe mileage” and “can apple watch track shoe mileage” for the exact input “apple watch shoe mileage”. Suggestions establish wording only. No query volume or RunToMax impressions were established.

## November 30 owner review

A runner switching back to Apple Watch from Garmin missed being able to keep mileage for each pair of shoes. The article shows how to carry forward the old totals, choose shoes for new runs and correct a mistaken assignment without counting a run twice. A manual log and Strava Gear are alternatives. Both the runner’s post and Strava’s current mobile instructions were read on November 30. [Runner’s question](https://www.reddit.com/r/AppleWatch/comments/1wx6f02/shoe_mileage_tracking/) · [Strava Gear](https://support.strava.com/en-us/articles/15402143-how-do-i-add-gear-to-my-activities-on-strava)

On November 30, 2026, Google US English autocomplete returned “apple watch shoe mileage tracker”, “apple watch track shoe mileage” and “can apple watch track shoe mileage” for the exact input “apple watch shoe mileage”. These are suggested searches. The Search Console browser connection timed out, so no site impressions or monthly search volume are claimed. [Google autocomplete](https://suggestqueries.google.com/complete/search?client=firefox&hl=en&gl=US&q=apple%20watch%20shoe%20mileage)

The US listing and both archived app bundles were checked against version 1.4.4. The release-source shoe harness passed all 35 tests. The production export passed on retry after a Next.js dependency advisory interrupted the first build. The SEO check passed for 40 pages. The hub, sitemap and llms.txt include the guide in the export. Chrome opened it from the hub at 320, 390 and 1440 pixels without horizontal overflow. The App Store campaign link returned HTTP 200. The November 30 date in this branch is conditional on approval and publication today.
