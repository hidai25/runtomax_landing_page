import Link from "next/link";
import GuideDetails from "@/app/_components/GuideDetails";
import PageShell from "@/app/_components/PageShell";
import { guides } from "@/app/_lib/guides";
import { GUIDE_STORE_URL, pageMetadata } from "@/app/_lib/site";

const guide = guides.watchPlanOptions;

export const metadata = pageMetadata(guide.path, {
  title: guide.title,
  description: guide.description,
  alternates: { canonical: guide.path },
  robots: guide.published ? undefined : { index: false, follow: false },
  openGraph: { type: "article", publishedTime: guide.published ?? undefined, modifiedTime: guide.updated },
});

export default function WatchPlanOptionsGuide() {
  return (
    <PageShell lang="en" eyebrow="Running guides · Apple Watch" title={guide.title}
      updated={guide.updated} storeUrl={GUIDE_STORE_URL}
      intro={<p>When you switch running apps, check what you want to see on your wrist tomorrow. If you already have a session, your watch can time it. If you need someone to plan the week, compare the calendar, what’s included and what happens when the trial ends.</p>}>
      <h2>I want a free plan for my half marathon</h2>
      <p>Ask your running club whether it has a free plan you can review. Compare the first week with what you usually run and check what happens if you miss a session. A free download can still require payment for the rest of the plan.</p>
      <p>Check the watch before leaving your phone at home. Look for the right day, the recoveries and any audio you need. Some features vary by device, country and subscription.</p>

      <h2>My club sends me the session. I just want the watch to count the reps.</h2>
      <p>Use the session your coach sent you. In Apple’s Workout app, open Outdoor Run and create a custom workout. Set Work and Recovery to match the session, then check the warmup, repeat count and cooldown on the watch.</p>
      <p>There’s no coaching subscription for this. You or your coach still choose what goes on the calendar. If you’d rather build the session on a bigger screen, Apple’s Fitness app on iPhone can sync custom workouts to a paired watch running watchOS 26 or later. <a href="https://support.apple.com/en-us/guide/iphone/iphbcd56be45/ios">Apple’s instructions for building the workout.</a></p>

      <h2>I want a plan built for me, with the next rep on my wrist</h2>
      <p>We make RunToMax. During setup, <strong>First 5K</strong> and <strong>Back to running</strong> include the whole beginner plan for free. A race plan has different terms.</p>
      <p>If you’re working toward a faster 10K or a half marathon, week one of the plan is free. Later weeks need Pro. A race that’s close enough to start you in a later week can put you in the paid part immediately.</p>
      <p>During a structured session, the RunToMax watch app shows the target, the countdown and the next step. That’s what to try on your first interval day if looking at your phone between reps is the thing you want to give up. <Link href={guides.intervals.path}>See how a RunToMax interval workout gets to your watch.</Link></p>
      <p>Compare the renewal period and total price shown in your own storefront before starting a trial. <a id="app-store-plan-comparison" href={GUIDE_STORE_URL}>Check RunToMax plans and prices on the App Store</a>.</p>
      <GuideDetails guide={guide} />
    </PageShell>
  );
}
