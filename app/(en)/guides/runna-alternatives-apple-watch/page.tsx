import Link from "next/link";
import GuideDetails from "@/app/_components/GuideDetails";
import PageShell from "@/app/_components/PageShell";
import { guides } from "@/app/_lib/guides";
import { GUIDE_STORE_URL, pageMetadata } from "@/app/_lib/site";

const guide = guides.runnaAlternatives;

export const metadata = pageMetadata(guide.path, {
  title: guide.title,
  description: guide.description,
  alternates: { canonical: guide.path },
  robots: guide.published ? undefined : { index: false, follow: false },
  openGraph: { type: "article", publishedTime: guide.published ?? undefined, modifiedTime: guide.updated },
});

export default function RunnaAlternativesGuide() {
  return (
    <PageShell lang="en" eyebrow="Running guides · Apple Watch" title={guide.title}
      updated={guide.updated} storeUrl={GUIDE_STORE_URL}
      intro={<p>If you’re leaving Runna and want tomorrow’s run ready on your wrist, start with what you’d miss. <strong>Nike Run Club</strong> has free race plans with a coach in your ear. <strong>Apple’s Workout app</strong> can cue the intervals from a plan you already own. <strong>RunToMax</strong> builds a plan from your running history, with two beginner plans free all the way through.</p>}>
      <h2>I want a free plan for my half marathon</h2>
      <p>Start with Nike Run Club. Nike publishes a half marathon plan with easy runs, speed sessions and long runs. On a day when the schedule calls for a long run, you can take a Guided Run along and hear a coach talk you through it. You can also read the schedule before committing to the app. <a href="https://www.nike.com/running/half-marathon-training-plan">See Nike’s half marathon plan.</a></p>
      <p>Check availability before race week. Nike lists in-app plans in the US, UK and France, among other countries. Guided Runs also vary by country. Open Nike Run Club on your watch while your phone is nearby and check that the run you want is there before you leave. <a href="https://apps.apple.com/us/app/nike-run-club-running-coach/id387771637?platform=watch">Nike’s Apple Watch listing and country details.</a></p>

      <h2>My club sends me the session. I just want the watch to count the reps.</h2>
      <p>Say Tuesday’s email says “6 × 2 minutes, with a minute of easy jogging between efforts.” In Apple’s Workout app, make an Outdoor Run with a two-minute work step and a one-minute recovery. Repeat the pair five times, then add the last two-minute effort. That way the sixth rep takes you straight into your cooldown. Save the workout and it’s ready the next time your club runs the same session.</p>
      <p>There’s no coaching subscription for this. You or your coach still choose what goes on the calendar. If you’d rather build the session on a bigger screen, Apple’s Fitness app on iPhone can sync custom workouts to a paired watch running watchOS 26 or later. <a href="https://support.apple.com/en-us/guide/iphone/iphbcd56be45/ios">Apple’s instructions for building the workout.</a></p>

      <h2>I want a plan built for me, with the next rep on my wrist</h2>
      <p>We make RunToMax. If you’re starting out, choose <strong>First 5K</strong> or <strong>Back to running</strong> during setup. The whole plan is free, including the day’s scheduled session on Apple Watch. That distinction matters if you’ve seen older advice about free beginner plans. <a href="https://support.runna.com/en/articles/15396688-new-to-running-and-return-to-running-plans">Runna moved its New to Running and Return to Running plans into its subscription on June 5, 2026</a>.</p>
      <p>If you’re working toward a faster 10K or a half marathon, week one of the plan is free. Later weeks need Pro. A race that’s close enough to start you in a later week can put you in the paid part immediately.</p>
      <p>During a structured session, the RunToMax watch app shows the target, the countdown and the next step. That’s what to try on your first interval day if looking at your phone between reps is the thing you want to give up. <Link href={guides.intervals.path}>See how a RunToMax interval workout gets to your watch.</Link></p>
      <p>For a US price comparison, RunToMax Pro was <strong>$5.99 monthly or $29.99 yearly</strong> and standalone Runna was <strong>$19.99 monthly or $119.99 yearly</strong> on December 11, 2026. Prices vary by country. If Runna’s scheduled workouts and spoken pace cues already suit you, those are worth weighing against the price difference. <a href="https://www.runna.com/pricing">Runna pricing</a> · <a id="app-store-plan-comparison" href={GUIDE_STORE_URL}>RunToMax plans and pricing on the App Store</a>.</p>
      <GuideDetails guide={guide} />
    </PageShell>
  );
}
