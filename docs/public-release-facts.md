# Public website release facts

Reviewed November 2, 2026. Public App Store release confirmed by the owner and Apple's lookup response: **1.3.5 (build 57)**. Source reference in the app repository: `v1.3.5-b57-submission`, commit `6b27f42cf2a2febf33b9672906dce46a6794ba04`.

Do not use development main as evidence of App Store availability.

| Item | Public 1.3.5 | Evidence in release source |
| --- | --- | --- |
| Free recording; three included coached runs for eligible runners | Available; distinct from a subscription trial | `RunAnalysisAccessStore`, `CoachedPreviewEligibility`, `LegalDisclaimers` |
| Optional account sync | Configured in Release, opt-in; uploads subject to access checks | `project.pbxproj` Release has `TRAINING_SYNC_ENABLED = YES`; `TrainingSyncAPI`, `TrainingSyncCoordinator`, `TrainingSyncUploadAccess` |
| Strava | Not public; supported TestFlight builds only | `FeatureFlags.stravaEnabled = isSandboxDistribution` in Release |
| Direct Garmin Connect | Not included | Garmin integration added after this release tag |
| Interval library | **Watch → Workouts**, Running / My Workouts, + → Build new, Send to Watch | `RootView`, `LibraryRootView`, `IntervalsLibraryView`, `IntervalBuilderView` |
| Treadmill correction | Watch summary, Calibrate / Save calibration; treadmill run with active steps | `SummaryView.showsTreadmillCalibration`, `TreadmillCalibrationCard` |

This is source verification, not a new physical-device test. Website guides say so explicitly. Screenshots of the redesigned app use synthetic data and are labelled as a design preview because the public release has an earlier layout.

Accuracy statistics remain historical observations from the September 22 website report, not fresh validation of 1.3.5. No new personal workout records were accessed for this review. Do not turn these into a guarantee or present Garmin as ground truth.

When the next version goes live, recheck this matrix, FAQ (both languages), support, coaching pages, privacy availability text, llms.txt and guide navigation together. Keep per-page content dates and article metadata synchronized. Never add invented reviews, ratings, credentials or performance results.

## November 8 draft guide check: saved run without a map

Apple's public US App Store listing still displays **1.3.5** on November 8, 2026. Verified against `v1.3.5-b57-submission`, commit `6b27f42cf2a2febf33b9672906dce46a6794ba04`, without changing the app checkout:

- `runtomax/Views/HistoryView.swift:1023–1049` renders the missing-route notice and **Open Health** action. It points to Workout Routes in Health and Location on the Watch.
- `runtomax/Views/PermissionsView.swift:32–45` presents inferred **Workout Routes — Looks off**; it does not report definitive read authorization. `HealthRouteAccessHint.swift:16–38` excludes recent runs (two-hour settling threshold), indoor/imported/recovered summaries, and checks whether any probed route is readable. The guide does not promise a two-hour sync deadline or universal notice.
- `runtomax/Model/HealthKitManager.swift:51` requests route read access; `hasRoute(for:)` returns nil when the workout has not reached HealthKit and probes the separate workout-route type. `AppModel.refreshRouteAccessState` refreshes on foreground/run-list updates.
- Watch `WorkoutManager.swift:3468–3480` requests route authorization; `:7889` requests location while in use. Health read access on the phone and location permission for recording are distinct.
- Apple's Health support article documents the profile → Privacy → Apps path. RunToMax's release wording also names Sharing → Apps. System labels can vary with OS version.

Source verification is complete; no physical shipping-iPhone/Watch permission-change or route-recovery test was performed. Keep the article unpublished, noindex and without a publication date until the checks in `docs/guide-research/2026-11-08-missing-run-map.md` and article-specific owner approval are complete. No private Health records or real route coordinates were accessed.

## November 3 guide check: running without the iPhone

Apple's public App Store page still shows version 1.3.5 on November 3, 2026:
https://apps.apple.com/us/app/runtomax-running-coach-plan/id6767669260

Checked the same submission source `6b27f42cf2a2febf33b9672906dce46a6794ba04` (not development main):

- `runtomax Watch App/Model/WorkoutManager.swift`, `start(mode:)`: creates a local HealthKit workout session and builder; starts local location updates for GPS modes. Run recording is not gated on phone reachability.
- `runtomax Watch App/Views/HomeView.swift`: Outdoor starts through the readiness/armed flow. Outdoor and Treadmill recording remain free; structured features check account access.
- `runtomax/Views/RootView.swift`, `LibraryRootView.swift`, `IntervalsLibraryView.swift`: Watch → Workouts; Send to Watch may instead read Send workout & route if a route is linked, then Queued while pending.
- `runtomax Watch App/Model/SentWorkoutStore.swift`: delivered sessions are persisted locally and added to the wrist library. Sending is not evidence that delivery completed; the guide tells runners to check the Watch before leaving.
- `runtomax Watch App/Model/WatchBridge.swift`, `sendFullPayload`/`flushOutbox`: workout details are cached to disk and queued for later delivery if the phone is unreachable. `requestTodaysCallRefresh` requires a reachable phone.

This confirms source behavior and release applicability, not a fresh offline physical-device test. No private health records were read. No TestFlight-only features are advertised.

## November 4 guide check: running pace fields

Apple's public App Store page still shows 1.3.5 on November 4, 2026. Checked source tag `v1.3.5-b57-submission`, commit `6b27f42cf2a2febf33b9672906dce46a6794ba04`:

