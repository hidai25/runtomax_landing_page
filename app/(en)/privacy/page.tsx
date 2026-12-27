import { pageMetadata } from "@/app/_lib/site";
import type { Metadata } from "next";
import LegalLayout from "@/app/_components/LegalLayout";
import { CONTACT_EMAIL, CONTACT_MAILTO } from "@/app/_lib/contact";

export const metadata: Metadata = pageMetadata("/privacy/", {
  title: "Privacy Policy",
  description:
    "How RunToMax handles HealthKit, location, optional cloud coaching, account sync and Garmin Connect, WeatherKit, map and terrain tiles, subscriptions, consent-based analytics, and website data.",
  alternates: { canonical: "/privacy/" },
  robots: { index: true, follow: true },
});

export default function PrivacyPage() {
  return (
    <LegalLayout
      title="Privacy Policy"
      effectiveDate="December 27, 2026"
      intro={
        <p>
          RunToMax is a running app for iPhone and Apple Watch. It does not
          require a RunToMax account for basic use, show ads, or sell personal data. Your
          workout history, routes, and health information are stored through
          Apple Health on your devices. Limited data leaves your device only
          for the features described below, with your permission where
          required.
        </p>
      }
    >
      <h2>Summary</h2>
      <ul>
        <li>
          RunToMax is for adults aged 18 and older. Its age gate stores
          only the eligibility result, policy version, and confirmation time.
        </li>
        <li>
          No account is required. Optional Sign in with Apple account sync is
          described below; no email login or
          password is required.
        </li>
        <li>
          Workouts, GPS routes, heart rate, and health history are stored in
          Apple Health and local app storage. When optional account sync is
          offered and enabled, a selected training archive is also stored by
          RunToMax using Cloudflare. It keeps the GPS route of runs imported from
          Garmin Connect, but no other raw GPS routes.
        </li>
        <li>
          Basic recording is free and needs no purchase. Pro is one Apple
          subscription, offered monthly or annually, for ongoing coaching,
          including optional cloud coaching. An Apple free trial may be available
          to eligible subscribers. Where offered, Lifetime is a one-time
          purchase of Pro without cloud coaching.
        </li>
        <li>
          Cloud coaching is off until you explicitly opt in. It sends a
          minimized summary through a RunToMax proxy to Google Gemini;
          the app does not contact Gemini directly in production.
        </li>
        <li>
          Optional product and coaching analytics are off until you opt in.
          RunToMax uses PostHog US Cloud with IP geolocation disabled and does
          not send exact workout or health values.
        </li>
        <li>
          From App Store version 1.4, Garmin Connect is available and
          optional: you can connect your account,
          send your chosen running workouts to Garmin Connect and separately opt
          in to importing new Garmin runs and, separately, last night&rsquo;s
          sleep, resting heart rate and overnight HRV for your readiness. Other
          all-day health data is not imported. See the <a href="#garmin">Garmin disclosure</a> below.
        </li>
        <li>
          From App Store version 1.4.5, an optional Strava connection is in
          early access for a limited number of runners. It sends the runs you
          record to Strava and does not import your Strava activities. See the{" "}
          <a href="#strava">Strava disclosure</a> below.
        </li>
        <li>
          App Store version 1.4 has no RevenueCat, advertising, or IDFA.
          Website analytics is optional.
        </li>
      </ul>

      <h2>Who we are</h2>
      <p>
        &quot;RunToMax,&quot; &quot;we,&quot; &quot;us,&quot; and
        &quot;our&quot; refer to Hidai Bar-Mor, an individual sole developer
        who develops and operates the RunToMax iPhone and Apple Watch
        application. Contact:{" "}
        <a href={CONTACT_MAILTO}>{CONTACT_EMAIL}</a>.
      </p>

      <h2>Data the app processes</h2>

      <h3>Health and fitness data (Apple HealthKit)</h3>
      <p>
        With your permission, RunToMax reads data needed for its training and
        recovery features, including workouts, workout routes, heart rate,
        active energy, distance, steps, running speed, body mass, resting heart
        rate, stride length, vertical oscillation, ground contact time, heart
        rate variability, sleep, VO₂ max, and running power. RunToMax writes
        workouts and related samples that it records back to Apple Health.
      </p>
      <p>
        RunToMax does not use HealthKit data for advertising or sell it to data
        brokers. You can review or revoke Health access in iOS Settings →
        Privacy &amp; Security → Health.
      </p>

      <h3>Location and routes (Core Location)</h3>
      <p>
        During an outdoor workout, RunToMax processes precise GPS coordinates,
        elevation, speed, and the resulting route. Location is used only while
        you are using the app or actively recording a workout. It is not used
        to track you outside an active workout. Completed routes are stored in
        Apple Health as part of the workout.
      </p>

      <h3>Profile and training settings</h3>
      <p>
        Details such as your first name, avatar, birth year, biological sex,
        body mass, heart-rate settings, race goals, plan answers, shoes, and
        unit preferences are stored locally in an Apple App Group shared by
        the iPhone app, Watch app, and widgets. When optional account sync is
        offered and enabled, selected settings and health-profile values are
        included in its archive as described below; your profile first name
        and avatar are excluded.
      </p>
      <p>
        A profile birth year is optional physiology data for heart-rate-zone
        and calorie calculations. It is separate from the adult-eligibility
        check. The eligibility check does not ask for or retain a date of
        birth; it records only whether you confirmed you are 18 or older, the
        policy version, and the confirmation time.
      </p>

      <h3 id="training-sync">Account sync (optional)</h3>
      <p>
        Account sync is off until
        you choose to connect. The following describes this optional feature. You can use RunToMax without a sync account. A French version
        of this disclosure is <a href="#synchronisation">available below</a>.
      </p>
      <p>
        Choosing Continue with Apple beside the sync explanation gives your
        consent to save the training data described here with RunToMax for
        recovery after reinstalling or changing phones. This includes your
        explicit consent to sync health data. Uploads then run automatically
        when connectivity and iOS scheduling allow; you do not approve each
        upload. Health access, optional analytics, and AI coaching have separate
        permissions. Enabling sync does not enable either analytics or AI coaching,
        and recovery does not restore those permissions on a new phone.
      </p>
      <p>
        The archive includes workout details and summaries, workout heart-rate
        measurements, pace, cadence, elevation, splits and intervals, training
        plans and progress, effort ratings, selected settings, and short workout
        stories and saved coaching decisions, including accepted plan changes.
        The health profile includes saved weight, birth year, biological sex,
        maximum, resting and threshold heart-rate settings, threshold pace, and
        manual VO₂ max. Saved training-intake answers about breaks, discomfort
        or returning from injury, training days and goals, units, supported
        Watch preferences, shoes, and workout or plan labels are also included.
      </p>
      <p>
        Sync includes the GPS route of runs imported from Garmin Connect, so
        restoring the archive brings their maps back. Sync excludes all other
        raw GPS coordinates and routes (Apple Health routes stay on your
        devices), anything read from Strava (RunToMax does not import Strava
        activities), the profile first name,
        avatar and Contacts data, sensor diagnostic logs, Apple Weather readings,
        separate archives of daily HRV, resting-heart-rate and sleep readings,
        and detailed reasons behind historical coaching decisions. Saved
        resting-heart-rate and other physiological profile settings remain
        included. This is not a copy of your complete Apple Health database.
        Recovery restores the latest completed sync; an unfinished upload or
        data lost before sync was enabled may not be recoverable.
      </p>
      <p>
        Sign in with Apple supplies the identifier used to reconnect to your
        account. We do not request your name or email from Apple. A protected
        account identifier derived from that Apple identifier, account and
        consent records, encrypted Apple credentials, session records and
        short-lived request-limit counters support authentication and security.
        The account identifier is still linked to you; hashing it does not make
        your training anonymous. Sign in with the same Apple account to recover
        your saved history.
      </p>
      <p>
        Cloudflare processes and stores sync data on our behalf. The service
        uses HTTPS and encrypts training objects, the archive index and Apple
        refresh credentials before storage. The RunToMax service holds the keys
        and can decrypt this data for authenticated recovery; this is not
        end-to-end encryption. Training objects and the account database use
        Cloudflare storage configured for the European Union. Cloudflare
        Workers and associated security processing can operate globally, so
        EU storage does not mean that all processing occurs in the EU. See
        Cloudflare&apos;s <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noreferrer">Privacy Policy</a>
        {" "}and <a href="https://www.cloudflare.com/cloudflare-customer-dpa/" target="_blank" rel="noreferrer">Data Processing Addendum</a>,
        including its international-transfer safeguards. We use synced data
        for training-history recovery and operating and securing sync, not
        advertising, tracking, product analytics, or training AI models. This
        sync service does not send the archive to Google or PostHog.
      </p>
      <p>
        Turn off Automatic sync in Settings → Account &amp; sync to withdraw
        consent to new uploads. Your last saved history stays in the account
        until you delete it. Delete sync account removes the server history
        while keeping training on this phone. Delete My Data also removes local
        app data, with a separate choice for RunToMax workouts in Apple Health.
        Neither action cancels an App Store subscription. Uninstalling the app
        alone does not delete a sync account.
      </p>
      <p>
        When the service accepts an account-deletion request, it blocks normal
        account access and further uploads before cleanup. If cleanup or Apple
        credential revocation fails, deletion remains pending and is retried;
        the app shows that status. After successful cleanup, minimal account
        deletion records are retained to prevent late uploads from recreating
        data. Their removal is targeted for 90 days after completion, subject
        to a successful final cleanup check. Pending cleanup records and
        credentials needed for revocation remain until those retries succeed;
        90 days is not a maximum for unresolved failures. Completed deletion
        records contain no workout archive. During normal sync, training
        objects more than seven days old that are no longer referenced by the
        current archive are eligible for cleanup.
      </p>
      <p>
        Cloudflare&apos;s database recovery history can retain earlier database
        records for up to 30 days, depending on the Cloudflare plan, after they
        are removed from the live database.
        Those recovery records are separate from the live service and do not
        make deleted training objects available through the app. This database
        window is not a promise about physical erasure of every provider-managed
        storage copy. For access, correction, a copy of your sync data or deletion
        help, contact <a href={CONTACT_MAILTO}>{CONTACT_EMAIL}</a>.
      </p>

      <h3 id="garmin">Garmin Connect (optional)</h3>
      <p>Garmin Connect is available from App Store version 1.4. Earlier versions do not include it.</p>
      <p>
        An optional connection lets you send selected RunToMax running workouts
        and scheduled dates to your Garmin Connect account for use on compatible
        devices, and, if you choose, import your new Garmin runs into RunToMax.
        Visiting the authorization callback page on its own does not connect an
        account or send any workouts.
      </p>
      <p>
        You choose whether to connect Garmin Connect and which workouts to send.
        We explain this transfer before authorization. Garmin handles your
        sign-in and permissions; RunToMax never requests or receives your Garmin
        password. The connection is associated with your authenticated RunToMax
        account. Connecting does not enable cloud backup, product analytics or
        AI coaching, and connecting alone does not upload a training plan.
      </p>
      <p>
        For authorization, our service processes an internal RunToMax account
        identifier, consent version and time, short-lived authorization codes
        and security values, Garmin&apos;s user identifier, granted permissions,
        and access and refresh credentials. We store a protected identifier to
        associate the connection with you, permission and connection status, and
        encrypted credentials. These records are account-linked, not anonymous.
        Authorization codes are used for exchange and are not retained in our
        application database or application logs. Temporary connection attempts
        expire after ten minutes and are removed by scheduled cleanup.
      </p>
      <p>
        When workout delivery is enabled and you approve a send, the data sent
        to Garmin consists of the workout name and description, running steps
        such as warm-up, intervals and recovery, prescribed duration or distance,
        selected pace, heart-rate, or prescribed power targets (in watts), and
        scheduled calendar dates. These targets can reflect your training
        settings. Delivery also requires
        records of the corresponding RunToMax session, Garmin workout and
        calendar identifiers, and send or update status. It does not require
        sending your raw workout history, GPS routes, sleep, HRV or other raw
        HealthKit samples. Historical backfill is not imported.
      </p>
      <p>
        You can separately enable <strong>Import Garmin runs</strong>.
        After your watch syncs with Garmin Connect, Garmin sends new running
        activity identifiers, names, dates, distance, duration, GPS route,
        heart rate, cadence, running power, device temperature, ascent and descent, recording device and lap boundaries when available.
        When Garmin also provides the run&apos;s activity file, RunToMax reads
        from it the workout&apos;s steps (warm-up, efforts, recoveries,
        cool-down) and values an accessory recorded through your watch, such
        as a Stryd pod&apos;s running power, form power, air power, leg spring
        stiffness, ground contact time and vertical oscillation. The file is
        read on our server and is not stored; only these values are kept with
        the run.
        RunToMax uses these to show your runs, prevent duplicate records, match
        completed runs to your plan and update plan progress. On-device
        calculations provide training-load and recovery estimates and adapt your
        plan; RunToMax identifies its own estimates separately from Garmin
        measurements. Your iPhone downloads available
        imports while RunToMax is active or when you check for new runs.
      </p>
      <p>
        Imported activity data is encrypted in temporary Cloudflare storage
        for up to seven days while your iPhone downloads it. This is a sync
        buffer, not a history archive. Your local runs remain until you delete
        them. Turning import off stops new imports and clears retained server
        activity copies. Disconnecting also stops imports. You can separately
        revoke Activities permission in Garmin Connect. No historical backfill
        is included. <a href="https://garmin.runtomax.com/privacy/garmin-import/">Read the import details</a>.
      </p>
      <p id="garmin-health">
        You can separately enable <strong>Import Garmin health data</strong>,
        which is off by default. With it on, and Daily Health Stats allowed in
        Garmin Connect, Garmin sends daily summaries after your watch syncs.
        RunToMax keeps three values from them, with their dates: last
        night&rsquo;s time asleep, your resting heart rate and your overnight
        HRV average. Steps, stress, Body Battery, respiration, Pulse Ox, sleep
        stages and every other value in those summaries are discarded on
        receipt and never stored. RunToMax uses the three values on your iPhone
        for your morning readiness and recovery tiles when Apple Health has no
        value for that night; each source keeps its own baseline. The values
        are encrypted in the same temporary Cloudflare storage for up to seven
        days while your iPhone downloads them, then kept on your iPhone. Turning
        health import off, disconnecting, or revoking Daily Health Stats in
        Garmin Connect stops new health imports and clears the server copies
        and the health values on your iPhone. Health values are not included in
        account backup.
      </p>
      <p>
        <strong>Cloudflare</strong> hosts the RunToMax authorization and delivery
        backend and processes and stores connection records on our behalf.
        Traffic uses HTTPS; stored authorization credentials are encrypted with
        keys held by our service, which can decrypt them to operate the
        connection. This is not end-to-end encryption. Cloudflare may process
        network and security information, including IP addresses, to deliver
        and protect the service. Our callback uses no advertising, analytics
        scripts or tracking cookies, and application request-URL logging is
        disabled to avoid recording authorization parameters. Cloudflare
        processing may occur globally. See its{" "}
        <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noreferrer">Privacy Policy</a>
        {" "}and{" "}
        <a href="https://www.cloudflare.com/cloudflare-customer-dpa/" target="_blank" rel="noreferrer">Data Processing Addendum</a>.
      </p>
      <p>
        <strong>Garmin</strong> receives the workouts and calendar dates you
        choose to send and operates your Garmin Connect account as an independent
        data controller under its{" "}
        <a href="https://www.garmin.com/privacy/connect/" target="_blank" rel="noreferrer">Garmin Connect Privacy Policy</a>.
        {" "}Cloudflare and Garmin support the connection and delivery service.
        Optional maps and weather send the needed coordinates or region to Apple.
        Choosing terrain for a flyover sends tile coordinates covering the route
        area to AWS. A run image, video or activity file is shared only with the
        destination you choose and includes Garmin source attribution. These
        recipients do not receive Garmin connection credentials. See the map,
        weather and flyover disclosures in this policy. Connection credentials and
        identifiers are not sent to Google Gemini, PostHog, advertising services or
        data brokers, and neither are Garmin activity records: Garmin data is
        processed by AI only on your iPhone, as described under{" "}
        <a href="#garmin-ai">Garmin data and AI</a>. If you separately enable RunToMax account
        backup, local imported-run records may be included under the account-sync
        disclosure; connection credentials are excluded.
        We do not sell Garmin user data.
      </p>
      <p id="garmin-ai">
        <strong>Garmin data and AI.</strong> RunToMax never sends Garmin data, or
        results derived from it, to Google Gemini or any other cloud AI provider.
        AI processing of Garmin data is off unless you turn on &ldquo;Apple
        Intelligence with Garmin data&rdquo; in RunToMax. With that explicit
        consent, Apple&rsquo;s on-device model (Apple Intelligence) writes your
        daily brief and run analysis from your Garmin runs and figures derived
        from them (pace, distance, heart rate, laps, cadence and training load)
        and, if you turn on Garmin health import, last night&rsquo;s sleep,
        resting heart rate and HRV, on your iPhone; the data does not leave the
        device for this. Neither
        RunToMax nor Apple uses Garmin data, or the answers written from it, to
        train, test, evaluate or improve AI models, and we build no AI dataset or
        knowledge base and keep no logs or quality measurements of those answers.
        You can withdraw this consent at any time in RunToMax Settings &rarr;
        Privacy or on the Garmin Connect screen; disconnecting Garmin withdraws it
        too. Without it, or on an iPhone without Apple Intelligence, personalized
        coaching on Garmin data stays unavailable; on-device guidance and plan
        progress remain available, and disconnecting or deleting one run does not
        remove Garmin contributions from saved training context. Runs recorded
        with RunToMax on Apple Watch may still use Google Gemini under the AI
        coaching disclosure. We update this statement when laws, regulations or
        Garmin&rsquo;s policies change.
      </p>
      <p>
        You can withdraw Garmin authorization through your Garmin Connect
        account settings or in RunToMax Settings → Connections → Garmin Connect.
        Disconnecting stops new operations. Garmin permission-change notifications
        stop the affected processing: removing Activities stops imports and clears
        temporary server activity copies; removing Training stops workout delivery
        without stopping permitted imports. A Garmin deregistration notification
        removes connection credentials. Minimal hashed notification records prevent
        stale events from restoring revoked access; records without a remaining connection grant are eligible for removal after 30 days.
        Our service requests revocation from Garmin and removes the stored
        credentials after confirmed revocation. If Garmin is unavailable,
        encrypted credentials and the minimum pending cleanup records remain
        for retry until revocation succeeds; contact us for help with an
        unresolved request. Inactive connection records with no credentials or
        pending authorization are eligible for removal after 24 hours.
      </p>
      <p>
        Disconnecting or deleting RunToMax does not automatically erase workouts
        already transferred to Garmin. You can manage or delete those copies
        in Garmin Connect under Garmin&apos;s controls and retention policies.
        Disconnecting also does not cancel an App Store subscription. Cloudflare
        database recovery history may retain earlier database records for up to
        30 days, depending on its plan; this is separate from the live database.
        For access, correction, a copy or export of your connection data, deletion,
        or withdrawal assistance, contact{" "}
        <a href={CONTACT_MAILTO}>{CONTACT_EMAIL}</a>. We will update this disclosure
        and request the necessary permissions before adding materially different processing.
      </p>

      <h3 id="strava">Strava (optional, early access)</h3>
      <p>
        From App Store version 1.4.5, an optional Strava connection is in early
        access for a limited number of runners. Earlier App Store versions do
        not include it. Connecting and sending runs to Strava is free and is
        not part of Pro.
      </p>
      <p>
        <strong>What RunToMax sends to Strava.</strong> The runs you record
        with RunToMax, as a run file: route, elevation, time, distance, pace,
        laps, heart rate, calories and, when they were recorded, cadence, power
        and running form. A treadmill run is sent as a summary: name, duration
        and distance. A run is sent when you ask for it, or automatically after
        each run while{" "}
        <strong>Auto-Sync after run</strong> is on. If you turn on shoe
        matching, RunToMax also sets the pair on the activities it sent.
      </p>
      <p>
        <strong>What RunToMax reads from Strava.</strong> Your name, to show
        which account is connected, and your shoe list only if you turn on
        shoe matching, which asks Strava for one more permission. RunToMax does
        not import your Strava activities.
      </p>
      <p>
        <strong>How it is kept.</strong> Strava handles your sign-in and
        permissions; RunToMax never requests or receives your Strava password.
        The authorization is stored in your iPhone&apos;s Keychain. Your Strava
        name is kept on your iPhone for at most seven days between reads, and
        your shoe list for at most 48 hours. Nothing the app reads from Strava
        is stored on RunToMax servers, included in account sync, sent to Google
        Gemini or any other AI service, used for analytics, or combined with
        other data.
      </p>
      <p>
        To sign in and to renew the authorization, the app goes through a
        RunToMax service hosted on Cloudflare, so that the app does not carry
        the connection&apos;s secret key. The service passes the result back to
        your iPhone and does not store it. Strava may also notify the service
        of events on your account, such as a new activity or a withdrawn
        authorization. The service acknowledges each notice and keeps only
        its kind and time in an operational log: no athlete or activity
        identifier, and none of the notice&apos;s content.
      </p>
      <p>
        <strong>Stopping and deleting.</strong> In the app, open{" "}
        <strong>Settings → Connections → Strava</strong> and tap{" "}
        <strong>Disconnect</strong>, or remove RunToMax in your{" "}
        <a href="https://www.strava.com/settings/apps" target="_blank" rel="noreferrer">
          Strava settings
        </a>
        . Disconnecting withdraws RunToMax&apos;s access on Strava and deletes
        the authorization and the Strava data on your iPhone, and the app tells
        you when it is done. <strong>Delete my data</strong> in Settings does
        the same. Runs already sent stay in your Strava account until you
        delete them there. For access, a copy, deletion or help, contact{" "}
        <a href={CONTACT_MAILTO}>{CONTACT_EMAIL}</a>.
      </p>
      <p>
        Earlier test versions could import runs from Strava. Version 1.4.5
        removes those imported runs from your iPhone and tells you once that it
        has.
      </p>
      <p>
        Strava may monitor and collect usage data about RunToMax&apos;s use of
        the Strava API, and may use that data for any business purpose,
        internal or external, including improving the Strava API and the Strava
        platform, providing developer or user support, and ensuring compliance
        with its API Agreement. Strava handles the data in your Strava account
        under its own{" "}
        <a href="https://www.strava.com/legal/privacy" target="_blank" rel="noreferrer">
          privacy policy
        </a>
        .
      </p>

      <h3>Cloud coaching (optional, included with Pro)</h3>
      <p>
        Cockpit and cloud coaching are included in the same Pro subscription;
        cloud coaching is not a separate subscription. A Pro entitlement alone
        does not send data. You must also explicitly enable cloud coaching. If
        you do not enable it—or if the secured service is unavailable—the app
        uses its deterministic on-device coaching instead.
      </p>
      <p>
        Lifetime, where offered, does not include cloud coaching. If you own
        Lifetime without a Pro subscription, RunToMax does not send your
        coaching data to Google Gemini. Apple&apos;s on-device model (Apple
        Intelligence) writes your coaching notes on your iPhone where it is
        available and turned on; otherwise the app uses its own rules, without
        AI. Garmin data is used for this only with the separate consent
        described in the <a href="#garmin-ai">Garmin data and AI</a> section.
      </p>
      <p>
        When enabled, RunToMax prepares a minimized coaching context from
        finalized, validated facts. It may include pace, heart-rate summaries,
        cadence, elevation gain, running-form averages, time in heart-rate
        zones, splits, training load and readiness, sleep and recovery
        summaries, recent comparable-run summaries, plan context, and weather.
        The language model is asked to explain those supplied facts; it is not
        the source of record for distance, pace, splits, recovery, or plan
        calculations.
      </p>
      <p>
        The app sends that context over HTTPS to a RunToMax coaching proxy,
        which checks that the request is well-formed and forwards it to a
        billing-enabled Google Gemini service. The production app does not
        contain a Gemini API secret and does not call Gemini directly, so the
        key cannot be extracted from the app. The proxy does not log or store
        the prompt or the response; it records status codes and timings only,
        and it does not keep coaching content in any RunToMax database.
      </p>
      <p>
        We do <strong>not</strong> include your name, email address, raw GPS
        coordinates, route polyline, contacts, photos, or individual
        heart-rate samples in the coaching request. Google may process the
        request and limited technical or abuse-monitoring logs under its{" "}
        <a
          href="https://ai.google.dev/gemini-api/terms"
          target="_blank"
          rel="noreferrer"
        >
          Gemini API Additional Terms
        </a>{" "}
        and{" "}
        <a
          href="https://policies.google.com/privacy"
          target="_blank"
          rel="noreferrer"
        >
          Privacy Policy
        </a>
        . RunToMax uses a paid Gemini service so Google states that prompts and
        responses are not used to improve its products. Google states that it
        retains prompts, their context, and responses for 55 days for abuse
        detection, security, and required legal disclosures. If content is
        flagged, authorized Google employees may review it.
      </p>
      <p>
        Google&apos;s current Gemini API terms require users of API clients to
        be at least 18. RunToMax 1.0 is therefore an adult-only product, not
        merely an app with an adult-only coaching toggle. You can withdraw
        cloud-coaching consent at any time in Settings → Privacy → AI coaching;
        future cloud requests stop immediately.
      </p>

      <h3>Weather and map services (Apple)</h3>
      <p>
        RunToMax may send the coordinate or map region needed to Apple Maps or
        WeatherKit to render a map, obtain elevation context, or request
        temperature, humidity, and wind for heat-aware guidance. It does not
        send your training history or RunToMax identity with that query. See
        Apple&apos;s{" "}
        <a
          href="https://www.apple.com/legal/privacy/data/en/weather/"
          target="_blank"
          rel="noreferrer"
        >
          Weather privacy notice
        </a>
        .
      </p>

      <h3>3D flyover ground modes (Apple Maps, AWS, Esri)</h3>
      <p>
        The 3D flyover replay of a run is available to every user from
        version 1.3.2. Its ground modes are off by default: nothing is fetched
        until you choose one in the Flyover view, and fetched tiles are cached
        on your device. <strong>Terrain</strong> downloads elevation tiles
        from the public Terrain Tiles dataset hosted by Amazon Web Services;
        AWS receives the tile coordinates covering your route — a coarse
        indication of where you ran — and no identity or training data.{" "}
        <strong>Realistic</strong> draws Apple Maps satellite imagery around
        your route inside the app only; it is not included in exported videos,
        and Apple receives the map region needed to render it, as described
        above. In versions before 1.3.2 the satellite ground mode requested
        imagery tiles from Esri World Imagery instead, with the same
        tile-coordinate request going to Esri.
      </p>

      <h3>Elevation for routes (AWS)</h3>
      <p>
        A route you draw in the app, or pick from its suggestions, comes
        without heights. <strong>Elevation for routes</strong> is off until
        you turn it on: the app offers it where a route&apos;s profile will
        show, nothing is downloaded until you say yes there, and you can
        change your answer in Settings, under Privacy and data. When
        it is on, and when you tap Add elevation on a race course, the app
        downloads elevation tiles covering the route&apos;s area from the
        same public Terrain Tiles dataset hosted by Amazon Web Services
        (United States), to show the route&apos;s climb and profile on your
        iPhone and Apple Watch. AWS receives the tile coordinates covering
        that area and, as with any download, your IP address. It does not
        receive the route itself, your account, or any health or training
        data. The tiles are held in memory while the app is open and are not
        stored; the heights are saved with the route on your device. Turning
        it off stops these requests.
      </p>

      <h3>Subscriptions, Lifetime and the coached-run offer</h3>
      <p>
        Basic recording needs no purchase. RunToMax offers Pro as a monthly or
        annual auto-renewing subscription through Apple StoreKit; Pro includes
        ongoing coaching and cloud coaching. Where offered, Lifetime is a
        one-time purchase through Apple StoreKit that includes Pro without
        cloud coaching. To offer the three free coached
        runs once per eligible user, the app keeps a minimal local record of
        activation, used-run count and completion in protected storage and the
        device Keychain, mirrored to the paired Apple Watch. That record
        contains no health values or run identifiers, is separate from your
        workout history, and is not restored by deleting runs or reinstalling.
        The app also reads your StoreKit purchase history on the device to
        check eligibility; it is not sent to RunToMax. Apple processes payment
        and provides the app with purchase and entitlement status. RunToMax never receives your full card number, billing address,
        or Apple ID through StoreKit. Optional Sign in with Apple account sync
        uses a separate account identifier as explained above. The app does not
        use RevenueCat.
      </p>

      <h3>Bluetooth heart-rate monitors</h3>
      <p>
        If you pair a compatible Bluetooth heart-rate monitor, its name and
        peripheral identifier are stored locally for reconnection. Samples are
        used during the workout and may be written to Apple Health. Recorded
        workout heart-rate measurements are included if you enable optional
        account sync; the monitor name and peripheral identifier are not.
      </p>

      <h3>Camera and photos</h3>
      <p>
        If you take a photo from the run screen while recording a run on your
        iPhone, RunToMax opens the camera and saves the photo to your Photos
        library. If you choose to put a photo on a share card, RunToMax shows
        the photos you took during that run so you can pick one. Story cards
        and videos are saved to Photos only when you choose to save them.
        Your photos stay on your iPhone: RunToMax does not upload them, and
        they are not part of cloud coaching, analytics or account sync. Camera
        and Photos access are asked for only when you use these features, and
        you can change them in iOS Settings.
      </p>

      <h3>Apple Music</h3>
      <p>
        While you record a run on your iPhone, RunToMax can show the song
        playing in Apple Music, with its artwork, and let you pause, play or
        skip it from the run screen. Apple Music access is asked for only when
        you tap to show your music there. RunToMax reads what is playing at
        that moment and does not store, upload or analyse your music, your
        library or your listening history. You can turn this access off in
        iOS Settings.
      </p>

      <h3>Apple Watch, iPhone, and widgets</h3>
      <p>
        WatchConnectivity and the shared App Group transfer workout data and
        settings between your Apple devices. Widgets read local Apple Health
        and App Group data. These features do not send your training history to
        a RunToMax account server.
      </p>
      <p>
        Workout-detail archives, the per-run records the Apple Watch sends to
        your iPhone, use iOS data protection and are included in your own
        iCloud or computer device backup, so restoring that backup can preserve
        each run&apos;s type and analysis. iCloud backups are encrypted.
        Computer backup encryption is optional; we recommend enabling it.
        Your backups are controlled by your device and backup settings and are
        not themselves sent to a RunToMax server. Optional account sync is a
        separate service for the selected training archive described above.
        Deleting your data in RunToMax removes these
        archives from the device; device backups made earlier keep them until
        you delete or replace those backups. Derived fingerprints, generated coaching caches,
        imported-run files, RPE ratings, plan execution feedback, and manually
        entered sleep also use iOS data protection and are excluded from
        device backups. After reinstalling or restoring a device, that data
        may be rebuilt from Apple Health or recovered from the Watch where
        available. Imported runs that were not written to Apple Health may
        need to be imported again. Apple Health backup and synchronization are
        controlled separately by Apple and your device settings.
      </p>

      <h3>Consent-based product analytics</h3>
      <p>
        RunToMax uses{" "}
        <a href="https://posthog.com" target="_blank" rel="noreferrer">
          PostHog
        </a>{" "}
        US Cloud only after you explicitly opt in. Analytics may include a
        random installation identifier, app, build and device information,
        categorical feature events, and categorical or broad-bucket fitness
        and coaching events. Examples include workout type, broad completion
        ranges, training-plan feedback, and whether you confirmed or corrected
        an interpretation. RunToMax configures PostHog not to use the request
        IP for geolocation. Autocapture is off, and session replay is disabled
        in production.
      </p>
      <p>
        We do not send your name, email, exact pace, distance, heart-rate or
        sleep values, location, route, workout identifier or workout time, or
        coaching text to PostHog. You can turn analytics off at any time in
        Settings → Privacy → Optional analytics.
        See PostHog&apos;s{" "}
        <a href="https://posthog.com/privacy" target="_blank" rel="noreferrer">
          Privacy Policy
        </a>
        .
      </p>

      <h2>Website</h2>
      <p>With your consent, this website uses Google Analytics to understand website visits and usage. Google receives information such as pages viewed, browser and device information, approximate location, and referral source. On the homepage, guides and other website pages, we also measure which page and which link you use to open RunToMax in the App Store. Google Analytics uses cookies to distinguish visits. We do not send your workout or health data to website analytics.</p>
      <p>You can accept or reject analytics using the website banner, or change your choice using Analytics settings. If you reject analytics, the Google Analytics tag is not loaded. Withdrawing consent stops future collection and removes first-party Google Analytics cookies. Your choice is stored in your browser. Google may process information outside your country; see <a href="https://policies.google.com/privacy">Google’s privacy policy</a>. Contact <a href={CONTACT_MAILTO}>{CONTACT_EMAIL}</a> about website privacy.</p>
      <p>Links to the App Store are handled by Apple under Apple&apos;s privacy policy.</p>

      <h2>What App Store version 1.4 does not use</h2>
      <ul>
        <li>No advertising, IDFA, or third-party advertising trackers.</li>
        <li>
          No import of Strava activities. The optional{" "}
          <a href="#strava">Strava connection</a> only sends your runs to Strava.
        </li>
        <li>No RevenueCat subscription processing.</li>
        <li>No separate AI Coaching subscription.</li>
        <li>
          No RunToMax email/password account. Optional training-history sync
          with Sign in with Apple requires your opt-in.
        </li>
        <li>No contacts or calendar access.</li>
      </ul>

      <h2>Service providers</h2>
      <ul>
        <li>
          <strong>Apple</strong> — HealthKit, Core Location, Maps (including the
          flyover&apos;s satellite imagery), WeatherKit,
          StoreKit, WatchConnectivity, Sign in with Apple for optional account
          sync, and App Store services ({" "}
          <a
            href="https://www.apple.com/legal/privacy/"
            target="_blank"
            rel="noreferrer"
          >
            privacy
          </a>
          ).
        </li>
        <li>
          <strong>Google</strong> — optional website analytics after you accept,
          and paid Gemini processing, only after an
          eligible Pro subscriber explicitly enables cloud coaching ({" "}
          <a
            href="https://policies.google.com/privacy"
            target="_blank"
            rel="noreferrer"
          >
            privacy
          </a>
          ).
        </li>
        <li>
          <strong>Amazon Web Services</strong> — the public Terrain Tiles
          dataset behind the flyover&apos;s Terrain mode and Elevation for
          routes, each only after you choose
          it ({" "}
          <a href="https://aws.amazon.com/privacy/" target="_blank" rel="noreferrer">
            privacy
          </a>
          ).
        </li>
        <li>
          <strong>Esri</strong> — World Imagery for the satellite ground mode
          in versions before 1.3.2, only after you chose it ({" "}
          <a href="https://www.esri.com/en-us/privacy/overview" target="_blank" rel="noreferrer">
            privacy
          </a>
          ).
        </li>
        <li>
          <strong>PostHog US Cloud</strong> — minimized product analytics, only
          after opt-in ({" "}
          <a href="https://posthog.com/privacy" target="_blank" rel="noreferrer">
            privacy
          </a>
          ).
        </li>
      </ul>

      <p>
        <strong>Cloudflare</strong> also provides processing and EU-configured
        storage for optional account sync, with global service and security
        processing as explained in the <a href="#training-sync">sync disclosure</a>.
        {" "}The optional Garmin Connect service also uses Cloudflare hosting
        and storage; Garmin receives the workouts you choose to send, as
        described in the <a href="#garmin">Garmin disclosure</a>. The optional
        Strava connection uses a Cloudflare-hosted service for the
        authorization only, which stores no Strava data;{" "}
        <strong>Strava</strong> receives the runs you send, as described in
        the <a href="#strava">Strava disclosure</a>.
      </p>

      <h2>Retention and deletion</h2>
      <ul>
        <li>
          Deleting RunToMax removes its local settings and cached app data.
          Workouts in Apple Health remain until you delete them in the Health
          app. Uninstalling the app does not delete an optional sync account;
          use Delete sync account or contact us. Sync retention and pending
          deletion are detailed <a href="#training-sync">above</a>.
        </li>
        <li>
          The coaching proxy does not maintain a RunToMax training-history
          account or intentionally persist prompt and response content. Google
          may keep limited paid-service logs as described above.
        </li>
        <li>
          Disconnecting Strava deletes the Strava authorization, your Strava
          name and your Strava shoe list from your iPhone at once. Runs you
          sent stay in your Strava account until you delete them there.
        </li>
        <li>
          Turning analytics off stops future PostHog events. To request deletion
          of analytics associated with your random install identifier, contact
          us.
        </li>
        <li>
          Emails you send to us are kept only as long as needed to answer
          them and handle any follow-up; ask and we delete the thread.
        </li>
      </ul>

      <h2>Your rights</h2>
      <p>
        Depending on where you live, you may have rights to access, correct,
        delete, restrict, or object to processing of personal data. Most
        training data is already under your control on your device. For
        analytics, cloud-coaching or optional account-sync questions, or to
        request a copy of data held by RunToMax, email{" "}
        <a href={CONTACT_MAILTO}>{CONTACT_EMAIL}</a>.
      </p>

      <h2>Age eligibility</h2>
      <p>
        RunToMax 1.0 is intended only for adults aged 18 and older. We do not
        knowingly provide the app to or process personal information from
        anyone under 18, and parental consent does not make an under-18 person
        eligible for this release. The iPhone app fails closed until an adult
        eligibility result is established. On iOS 26 or later, you may use
        Apple&apos;s Declared Age Range service, which shares a coarse range rather
        than a birth date. RunToMax immediately reduces the response to an
        eligibility result and does not retain the range or its declaration
        source. If Apple&apos;s service is unavailable or declined, the app offers
        an explicit adult confirmation. The Apple Watch app requires the
        phone&apos;s current eligibility result before a workout can start, and
        complications hide cached run statistics until that result is current.
      </p>
      <p>
        If we learn that an under-18 person has used RunToMax or provided data,
        we will disable access and take appropriate steps to delete data under
        our control. Contact <a href={CONTACT_MAILTO}>{CONTACT_EMAIL}</a> for an
        age-eligibility or deletion concern.
      </p>

      <h2>International processing</h2>
      <p>
        Apple, Google, PostHog, and Cloudflare may process data outside your
        country, including in the United States. Their safeguards and transfer
        practices are described in the policies linked above. RunToMax
        minimizes what is sent and requires separate opt-in for cloud coaching,
        product analytics, and account sync. The EU storage configuration for
        sync does not restrict all Cloudflare processing to the EU; its transfer
        safeguards are linked in the sync disclosure.
      </p>

      <h2>Security</h2>
      <p>
        Apple Health protects health and route data on your devices. Network
        requests use HTTPS. Cloud coaching uses a server-side credential rather
        than embedding a Gemini secret in the app. The proxy validates request
        shape, applies a strict body-size ceiling, and uses a capped credential.
        No system is perfectly secure; if we
        learn of an incident that requires notice, we will notify affected users
        as required by law.
      </p>

      <section lang="fr" aria-labelledby="synchronisation">
        <h2 id="synchronisation">Synchronisation du compte — français</h2>
        <p>
          Cette information complète la politique ci-dessus pour la
          synchronisation facultative.
          Elle reste désactivée tant que vous ne choisissez pas de connecter votre compte.
          Vous pouvez utiliser RunToMax sans compte de synchronisation.
          Le responsable est Hidai Bar-Mor, développeur indépendant de RunToMax.
          Contact : <a href={CONTACT_MAILTO}>{CONTACT_EMAIL}</a>.
        </p>
        <p>
          En choisissant Continuer avec Apple à côté de l’explication, vous
          consentez à l’enregistrement des données décrites ici par RunToMax
          pour les retrouver après une réinstallation ou un changement de
          téléphone, y compris au transfert de vos données de santé. Les envois
          se font ensuite automatiquement lorsque la connexion et iOS le
          permettent, sans accord demandé à chaque envoi. Les autorisations
          Santé, d’analyse d’utilisation et de coaching par IA sont distinctes.
          La synchronisation n’active ni l’analyse ni le coaching par IA, et
          la restauration ne rétablit pas ces autorisations sur un nouveau téléphone.
        </p>
        <p>
          L’archive comprend les détails et résumés des séances, leurs mesures
          de fréquence cardiaque, l’allure, la cadence, le dénivelé, les temps
          de passage et intervalles, les plans et leur progression, vos
          évaluations d’effort, certains réglages, ainsi que les récits brefs
          de séances et les décisions de coaching enregistrées, dont les
          changements de plan acceptés. Le profil de santé comprend le poids,
          l’année de naissance, le sexe biologique, les réglages de fréquence
          cardiaque maximale, au repos et au seuil, l’allure au seuil et le
          VO₂ max saisi manuellement. Les réponses enregistrées concernant les
          pauses, les gênes ou la reprise après blessure, les jours et objectifs
          d’entraînement, les unités, les préférences Watch prises en charge,
          les chaussures et les noms de séances ou de plans sont aussi inclus.
        </p>
        <p>
          Le tracé GPS des sorties importées depuis Garmin Connect est inclus,
          pour retrouver leurs cartes après une restauration. Sont exclus les
          autres coordonnées et tracés GPS bruts (les tracés Apple Santé
          restent sur vos appareils), tout ce qui est lu sur Strava (RunToMax
          n’importe pas d’activités Strava), le prénom du profil,
          l’avatar et les données Contacts, les journaux de diagnostic des
          capteurs, les données Apple Weather, les archives distinctes des
          mesures quotidiennes de VFC, de fréquence cardiaque au repos et de
          sommeil, ainsi que les raisons détaillées des anciennes décisions de
          coaching. Les réglages enregistrés de fréquence cardiaque au repos
          et les autres réglages physiologiques restent inclus. Ce n’est pas
          une copie complète d’Apple Santé. La restauration récupère la dernière
          synchronisation terminée ; un envoi inachevé ou des données perdues
          avant l’activation peuvent ne pas être récupérables.
        </p>
        <p>
          Se connecter avec Apple fournit l’identifiant permettant de retrouver
          votre compte. Nous ne demandons ni votre nom ni votre adresse e-mail
          à Apple. Un identifiant de compte protégé dérivé de cet identifiant
          Apple, les informations de compte et de consentement, des justificatifs
          Apple chiffrés, les sessions et des compteurs de requêtes de courte
          durée servent à l’authentification et à la sécurité. L’identifiant
          reste lié à vous : son hachage ne rend pas vos données anonymes.
          Reconnectez-vous avec le même compte Apple pour retrouver l’historique.
        </p>
        <p>
          Cloudflare traite et stocke ces données pour notre compte. Les
          transferts utilisent HTTPS. Le service chiffre les objets
          d’entraînement, l’index de l’archive et les jetons de renouvellement
          Apple avant stockage. RunToMax détient les clés et peut déchiffrer
          ces données pour une restauration authentifiée : ce n’est pas un
          chiffrement de bout en bout. Les objets d’entraînement et la base
          des comptes utilisent un stockage Cloudflare configuré pour l’Union
          européenne. Les Workers Cloudflare et les traitements de sécurité
          associés peuvent opérer dans le monde entier ; le stockage dans l’UE
          ne signifie donc pas que tous les traitements y ont lieu. Voir la
          <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noreferrer"> politique de confidentialité de Cloudflare</a>
          {" "}et son <a href="https://www.cloudflare.com/cloudflare-customer-dpa/" target="_blank" rel="noreferrer">accord de traitement des données</a>,
          notamment les garanties concernant les transferts internationaux.
          Les données servent à restaurer l’historique et à faire fonctionner
          et sécuriser la synchronisation, pas à la publicité, au suivi, à
          l’analyse d’utilisation ou à l’entraînement de modèles d’IA. Le
          service de synchronisation n’envoie pas l’archive à Google ou PostHog.
        </p>
        <p>
          Désactivez Synchronisation automatique dans Réglages → Compte et
          synchronisation pour retirer votre consentement aux nouveaux envois.
          L’historique déjà sauvegardé reste dans le compte jusqu’à sa
          suppression. Supprimer le compte de synchronisation efface l’historique
          du serveur et conserve l’entraînement sur ce téléphone. Supprimer mes
          données efface aussi les données locales de l’app, avec un choix
          distinct pour les séances RunToMax dans Apple Santé. Aucune de ces
          actions ne résilie un abonnement App Store. Désinstaller l’app ne
          supprime pas le compte de synchronisation.
        </p>
        <p>
          Dès que le service accepte une demande de suppression du compte, il
          bloque l’accès normal et les nouveaux envois avant le nettoyage. Si
          le nettoyage ou la révocation des justificatifs Apple échoue, la
          suppression reste en attente et fait l’objet de nouvelles tentatives ;
          l’app indique cet état. Après un nettoyage réussi, des informations
          minimales de suppression sont conservées pour empêcher les envois
          tardifs de recréer les données. Leur suppression est prévue 90 jours
          après la fin du nettoyage, sous réserve d’une dernière vérification
          réussie. Les informations de nettoyage en attente et les justificatifs
          nécessaires à la révocation restent conservés jusqu’au succès des
          nouvelles tentatives ; 90 jours n’est pas un maximum en cas d’échec
          non résolu. Les informations de suppression terminée ne contiennent
          pas d’archive de séances. En fonctionnement normal, les objets de
          plus de sept jours qui ne sont plus référencés par l’archive courante
          peuvent être supprimés.
        </p>
        <p>
          L’historique de restauration de la base Cloudflare peut conserver
          d’anciennes données de la base jusqu’à 30 jours, selon l’offre Cloudflare,
          après leur suppression de la base active. Ces copies sont distinctes du service actif et ne
          rendent pas les objets d’entraînement supprimés accessibles dans
          l’app. Ce délai ne garantit pas l’effacement physique de toutes les
          copies de stockage gérées par l’hébergeur. Pour accéder à vos données,
          les corriger, en obtenir une copie ou demander de l’aide pour les
          supprimer, contactez <a href={CONTACT_MAILTO}>{CONTACT_EMAIL}</a>.
        </p>
      </section>

      <section lang="fr" aria-labelledby="statistiques">
        <h2 id="statistiques">Statistiques facultatives — français</h2>
        <p>
          Les statistiques d’utilisation sont désactivées par défaut. RunToMax
          n’utilise{" "}
          <a href="https://posthog.com" target="_blank" rel="noreferrer">
            PostHog
          </a>{" "}
          (US Cloud, hébergé aux États-Unis) qu’après votre accord explicite.
          Les statistiques peuvent comprendre un identifiant d’installation
          aléatoire, des informations sur l’app, sa version et l’appareil, des
          événements d’utilisation des fonctions par catégorie, ainsi que des
          événements de forme et de coaching par catégorie ou par grande
          tranche. Par exemple : le type de séance, de grandes tranches de
          réalisation, vos retours sur le plan d’entraînement, et le fait que
          vous ayez confirmé ou corrigé une interprétation. Ces événements
          peuvent être reliés à la même installation dans le temps. RunToMax
          configure PostHog pour ne pas utiliser l’adresse IP de la requête à
          des fins de géolocalisation. La capture automatique est désactivée,
          et l’enregistrement de session est désactivé dans la version publiée.
        </p>
        <p>
          Nous n’envoyons à PostHog ni votre nom, ni votre adresse e-mail, ni
          vos valeurs exactes d’allure, de distance, de fréquence cardiaque ou
          de sommeil, ni votre position, ni vos tracés, ni l’identifiant ou
          l’heure d’une séance, ni le texte des conseils. Vous pouvez désactiver
          les statistiques à tout moment dans Réglages → Confidentialité →
          Statistiques facultatives. La désactivation arrête l’envoi de
          nouveaux événements à PostHog. Pour demander la suppression des
          statistiques associées à votre identifiant d’installation aléatoire,
          contactez <a href={CONTACT_MAILTO}>{CONTACT_EMAIL}</a>.
        </p>
        <p>
          PostHog peut traiter ces données en dehors de votre pays, notamment
          aux États-Unis. Ses garanties et ses pratiques de transfert sont
          décrites dans sa{" "}
          <a href="https://posthog.com/privacy" target="_blank" rel="noreferrer">
            politique de confidentialité
          </a>
          . Les autorisations de statistiques, de coaching par IA et de
          synchronisation du compte sont distinctes : accepter l’une n’active
          pas les autres.
        </p>
      </section>

      <section lang="fr" aria-labelledby="strava-fr">
        <h2 id="strava-fr">Connexion Strava — français</h2>
        <p>
          À partir de la version 1.4.5 de l’App Store, une connexion Strava
          facultative est proposée en accès anticipé à un nombre limité de
          coureurs. Les versions précédentes de l’App Store ne la proposent
          pas. Se connecter et envoyer ses sorties vers Strava est gratuit et
          ne fait pas partie de Pro.
        </p>
        <p>
          <strong>Ce que RunToMax envoie à Strava.</strong> Les sorties que
          vous enregistrez avec RunToMax, sous forme de fichier : parcours,
          altitude, durée, distance, allure, tours, fréquence cardiaque,
          calories et, lorsqu’elles ont été enregistrées, cadence, puissance
          et technique de course. Une sortie sur tapis est envoyée sous forme
          de résumé : nom, durée et distance. Une sortie est envoyée quand
          vous le demandez, ou automatiquement après chaque
          sortie tant que l’envoi automatique est activé. Si vous activez
          l’association des chaussures, RunToMax indique aussi la paire sur
          les activités qu’il a envoyées.
        </p>
        <p>
          <strong>Ce que RunToMax lit sur Strava.</strong> Votre nom, pour
          afficher le compte connecté, et votre liste de chaussures seulement
          si vous activez l’association des chaussures, qui demande une
          autorisation de plus à Strava. RunToMax n’importe pas vos activités
          Strava.
        </p>
        <p>
          <strong>Conservation.</strong> Strava gère votre connexion et vos
          autorisations ; RunToMax ne demande ni ne reçoit jamais votre mot de
          passe Strava. L’autorisation est conservée dans le trousseau de
          votre iPhone. Votre nom Strava est gardé sur votre iPhone sept jours
          au plus entre deux lectures, et votre liste de chaussures 48 heures
          au plus. Rien de ce que l’app lit sur Strava n’est conservé sur les
          serveurs de RunToMax, inclus dans la synchronisation du compte,
          envoyé à Google Gemini ou à un autre service d’IA, utilisé à des fins
          statistiques, ni combiné à d’autres données.
        </p>
        <p>
          Pour la connexion et le renouvellement de l’autorisation, l’app
          passe par un service RunToMax hébergé chez Cloudflare, afin de ne
          pas contenir la clé secrète de la connexion. Ce service renvoie le
          résultat à votre iPhone sans le conserver. Strava peut aussi lui
          signaler des événements de votre compte, par exemple une nouvelle
          activité ou une autorisation retirée. Le service accuse réception
          de chaque signalement et n’en garde que la nature et l’heure dans
          un journal technique : aucun identifiant d’athlète ou d’activité,
          et rien du contenu du signalement.
        </p>
        <p>
          <strong>Arrêter et supprimer.</strong> Dans l’app, ouvrez{" "}
          <strong>Réglages → Connexions → Strava</strong> et touchez{" "}
          <strong>Déconnecter</strong>, ou retirez RunToMax dans vos{" "}
          <a href="https://www.strava.com/settings/apps" target="_blank" rel="noreferrer">
            réglages Strava
          </a>
          . La déconnexion retire l’accès de RunToMax sur Strava et supprime
          l’autorisation et les données Strava de votre iPhone, et l’app vous
          le confirme. <strong>Supprimer mes données</strong>, dans Réglages,
          fait de même. Les sorties déjà envoyées restent dans votre compte
          Strava jusqu’à ce que vous les y supprimiez. Pour accéder à vos
          données, en obtenir une copie, les supprimer ou demander de l’aide,
          contactez <a href={CONTACT_MAILTO}>{CONTACT_EMAIL}</a>.
        </p>
        <p>
          Des versions de test antérieures pouvaient importer des sorties
          depuis Strava. La version 1.4.5 retire ces sorties importées de
          votre iPhone et vous en informe une fois.
        </p>
        <p>
          Strava peut surveiller et collecter des données d’utilisation sur
          l’usage que RunToMax fait de l’API Strava, et les utiliser à toute
          fin commerciale, interne ou externe, notamment pour améliorer l’API
          et la plateforme Strava, assurer l’assistance aux développeurs ou
          aux utilisateurs, et veiller au respect de son contrat d’API. Strava
          traite les données de votre compte Strava selon sa propre{" "}
          <a href="https://www.strava.com/legal/privacy" target="_blank" rel="noreferrer">
            politique de confidentialité
          </a>
          .
        </p>
      </section>

      <h2>Changes to this policy</h2>
      <p>
        We may update this Privacy Policy as the product changes. The effective
        date above identifies the current version. Material changes will be
        announced in the app or by email when we have an appropriate address.
      </p>

      <h2>Contact</h2>
      <p>
        Questions, requests, or concerns:{" "}
        <a href={CONTACT_MAILTO}>{CONTACT_EMAIL}</a>.
      </p>
    </LegalLayout>
  );
}
