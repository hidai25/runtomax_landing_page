import Link from "next/link";
import type { Metadata } from "next";
import PageShell from "@/app/_components/PageShell";
import { pageMetadata } from "@/app/_lib/site";

const path = "/plans/beginner-half-marathon-12-weeks/";
const store = "https://apps.apple.com/app/apple-store/id6767669260?pt=126426469&ct=plan-beginner-half&mt=8";

export const metadata: Metadata = pageMetadata(path, {
  title: "Is a 12 week half marathon plan right for your first race?",
  description: "Compare week one with your recent running, check the long runs and race week, and decide whether a 12 week half marathon plan fits your life.",
  alternates: { canonical: path },
});

export default function BeginnerHalfPlan() {
  return (
    <PageShell
      lang="en"
      eyebrow="Choosing a plan · Half marathon"
      title="Is a 12 week half marathon plan right for your first race?"
      updated="2026-12-15"
      storeUrl={store}
      intro={
        <p>
          Open your running log before you open the plan. Look at a few ordinary weeks, including the ones
          when work got busy. How many days did you run, how far did you go, and how did you feel afterwards?
          That tells you more about the fit of week one than the word “beginner” on the cover.
        </p>
      }
    >
      <h2>Add up the first week</h2>
      <p>
        Imagine you usually run 15 km over three days. Your longest run is 8 km. You find a plan that starts
        with an 8 km Sunday run. Familiar enough. But the other three outings add up to 14 km. That makes
        <strong> 22 km in four outings</strong>, an extra day and 7 km more than you usually run.
      </p>
      <p>
        Use that example to spot a jump in the workload. Check whether you’d also be adding faster
        running or hills. If several things change at once, look for a gentler starting point or a later race.
        A coach can help you weigh those changes against your running history.
      </p>
      <h2>Can you fit the longest outing into a normal weekend?</h2>
      <p>
        Find the longest training run in the plan. Use your usual easy pace in the <Link href="/guides/running-pace-calculator/">running pace calculator</Link>,
        then allow time for any walk breaks, stops and getting home. Check what’s on the calendar the next day too.
        If the only way to make it fit is to run faster, the plan may be asking for more time than you have.
      </p>
      <h2>Check what the race week total includes</h2>
      <p>
        A small number beside the final week can mean the race is missing from the total. Look for the
        <a href="https://www.worldathletics.org/en/disciplines/road-running/half-marathon"> 21.0975 km race</a>
        before comparing it with earlier weeks. Separate the training you’ll do before the start from the race itself.
        The <Link href="/guides/half-marathon-pace-chart/">half marathon pace chart</Link> shows elapsed times for different finish goals.
      </p>
      <h2>What if I miss a week?</h2>
      <p>
        Leave the missed runs off the calendar while you review what comes next. If a busy week is likely to
        happen again, would a plan with fewer running days fit better? If pain stopped you, stop running until
        you’ve recovered. Seek prompt medical advice for severe pain and get persistent pain checked.
        The <a href="https://www.nhs.uk/live-well/exercise/knee-pain-and-other-running-injuries/">NHS guide to running injuries</a> explains when to seek help.
      </p>
      <h2>How can I compare a plan in RunToMax?</h2>
      <p>
        Choose your race distance, available days and time for the long run. Check the first week against your log.
        For a half marathon, the first week is free and later weeks require Pro. Sending sessions to a compatible
        Garmin watch also requires Pro. See <Link href="/guides/send-interval-workout-garmin-connect/">how to check a session on your watch</Link>.
      </p>
      <p className="text-sm text-zinc-400">
        For adults aged 18 and over. A calendar can help you compare training demands. It cannot tell you whether
        you’re medically ready to race. If you have an injury or health concerns, ask a healthcare professional before starting.
      </p>
    </PageShell>
  );
}