- `runtomax/Views/RootView.swift` routes the **Watch** tab to `LibraryRootView`; its setup tile is **Watch Screens**. Run types have separate screens; tapping a preview field opens the metric picker. Changes save automatically, with a prompt to open the Watch app when it is not reachable.
- `runtomax Watch App/Model/UserPreferences.swift` provides the picker titles **Pace**, **Lap Pace**, **Smoothed Pace**, **Avg Pace**. `Views/MetricValue.swift` binds them respectively to current pace, current lap pace, `PaceCalc.smoothedPaceSecPerKm`, and workout average pace.
- `runtomax Watch App/Model/PaceCalc.swift` uses an anchor at least 60 seconds old for Smoothed Pace. It returns no pace until an eligible sample and sufficient distance exist. Smoothing does not create a separate distance source or promise corrected GPS.
- `Shared/BasicWatchScreenPreferences.swift` includes all four fields in `allowedFields`. Basic editing preserves one five-field screen; additional screens/layouts are gated by paid access in `LibraryRootView`.

This is release-source verification, not a new device or GPS accuracy test. The guide intentionally excludes live Stryd pace from development PR #239 and does not use screenshots of the unreleased redesign.

## November 6 draft guide check: Ultra Action button

The public US App Store page still lists **1.3.5** on November 6, 2026. Verified against `v1.3.5-b57-submission`, commit `6b27f42cf2a2febf33b9672906dce46a6794ba04`, rather than development main:

- `runtomax Watch App/Intents/WorkoutIntents.swift` gates the Workout picker / Smart Action intents to **watchOS 11 or later**. `RunToMaxStartWorkoutIntent.suggestedWorkouts` registers Outdoor Run and Treadmill Run. The during-run branch dispatches the configured action instead of starting a second activity.
- `Views/SettingsView.swift` exposes the **Buttons → Shortcuts** path without a paid gate. `Views/ShortcutsView.swift` provides two presets: **RunToMax** maps Action to pause/resume and Action + Side to Lap; **System workout style** maps Action to Lap and Action + Side to pause/resume. Individual pickers can override these presets. Basic Outdoor recording remains free.
- `Model/WorkoutManager.swift:5389–5445` executes these actions and shows feedback. `Model/ControlLayout.swift` maps pause/resume and lap to distinct actions. Pausing does not end/save the activity. The article uses the normal End/save flow and makes no claim of a completely screen-free session.
- `Shared/StartMode.swift` names the mode **Precision Start**. `RunToMaxStartWorkoutIntent.perform()` first arms a cold run in this mode, then starts an already armed run. `ShortcutsView` exposes **Start mode**. The guide fixes the Workout binding to Outdoor Run; it does not promise a mode-independent start or automatic waiting for a GPS threshold.
- Apple’s opened Action button guide documents Settings → Action Button → Action → Workout, selecting a supported app, and different press-and-hold behavior. The RunToMax-specific workout choices and mappings come from release source, not from Apple’s generic instructions.

**Publication blocker:** no physical shipping-app Ultra test was performed. Check the system app/workout picker labels, Precision Start from idle and armed states, both presets’ pause/resume/lap behavior, displayed confirmation and normal End/save flow. Keep this article as a noindex draft with no publication date until these checks and article-specific owner approval are complete. Evidence is in `docs/guide-research/2026-11-06-ultra-action-button.md`.

## November 10: Stryd power guide

Replaces the owner-rejected distance-units draft. Uses public 1.3.5 source, tag `v1.3.5-b57-submission` (`6b27f42cf2a2febf33b9672906dce46a6794ba04`). This is source verification, not a new physical-device test.

The owner explicitly instructed publication on November 10 after the pending connected-pod walkthrough was disclosed. Publish with the source-review qualification and non-affiliation statement intact; do not claim that device verification took place.

- Stryd pairing and target-power editing require paid Watch access in this release. State RunToMax Pro up front (`runtomax Watch App/Views/SettingsView.swift:1040`, `TargetPowerEditorView`).
- Pair on Watch: RunToMax Settings → Sensors → Stryd Foot Pod. Tap Scan for Stryd if needed, then select the pod (`StrydPairingView.swift`). “Record with Stryd” is a separate saved-distance choice, not a prerequisite for live power guidance.
- iPhone: Watch → Watch Screens → choose run type → Target power. Select W or % of threshold and set From/To. Tap a preview field for Stryd Power or Power vs target (`LibraryRootView.swift:485`, Watch `UserPreferences.swift:115`).
- Watch: Settings → Workout → Target Power; Threshold power is under YOUR NUMBERS in the same Workout settings. Percentages need a confirmed threshold (`PowerTargetFields.swift`, `PowerTarget.swift`). RunToMax's own estimate is not Stryd's Auto-Calculated Critical Power, and this flow is not account/CP sync with Stryd.
- Power guidance uses live pod watts, with roughly five-second smoothing; voice/haptics are separate settings. Missing readings clear guidance, rather than treating another sensor's watts as equivalent (`WorkoutManager.swift:292`, `:7303`; `Shared/PowerGuidance.swift`).
- Structured block editor includes Work power and Recovery power (`IntervalBuilderView.swift:449–450`). The guide links the existing interval tutorial; it does not reproduce Stryd plans or zone tables.
- Keep Stryd references descriptive, with a trademark/non-affiliation statement. No Stryd artwork or brand assets added. Public research does not establish a comprehensive third-party trademark licence or approval.
- Evidence and required shipping-device checks: [Stryd guide research](guide-research/2026-11-10-stryd-power.md).

