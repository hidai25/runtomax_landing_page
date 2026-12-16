# RunToMax

> RunToMax is a running app and coach for iPhone, Apple Watch and Garmin watches. Runners record on an Apple Watch, on the iPhone alone (iOS 26 or later), or on a compatible Garmin; RunToMax builds a training plan from the runs they already have and adapts it with their approval. Free recording; the first week of every plan is free without a subscription. For runners aged 18 and older. English, French and Spanish.

## Current version: RunToMax {{APP_STORE_VERSION}} (App Store)

- Requirements: iPhone with iOS 17 or later. Apple Watch recording needs watchOS 10 or later (Series 4 and newer, SE, Ultra); no phone is needed on the run. Recording with the iPhone alone needs iOS 26 or later. No Apple Watch is needed with a Garmin.
- Garmin Connect: on iPhone, connect a Garmin Connect account. Importing new runs is free: after the watch syncs with Garmin Connect, the run arrives with what the watch recorded (distance, duration, route, laps, heart rate, cadence, running power). Only new runs are imported, not existing history. Sending planned workouts to the Garmin Connect calendar requires RunToMax Pro. An optional, separate switch imports three nightly recovery values (sleep, resting heart rate, overnight HRV). [Garmin page](https://runtomax.com/features/garmin/).
- Apple Health: on first launch, with permission, RunToMax reads the runs already in Apple Health (including runs other watches share there) to set a starting profile and a threshold pace estimated from the last 90 days.
- Training plans: 5K to marathon, built from the runner's history, days and available time, and timed to the race date. Changes are proposed and the runner approves them. Sessions go to Apple Watch or Garmin. A workout from a coach or another app can be pasted and sent to the watch.
- On the Apple Watch during a run: custom screens, a Pace & HR screen (pace against the target, heart rate on the five zones), structured intervals and sets with haptic alerts, an optional 3, 2, 1 countdown after Start, and route following with the next turns (ROUTE), with routes sent from the iPhone, even mid run. Stryd running power is supported; on a treadmill, the belt distance is saved to Apple Health. Which of these need Pro is under "Pro includes" below.
- Race predictions: 5K, 10K, half marathon and marathon times from the last 90 days of runs, free on goal screens. With Pro, Trends shows how many seconds each run moved them.
- Price (US): RunToMax Pro is $29.99 a year or $5.99 a month, billed by Apple, with a free trial for eligible runners; it renews automatically unless cancelled. Apple shows the local price and trial terms before purchase. Free without a subscription: Apple Watch and iPhone recording, Garmin run import, history, Apple Health and export, and the first week of every plan.
- Pro includes: the rest of a plan after week 1, recovery-aware coaching, analysis, structured workouts, custom watch screens, sending workouts to Garmin, and optional cloud coaching.
- Cloud coaching is opt-in and only writes the longer coach notes; plans, paces, verdicts, scores and readiness are computed on the iPhone. Garmin data is never sent to a cloud AI.
- Strava: RunToMax can send the runs it records to Strava. The connection is free and in early access for a small number of runners. RunToMax does not import runs from Strava.
- Data: no account required to record, no ads, no data sale. Optional Sign in with Apple training-history sync is off until the runner turns it on. See the privacy policy.
- Developer: Hidai Bar-Mor, independent developer.

## Pages

- [Home](https://runtomax.com/) — English overview. French: https://runtomax.com/fr/
- [RunToMax with a Garmin watch](https://runtomax.com/features/garmin/) — free run import, sending workouts with Pro, recovery values, privacy. FR: https://runtomax.com/fr/fonctionnalites/garmin/
- [Apple Watch run tracking](https://runtomax.com/features/apple-watch/) — custom screens, structured intervals with haptics, phone-free recording, requirements. FR: https://runtomax.com/fr/fonctionnalites/apple-watch/
- [Coaching from Apple Health](https://runtomax.com/features/coaching-from-apple-health/) — starting profile from existing runs, threshold pace, post-run verdict, readiness. FR: https://runtomax.com/fr/fonctionnalites/coaching-apple-sante/
- [Race plans](https://runtomax.com/features/race-plans/) — race-date plans, adaptation with approval, paste a workout. FR: https://runtomax.com/fr/fonctionnalites/plans-de-course/
- [Beginner half marathon training plan, 12 weeks](https://runtomax.com/plans/beginner-half-marathon-12-weeks/) — sample four-day schedule generated with a development version. Distances and race week can differ in the App Store version.
- [FAQ](https://runtomax.com/faq/) — Apple Watch, iPhone and Garmin, phone-free running, what is free, Pro, Strava, languages, age, data, accuracy. FR: https://runtomax.com/fr/faq/
- [Accuracy](https://runtomax.com/accuracy/) — how distance, splits, cadence and elevation are tested against a Garmin on the other wrist; results and limitations. FR: https://runtomax.com/fr/precision/
- [Support](https://runtomax.com/support/), [Privacy Policy](https://runtomax.com/privacy/), [Terms of Service](https://runtomax.com/terms/)

## Historical accuracy observations (reported September 22, 2026)

These small-sample comparisons are not a validation of every release or a guaranteed error bound. Neither watch is ground truth.

- The reported sample used Apple's workout distance engine. Against a Garmin on the other wrist: within about 1% on steady runs; 1–3% short on interval and stop-heavy runs, mostly from pause handling. More than 35 paired runs since May 2026; 17 runs formed the historical scored comparison set.
- Cadence matches the Garmin (median 180 vs 181 spm). The report described elevation differences of about 9 m per run; this is not a guarantee. Ground contact time from the wrist is not used for form guidance.

## Contact

- Website: https://runtomax.com/
- Community: https://www.reddit.com/r/runtomax/
- App Store: https://apps.apple.com/app/runtomax/id6767669260
- Email: hidai25@gmail.com