## November 12 draft: running-shoe mileage

Public US App Store listing checked November 12: **1.3.5**. Source tag `v1.3.5-b57-submission`, commit `6b27f42cf2a2febf33b9672906dce46a6794ba04`; development main is not shipping evidence.

- `runtomax/Views/RootView.swift:221–223,239–244`: phone **Watch** hub and **Runs** tab. These differ from the unreleased redesigned You tab.
- `runtomax/Views/LibraryRootView.swift:209,277–283,369`: Shoes is in the Gear group and opens ShoesLibraryView. `sectionIsLocked` checks paid app access for this destination. The article explicitly scopes its Shoes-library flow to Pro; it does not claim all shoe entry paths are paywalled.
- `runtomax/Views/ShoesLibraryView.swift`: plus / Add a shoe, Name, Brand, Already run, Retire at, Save; tapping an existing card opens the editor. Units are converted through RunDisplayUnits; target defaults are not scientific lifetime estimates.
- `runtomax/Views/WorkoutDetailView.swift:7089,7167–7210`: shoe row opens ShoePickerSheet; unassigned label is No shoe logged. `ShoePickerSheet.swift` lets the runner assign another pair or choose Unassigned. No automatically detected shoe is represented by this flow.
- `runtomax/Model/ShoeStore.swift`: totalKm equals baseKm plus distances of runs assigned by UUID. Reassignment changes the mapping, not the original run distance; historical distance in both baseKm and assigned runs is counted twice. wearLevel compares this total with targetKm; it is not a physical condition sensor.
- No Strava/Garmin shoe-import or synchronization claim. No health, injury-prevention or performance claim. The example (240 + 10 = 250 km) is explicitly hypothetical.

**Publication blocked:** iPhone Mirroring reported iPhone Not Found; no physical shipping iPhone/Watch verification was performed. Source verification does not satisfy that walkthrough. The article remains unpublished/noindex, excluded from the guide index and sitemap until a real release date is set. Owner approval is required for this specific guide. Research and remaining checks: [shoe mileage research](guide-research/2026-11-12-shoe-mileage.md).


## November 14 draft: running cadence on Apple Watch

Public US App Store listing checked November 14: **1.3.5**, October 22. Audited its source tag `v1.3.5-b57-submission`, commit `6b27f42cf2a2febf33b9672906dce46a6794ba04`. This is source verification, not a physical-device test.

- `Shared/BasicWatchScreenPreferences.swift:12–18,33–42`: cadence is a default and allowed free field; five fields, saved per workspace.
- `runtomax/Model/ButtonMapping.swift:208,242–243,277–282`: Running Form category contains Cadence, filtered through the free allowlist.
- `runtomax/Views/LibraryRootView.swift:64,619–631,653–660,726–743,2414–2443`: Watch Screens title, optional Sync, automatic persistence and sending, separate run-type choices, preview field picker.
- `runtomax Watch App/Views/MetricValue.swift:89–91`: Cadence displays `metrics.cadenceSPM` with `spm` units.
- `runtomax Watch App/Model/UserPreferences.swift:102`: picker title Cadence.

**Publication blocked:** a shipping 1.3.5 phone/Watch walkthrough is unavailable. The owner's development installation does not establish public-release behavior. No private run records were opened. Keep this noindex draft without a release date until the checks in [the research note](guide-research/2026-11-14-running-cadence.md) and owner approval are complete.

## November 19 guide check — Water Lock on a run

Apple’s [US lookup](https://itunes.apple.com/lookup?id=6767669260&country=us) returned 1.3.5. Checked the Watch source at `v1.3.5-b57-submission` (`31c0797f38f4381d90629aa5c85b091d9af63efa`).

- `Views/SessionView.swift` places Controls one leftward swipe from metrics during recording. `Views/ControlsView.swift` reads the configured layout. Only the lap action returns to metrics automatically.
- `Model/ControlLayout.swift` puts LOCK in the bottom-right default slot and calls WatchKit’s water lock API without changing workout state. END opens the confirmation in `ControlsView.swift`, where SAVE finalizes the run.
- Apple documents Control Center, the droplet, the Crown hold and the speaker tones in [Water Lock support](https://support.apple.com/en-us/108352). A [runner’s wet-sleeve question](https://www.reddit.com/r/running/comments/rjkejj/) motivated the topic. Search Console was unavailable for this run.
- The owner approved deployment on November 19 after the physical Watch check was disclosed as pending. The instructions were checked against the release source and Apple’s documentation. No hands-on Water Lock test was performed.

## November 19 guide check — treadmill distance and Apple Health

Apple’s [US lookup](https://itunes.apple.com/lookup?id=6767669260&country=us) returned version 1.3.5. Checked the app release tag `v1.3.5-b57-submission` (peeled commit `31c0797f38f4381d90629aa5c85b091d9af63efa`).

- Watch `Views/SummaryView.swift` and `Views/TreadmillCalibrationCard.swift` gate the card on treadmill mode and recorded active steps. The runner sets the belt distance in the displayed unit and the incline, then saves. The summary adjusts the run and the card records the stride baseline.
- Watch `Model/TreadmillHealthCorrection.swift` targets a RunToMax-authored indoor running workout. It verifies the replacement distance before removing the original. The summary exposes a pending state and a retry action. The guide makes the Health result conditional on a successful sync.
- The 5.0 km and 4.7 km readings are an illustrative example. This review used release source and [Apple’s calibration instructions](https://support.apple.com/en-us/105048). A physical Watch-to-Health sync was not tested for this revision.

## November 19 Garmin compatibility check

The [US App Store lookup](https://itunes.apple.com/lookup?id=6767669260&country=us) returned 1.3.5. The Garmin Connect descriptions apply to the 1.4 submission (`v1.4-b63-submission`, commit `530130ef8c03d4a4aa7e2e1995b72754ca75b10c`). The tagged iPhone GarminConnectView and the [Garmin privacy disclosure](https://runtomax.com/privacy/#garmin) describe account connection, selected workout sends and separately enabled new-run import. Available data depends on the run. The 1.3.5 Apple Health route remains documented. This review used release source and the store listing.

## French Garmin guide and FAQ — November 19, 2026

The French App Store listing for 1.4 confirms free recording, Garmin run import and week one of each plan, Pro calendar sends, auto-renewal and French prices (€6.99 monthly, €29.99 yearly). Checked the 1.4 submission source at 530130ef8c03d4a4aa7e2e1995b72754ca75b10c, especially GarminConnectView and IntervalsLibraryView, for authorization, calendar date, confirmation and same-day library replacement. Garmin documents the subsequent sync to a compatible device. No physical-watch delivery or pilot result is claimed.

- https://apps.apple.com/fr/app/runtomax-coach-course-%C3%A0-pied/id6767669260
- https://support.garmin.com/fr-FR/?faq=Oyqt6jUjOF8L1Rnuc9Sms8

## November 20 cadence guide check

Apple’s US lookup reports 1.4, released November 19. The paired iPhone reports 1.4 (63). The submission tag is `v1.4-b63-submission` at `530130ef`. In that tag, `YouTabView.swift` opens the Apple Watch device row and `YourAppleWatchPage.swift` opens Watch screens. `Shared/BasicWatchScreenPreferences.swift` includes cadence in both the free defaults and allowed fields. The editor in `LibraryRootView.swift` saves the selected workspace, sends changes and offers a Sync retry. `ButtonMapping.swift` puts Cadence in Running Form. The Watch’s `MetricValue.swift` renders the cadence field in spm.

This supersedes the November 14 applicability and acceptance notes for the cadence draft. The Watch Bluetooth connection timed out during two device checks. Physical delivery and a live cadence reading remain unverified.

Publication check on November 20: both paired physical devices reported 1.4 (63). The submission-tag Watch simulator rendered synthetic cadence in its default position and then at the top left after loading the moved Outdoor field. The shipping preference payload preserved the separate Treadmill layout. The [research note](guide-research/2026-11-14-running-cadence.md) records the test boundaries and owner approval.

## November 20 verification for the missing-map guide

Verified against RunToMax 1.4 build 63, submission tag `v1.4-b63-submission`. The phone’s HealthKitManager requests workout and route data separately. RunDetailLoadOutcome treats an available outdoor workout with no route as retryable and an indoor workout with an available source as complete. RunNoMap distinguishes an unqueried or restored summary from a confirmed empty route. The Watch WorkoutManager requests location access and uses HKWorkoutRouteBuilder. Both tagged app test suites passed on an isolated iPhone simulator with synthetic records. The article makes no claim about restoring an unrecorded route. See the [complaint, sources and release checks](guide-research/2026-11-08-missing-run-map.md).

## Shoe mileage in 1.4.1 (65), November 22

The [US App Store listing](https://apps.apple.com/us/app/runtomax-running-coach-plan/id6767669260) reported 1.4.1. Both apps in the November 21 release archive reported 1.4.1 (65). The build-65 phone source places the shoe library under You → Gear and routes, with Pro access. ShoesLibraryView, WorkoutDetailView and ShoeStore support entering prior mileage and changing the pair assigned to a saved run. The Watch picker is optional. An isolated simulator displayed the library with synthetic pairs, and 11 tests covered starting mileage, reassignment and Watch selection. See the [research and verification notes](guide-research/2026-11-12-shoe-mileage.md) for the exact example and physical-device test boundary.

## VO₂ max accuracy guide · November 23, 2026

- RunToMax 1.4.1, build 65 (app source `78bb6a0b`). Trends’ Pro VO₂ max detail prioritizes a manually recorded test, then an available RunToMax estimate. The info button explains the active source. See `TrendsView.vo2Card`, `MetricExplanation.vo2Max` and `VO2MaxEstimator.estimate`.
- The screenshot uses the released `MetricExplainerSheet` and its explanation factory in the iPhone simulator. Synthetic inputs feed the real estimator: maximum HR 184 bpm, resting HR 50 bpm and a 5 km effort of 24 minutes. This illustrates the heart-rate/performance fallback. The app also supports a submaximal pace/heart-rate method.
- The accuracy statistic applies to Apple Watch Series 10 in Lambe et al., [Mayo Clinic Proceedings: Digital Health, 2026](https://doi.org/10.1016/j.mcpdig.2026.100357). Forty participants completed exercise testing and 35 contributed to the final comparison. Mean absolute error was 6.79 mL/kg/min. The article reports a factual finding in original prose and links to the source. The study did not evaluate RunToMax.

## Shoe-mileage guide verification for 1.4.2, November 24

The US App Store lists RunToMax 1.4.2. The November 23 release archive contains iPhone and Watch apps at build 66. The submission tag `v1.4.2-b66-submission` has the same shoe library, Watch picker, saved-run shoe assignment and mileage calculation as the build 65 sources used for the simulator checks. The guide’s navigation, labels and example still apply.

## Garmin treadmill guide · November 24, 2026

The model examples use Garmin’s US Forerunner 965 and original Enduro manuals. The 965 heart-rate accessory manual documents manual calibration with compatible straps. Garmin Support documents the distinction between editing an activity total, recorded laps and exported files. The article links these sources and makes no claim that later edits propagate to RunToMax. On November 26 the [US App Store listing](https://apps.apple.com/us/app/id6767669260) showed version 1.4.3 and described importing new Garmin runs after sync. The November 25 Xcode archive identifies both the iPhone and embedded Watch apps as 1.4.3 build 67. The phone’s compiled French catalog contains the Garmin run-import prompt and enable action. See the [runner complaint and keyword check](guide-research/2026-11-25-garmin-treadmill.md). No physical Garmin run was performed for this guide.

## Apple Watch heart rate zones guide, checked November 25, 2026

The US App Store lookup returned version 1.4.2, released November 23. In the corresponding submission tag `v1.4.2-b66-submission` (e777f6d0), `runtomax/Model/ButtonMapping.swift` and the watch’s `Model/UserPreferences.swift` expose the HR Zone field. The watch’s `Views/MetricValue.swift` renders that field from the live heart rate, separately from the Heart Rate field in bpm. Apple Workout settings and Fitness steps were checked against Apple’s user guide. These checks used release source and documentation. No physical run was performed.

The guide image is a watchOS simulator capture of the 1.4.2 shared Centered 4 layout (`Centered4LayoutShared`) with Heart Rate in the bottom field. A temporary preview supplied example data (132 bpm, Z2 for a runner with a maximum of 200 bpm). It illustrates the RunToMax section.

### Heart rate zones update, December 17, 2026

The [US App Store lookup](https://itunes.apple.com/lookup?id=6767669260&country=us) returned 1.5.2. Checked the iPhone and Apple Watch submission source at `v1.5.2-b76-submission` (`ea53ea6b`). No physical run or App Store binary test was performed.

- `Shared/BasicWatchScreenPreferences.swift`, the watch’s `Subscription/WatchRecordingPolicy.swift` and `Model/UserPreferences.swift` establish the free Centered 5 layout, lap pace and bottom heart rate field. `Views/DesignLayouts.swift` and `Shared/CenteredLayoutShared.swift` connect that field to the five segments and white triangle.
- The watch’s `Views/SettingsView.swift` and `Views/HeartRateZonesEditor.swift` place HR Zones under Workout. The live gauge uses `displayMaxHR`, which has a display fallback when the profile has no usable age or maximum. This is separate from zone time accounting. No target heart rate is recommended.
- The illustration reuses the [existing framed homepage asset](https://github.com/hidai25/runtomax_landing_page/pull/53), `watch-ultra4-metrics-en.webp`. It shows example data with a customized field order, average pace and the marker on the fourth segment. It is not a fresh capture of the default layout.
- Checked [Apple’s running views](https://support.apple.com/guide/watch/run-with-apple-watch-apd73a43493f/watchos) and [Apple’s zone settings and Fitness chart](https://support.apple.com/guide/watch/view-heart-rate-zones-apd897dccddf/watchos). See the [editorial research note](guide-research/2026-11-25-heart-rate-zones.md).

## Running shoe mileage guide, November 27, 2026

The [US App Store listing](https://apps.apple.com/us/app/id6767669260) reports 1.4.3. Both bundles in the November 25 archive report 1.4.3 (67). In the build-67 source at `e78cb326`, the iPhone shoe library supports starting mileage in the runner’s chosen units. The watch picker needs an enabled configuration and an active pair. The saved workout’s shoe row opens the assignment sheet. The shoe store, watch picker and selection tests match those used for the earlier simulator check. See the [research and test record](guide-research/2026-11-12-shoe-mileage.md).

## Spoken splits during intervals, checked November 27, 2026

Apple’s US listing showed 1.4.3. The archived iPhone and embedded Watch apps both report build 67 and include the two split switch labels. The watch also contains the test cue label. Checked the Watch settings, cue gates, whole-run split tracker and English spoken text in build-67 source at `e78cb326`. Twenty release-source tests passed in a local Swift harness. They cover split boundaries and preference synchronization. Physical headphone playback during a workout is unverified. The [research record](guide-research/2026-11-13-audio-cues.md) identifies the original question and the test scope.

## Running shoe mileage guide, November 30, 2026

Apple’s US lookup reports 1.4.4. The iPhone and embedded Watch apps in the November 29 archive both report 1.4.4 (68). At release revision `a38c6352`, the iPhone’s You tab links to the shoe library under Gear and routes. The library exposes Already run, Default pair and Choose shoes on Apple Watch. The Watch picker requires an enabled configuration and an active pair. The saved workout exposes the Shoes, flyover, export section and shoe assignment. The release-source shoe harness passed 35 tests. The synthetic mileage walkthrough was performed for the earlier release as recorded in the research notes. No physical Watch workout was recorded for this check. [US release listing](https://apps.apple.com/us/app/id6767669260) · [Research and checks](guide-research/2026-11-12-shoe-mileage.md)

## Strava early access and free shoe library, published November 30, 2026

Published on the owner's instruction ahead of the 1.4.5 release, so the pages are in place when that build goes to App Review. Apple's US lookup reported 1.4.4 at the time; every claim is therefore scoped to version 1.4.5 ("from version 1.4.5"). The claims describe app PR #687 (`feat/strava-early-access`). Re-check them against the 1.4.5 archive once it exists, and correct this site if the release differs.

- Strava is upload only: `StravaDataPolicy.importIsAvailable = false`, scopes `read,activity:write` (`StravaConfig.scopes`), plus `profile:read_all` only for shoe matching. Older imports are removed by `StravaImportedDataPurge`.
- Early access: Release builds open Strava with a code (`StravaEarlyAccess.isAvailable`, Settings, Connections). TestFlight and App Review installs have it open.
- Free: no Strava path checks payment, and Strava is not on the paywall (release check rule `strava-is-never-paid`). The shoe library is free (`LibraryRootView.LibrarySection.shoes.requiresSubscription == false`).
- Cache: Strava name seven days, shoe list 48 hours (`StravaDataPolicy`). Nothing read from Strava is in account sync (`TrainingSyncArchive.portableDayResults`; `strava.shoes.v1` is not a synced key).
- Disconnect path and wording: Settings, Connections, Strava card, Disconnect; status line confirms the Strava data on the phone was deleted.
- Server log: the Worker change from app PR #687 was deployed on December 1, 2026 (version `cf6d7ebd`). Checked live the same day with a made-up event: the log line holds `kind`, `object_type`, `aspect_type`, `event_time` and `idMismatch` only. The privacy page says the service keeps only the kind and time of a notice. Log lines written before that deploy still carried athlete and activity identifiers; they expire with Cloudflare's own log retention.
- The rule-by-rule record is `STRAVA_API_COMPLIANCE.md` in the app repo. Strava API Policy 6.5 requires the usage-data paragraph on the privacy page; 9.2 requires the two third-party sentences in the terms.

## December 2, 2026 · Half marathon pace chart

The chart is a website tool. It calculates cumulative times from the 21.0975 km distance defined by [World Athletics](https://worldathletics.org/disciplines/road-races/half-marathon) using 1.609344 km per mile. Both the default chart and its example numbers represent a hypothetical 1:59:30 finish.

The US App Store lookup showed 1.4.4. The matching iPhone and embedded Watch archive is build 68, source a38c6352. Shared/TrainingPlan.swift includes the half marathon plan, and Shared/LiveMirrorPayload.swift documents the Watch lap pace field. Navigation links point to the existing pace-field guide and the beginner plan. No device race or training outcome is claimed.

## December 3, 2026 · Running without an iPhone

The US App Store lookup for app 6767669260 returned 1.4.6. The matching iPhone and Watch submission is tagged `v1.4.6-b70-submission` at `3d3fd54a`. The Watch creates its workout locally in `WorkoutManager.start(mode:)`. The iPhone workout detail in `IntervalsLibraryView` supplies the send action. The Watch home reads delivered workouts from `SentWorkoutStore`. `WatchBridge.flushOutbox()` handles pending transfers and `requestTodaysCallRefresh` checks reachability. These were release-source checks. There was no physical run or playback test. Playback instructions describe the separate Apple Music and Spotify apps.

A runner reported that a downloaded Spotify playlist stopped playing once away from the phone in [Spotify Community](https://community.spotify.com/forum/en/discussion/comment/6492853). The [Apple Watch music guide](https://support.apple.com/en-euro/guide/watch/apd483798d11/27/watchos/27), [Apple’s offline Watch guide](https://support.apple.com/en-us/108300) and [Spotify’s support article](https://support.spotify.com/us/article/spotify-on-apple-watch/) cover playback, downloads and subscription requirements.

## December 4 treadmill guide check

The US App Store listed 1.4.6. In submission tag `v1.4.6-b70-submission`, Watch `WorkoutManager.confirmEndAndSave` offers the belt prompt when eligible. `TreadmillBeltPromptOverlay` confirms the entered distance with a checkmark. `SummaryView` offers Calibrate for a treadmill run with active steps if the belt distance was not entered at save. Its manual Health sync retry is labelled “Try again”. `TreadmillHealthCorrection.replace` checks the source of the original workout and verifies the replacement distance. These are release-source checks. No new treadmill workout or device sync was tested. [Apple’s calibration instructions](https://support.apple.com/en-us/105048) describe outdoor stride calibration.

## December 5, 2026 · Half marathon watch distance

The US App Store lists version 1.4.7 and a free, customizable five-field Watch screen. The matching submission tag in the app repository is `v1.4.7-b71-submission` (acd31038). The Watch's MetricValue.swift renders duration and lap pace. A race timer must keep running through stops to compare with net race splits. This was a release-source check. The 1:59:30 finish and 56:39 checkpoint are a calculated example, with no claim of a device or race test.

[USA Track & Field's guidance on runners’ GPS](https://www.usatf.org/resources/course-certification/certification-procedures/position-on-gps-used-by-runners) explains course measurement and signal interference. [A half marathon finisher’s question](https://www.reddit.com/r/firstmarathon/comments/1ngsgw1/watch_says_the_half_marathon_i_just_ran_was_136/) and [an Apple Watch runner’s pacing complaint](https://www.reddit.com/r/AppleWatch/comments/1xb7rbh/apple_watch_gps_way_off_for_race_and_affected/) informed the topic.

## December 9, 2026 · Apple Watch Zone 2 alert

Apple’s US lookup for app 6767669260 returned version 1.4.8. The December 7 submission archive contains Watch build 72. Its English resources include “Target HR Zone” and “HR zone alerts”. In the matching app tag `v1.4.8-b72-submission` (`6aa755b0`), Watch `SettingsView.swift` contains the Alerts and Voice navigation. `WorkoutManager.tickHRZoneGuard` handles eligible steady sessions, Quiet Mode, haptic directions and optional spoken cues. The guide uses Pro for its example. `Shared/HRZoneGuard.swift` defines the tolerance, grace period and return confirmation. A standalone check of the tagged guard with synthetic heart rates confirmed warmup suppression, boundary tolerance, the 20-second warning and the return cue. Physical wrist haptics and headphone playback were not tested.

[Apple’s workout alerts instructions](https://support.apple.com/guide/watch/create-a-custom-workout-apd66fcd5c5c/watchos#apd974ddbaa3), [zone calculations](https://support.apple.com/guide/watch/view-heart-rate-zones-apd897dccddf/watchos), [Voice Feedback](https://support.apple.com/guide/watch/start-a-workout-apdd16e8761a/watchos) and [reduced sensor readings](https://support.apple.com/en-us/108320) support the Apple Workout section. A [trail runner trying to hear Zone 2 cues over a podcast](https://www.reddit.com/r/trailrunning/comments/1eg47q4/a_running_app_with_heart_rate_zones_audio_cues/) supplied the editorial question. The November 9 to December 6 Search Console report included 60 impressions across 28 related zone queries. None of those queries explicitly asked about alerts.

## December 12, 2026 · First 5K on Apple Watch

The [US listing](https://apps.apple.com/us/app/runtomax-running-coach-plan/id6767669260) and Apple lookup returned 1.5.0. The December 10 archive contains iPhone and Watch build 74. The iPhone’s English resources explicitly include the whole-plan exception. Release source `8b459128542f7a4d3d4fa38987a0c0dbea0a39a8` in the app repository maps First 5K and a 5K race to distinct goals in `OnboardingV2Goal` and `OnboardingV2Engine`. The free plan uses Start my plan in `OnboardingV2PlanOffer`. A standalone Swift check ran the release’s `PlanFreeAccess` against synthetic enrollments and a substitute plan store. It confirmed access in weeks 1 through 8 of the sample First 5K plan, exclusion while paused and week 1 only for a separate 5K race enrollment without Pro.

`PlanTodayProvider` and iPhone `WatchBridge` pass today’s eligible session to the wrist. Watch `PlanTodayStore`, `WatchRecordingPolicy`, `HomeView` and `WatchTodaysCallView` check the current session and offer Today’s plan and Use planned. For the phone-free cross-link, rechecked `YouTabView`, `IntervalsLibraryView`, Watch `SentWorkoutStore` usage, `WorkoutManager.start` and Watch `WatchBridge` for saved sessions, recording, pending delivery and refresh. These were archive and source checks. No physical run, transfer, wrist alert or subscription purchase was tested.

Runners asked about [avoiding a recurring subscription](https://www.reddit.com/r/BeginnersRunning/comments/1yhr21o/which_c25k_apps_dont_require_a_subscription_are/) and [timing walks between short runs](https://www.reddit.com/r/runninglifestyle/comments/1xxyb71/tracking_runwalk_time/). The 28:30 example comes from the [NHS running schedule](https://www.nhs.uk/better-health/get-active/get-running-with-couch-to-5k/couch-to-5k-running-plan/) and is separate from the generated plan. Apple documents [Watch workouts and Up Next](https://support.apple.com/guide/watch/create-a-custom-workout-apd66fcd5c5c/watchos) and [Fitness on iPhone, repeats and watchOS requirements](https://support.apple.com/guide/iphone/customize-a-workout-iphbcd56be45/27/ios/27).

## December 21, 2026 · Workout access and Watch settings

The public US lookup returned 1.5.2. Checked iPhone and Watch release source at `v1.5.2-b76-submission` (commit `ea53ea6b6037549ebd929a3b9cd4313806032d6a`). The checks below cover source and public copy. They do not establish a successful device transfer or subscription transaction.

* `SubscriptionManager.canUseOwnWorkouts` and `IntervalsLibraryView` allow manual workout creation, editing and sending to Apple Watch or a linked, compatible Garmin without Pro. The add button is available under Running and My Workouts. Import from text and curated workouts use separate paid access.
* `PlanFreeAccess` covers week one, the setup First 5K plan and return plans. Keep these separate from an Apple subscription trial. The English and French copy in `workoutAccess` feeds the homepages, FAQs and interval guides. The English entry also feeds `llms.txt`.
* `YouTabView` links to Apple Watch settings on iPhone. `YourAppleWatchPage` names the row `Edit run screens`, while the destination is titled `Watch screens`. The French catalog translates `Build new` to `Créer une séance`. The Watch Stryd sensor settings distinguish power readings from the choice to record distance with the pod. The values in the Stryd example illustrate data entry only.
* When the App Store description is next edited, clarify that sending personal workouts is free. Store copy changes are separate from a website deployment.

## December 20, 2026 · Half marathon time predictor

Apple’s [US lookup](https://itunes.apple.com/lookup?id=6767669260&country=us) returned 1.5.2. Reviewed the iPhone and Watch release source at `v1.5.2-b76-submission` (`ea53ea6b6037549ebd929a3b9cd4313806032d6a`). No physical run, purchase or on-device test was performed.

* `Shared/RacePredictionGate.swift`, `Shared/RacePredictionCatalog.swift`, `runtomax/Model/RacePredictionStore.swift` and `RacePredictionTimeline.swift` cover the 90-day window, one qualifying run of at least 8 km for the half, and the use of outdoor efforts for pace. The threshold determines display eligibility. It is not training advice.
* `runtomax/Views/Trends/TrendsPredictionHistory.swift` gates history on paid access. `runtomax Watch App/Views/RacePickerView.swift` and `HomeView.swift` show the Race flow. The article refers to Pro history on iPhone. The free browser calculation uses a single result and runs locally, independently of the app.
* Runners asked about [a first half near two hours](https://www.reddit.com/r/beginnerrunning/comments/1wtb0dt/sub_2hr_for_my_first_half_possible/), [choosing a goal from a prediction](https://www.reddit.com/r/XXRunning/comments/1pq4e5e/first_half_should_aim_for_the_garmin_race/) and [the effect of easy runs](https://www.reddit.com/r/Marathon_Training/comments/1rg2qac/are_my_easy_runs_making_my_marathon_prediction/). The guide uses original examples, no quotations, photos, personal records or training prescriptions.
* Used [World Athletics](https://www.worldathletics.org/en/disciplines/road-running/half-marathon) for the distance and [Vickers and Vertosick (2016)](https://link.springer.com/article/10.1186/s13102-016-0052-y) for Riegel projections with exponents 1.07 and 1.06. The comparison illustrates sensitivity to one assumption. It does not quantify individual prediction error.

## December 18, 2026 · Apple Watch target pace

The [US lookup](https://itunes.apple.com/lookup?id=6767669260&country=us) returned 1.5.2. Checked submission tag `v1.5.2-b76-submission` (`ea53ea6b6037549ebd929a3b9cd4313806032d6a`). This was a release source review. No physical run, sync timing, purchase or on-device alert was tested.

* iPhone `RootView.swift`, `You/YouTabView.swift` and `You/YouCompactPieces.swift` show the first race and existing goal paths. `RaceGoalEditorView.swift` has Half (21.0975 km), time entry, Even and Save race. `Shared/RaceLibraryStore.swift` and the two `WatchBridge.swift` files mirror saved goals. Check delivery on the watch.
* Watch `HomeView.swift` and `WatchRecordingPolicy.swift` gate Race. `RacePickerView.swift` shows My Goals, custom distance in 0.5 km steps and Start Race, which arms the run. `SessionView.swift`, `RacePacerView.swift` and `RaceRuntime.swift` confirm the second race page, elapsed gap, projected finish and pace required for the remainder. The guide’s two arithmetic scenarios illustrate even pacing without replicating the app’s prediction model.
* Checked [Apple Pacer](https://support.apple.com/guide/watch/start-an-outdoor-run-workout-apdf2260a232/watchos) and [Apple workout alerts](https://support.apple.com/guide/watch/create-a-custom-workout-apd66fcd5c5c/watchos#apd974ddbaa3). The editorial questions came from runners [interpreting the gap](https://www.reddit.com/r/AppleWatchFitness/comments/1l9a2fd/running_pacer/) and [wanting pace range alerts](https://www.reddit.com/r/AppleWatchFitness/comments/1w4f4u1/preparing_for_a_half_marathon_which_apps/). The 2:15 goal appeared in our December 3 to 16 Search Console queries. The example uses original calculations and fictional times. No third party artwork, screenshots, quotations, workout plans or personal data are used.

## December 14, 2026 · Running pace calculator

Apple's [US listing](https://apps.apple.com/us/app/runtomax-running-coach-plan/id6767669260) and US lookup returned 1.5.1. Both app bundles in the December 12 archive are version 1.5.1, build 75. Checked submission tag `v1.5.1-b75-submission` (`adcac3fd`). The free screen includes time, distance and lap pace in `BasicWatchScreenPreferences`. Watch `MetricValue` renders the current lap pace in the selected unit. On iPhone, `LibraryRootView` exposes Watch Screens, `IntervalsLibraryView` manages workout access and `IntervalBuilderView` includes Target pace under Work pace. The article uses Pro for the block example. No physical run, purchase or transfer from the website was tested. The calculator runs locally in the browser and has no app connection.

[Runners moving from a treadmill to the road](https://www.reddit.com/r/AppleWatchFitness/comments/1x7xsj0/moving_from_treadmill_to_outdoors_can_the_watch/) and [working towards a 30 minute 5K](https://www.reddit.com/r/beginnerrunning/comments/1r59vfc/eli5_how_to_pace_5k_in_30_min/) supplied the questions. Checked [Apple Pacer](https://support.apple.com/en-ie/guide/watch/apdf2260a232/27/watchos/27), [World Athletics race distance](https://www.worldathletics.org/en/disciplines/road-running/half-marathon) and [NIST mile conversion](https://www.nist.gov/pml/us-surveyfoot/revised-unit-conversion-factors). Run `node --test scripts/pace.test.mjs` with Node 24 to check the numerical examples, partial miles, pace inputs and finish times.
