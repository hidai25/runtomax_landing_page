import type { Metadata } from "next";
import Link from "next/link";
import GuideDetails from "@/app/_components/GuideDetails";
import { guides } from "@/app/_lib/guides";
import { GUIDE_STORE_URL, pageMetadata } from "@/app/_lib/site";

const guide = guides.firstFiveK;

export const metadata: Metadata = pageMetadata(guide.path, {
  title: guide.title,
  description: guide.description,
  alternates: { canonical: guide.path },
  openGraph: { type: "article", publishedTime: guide.published, modifiedTime: guide.updated },
});

export default function FirstFiveKGuide() {
  return (
    <main className="min-h-screen bg-black text-white">
      <nav aria-label="Primary" className="border-b border-white/10 px-6 py-5">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-4">
          <Link href="/" className="font-bebas text-2xl" aria-label="RunToMax home">RUNTO<span className="text-[#1FE26C]">MAX</span></Link>
          <a id="app-store-nav" href={GUIDE_STORE_URL} className="text-sm">Get the app</a>
        </div>
      </nav>
      <article className="mx-auto max-w-3xl px-6 py-12">
        <Link href="/guides/" className="mb-8 inline-block text-sm text-zinc-400 hover:text-white">← All guides</Link>
        <h1 className="text-balance font-bebas text-5xl uppercase leading-none md:text-7xl">{guide.title}</h1>
        <GuideDetails guide={guide} />

        <div className="legal-prose mt-8 text-base leading-relaxed text-zinc-300">
          <p className="text-lg">If you can run for a minute and then need to walk, you can start here. Apple’s Workout app can time both parts for you. If you’d like a plan that tells you what to run each day, <a href="#first-5k">choose First 5K during RunToMax setup</a>. Every week of that plan is free.</p>

          <h2>What should I put on my watch for the first run?</h2>
          <p>The first outing in the NHS nine-week plan takes just under half an hour. Only eight minutes of that are running. To find the schedule, open <a href="https://www.nhs.uk/better-health/">NHS Better Health</a> and select <strong>Get running with Couch to 5K</strong>.</p>
          <figure className="my-7 rounded-2xl border border-white/15 bg-zinc-950 p-5 sm:p-7">
            <figcaption className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="font-semibold text-white">Week 1 · Run 1</span>
              <span className="font-mono text-sm text-[#1FE26C]">28:30 total</span>
            </figcaption>
            <div aria-hidden="true" className="my-5 flex h-7 gap-px overflow-hidden rounded">
              <span className="flex-[5] bg-zinc-600" />
              {Array.from({ length: 7 }, (_, i) => (
                <span key={i} className="flex flex-[2.5] gap-px">
                  <span className="flex-1 bg-[#1FE26C]" />
                  <span className="flex-[1.5] bg-zinc-600" />
                </span>
              ))}
              <span className="flex-1 bg-[#1FE26C]" />
              <span className="flex-[5] bg-zinc-600" />
            </div>
            <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-3 text-sm leading-relaxed sm:text-base">
              <dt className="font-mono">00:00</dt><dd>Walk for 5 minutes to warm up.</dd>
              <dt className="font-mono">05:00</dt><dd><strong>Run for 1 minute</strong>, then walk for 90 seconds. Do this pair 7 times in total.</dd>
              <dt className="font-mono">22:30</dt><dd><strong>Run for 1 more minute.</strong></dd>
              <dt className="font-mono">23:30</dt><dd>Walk for 5 minutes to cool down.</dd>
            </dl>
          </figure>
          <p>That last minute is easy to miss when you’re setting up the watch. If the workout totals 27:30, add one more run after the repeats.</p>

          <h2>How do I set run and walk intervals on Apple Watch?</h2>
          <p>In <a href="https://support.apple.com/guide/watch/create-a-custom-workout-apd66fcd5c5c/watchos">Workout on your watch</a>, scroll to <strong>Outdoor Run</strong> and tap <strong>Goals → Custom → +</strong>. Set a five-minute warmup. Tap <strong>Add</strong> to enter a one-minute run as <strong>Work</strong> and a 90-second walk as <strong>Recovery</strong>. Select both steps for seven repeats, add the final run and the five-minute cooldown, then tap <strong>Create Workout</strong>.</p>
          <p>For this many repeats, it’s easier to use the bigger screen. If your watch runs watchOS 26 or later, you can <a href="https://support.apple.com/guide/iphone/customize-a-workout-iphbcd56be45/27/ios/27">build the workout in Fitness on iPhone</a> and it syncs to your watch.</p>
          <ol className="mb-6 list-decimal space-y-3 pl-6">
            <li>Open <strong>Fitness → Workout</strong>. Find <strong>Outdoor Run</strong>, then tap <strong>Goals → Custom → +</strong>.</li>
            <li>Set <strong>Warmup</strong> to 5 minutes. Tap <strong>Add Step → Work → Time</strong> and enter 1:00. Add a <strong>Recovery</strong> step of 1:30.</li>
            <li>Use <strong>Add Repeat</strong> to group those two steps for 7 rounds. Outside that group, add one last 1:00 <strong>Work</strong> step. Set <strong>Cooldown</strong> to 5 minutes.</li>
            <li>Name it <strong>Week 1</strong> and tap <strong>Done</strong>. On the watch, start that saved workout from <strong>Outdoor Run → Goals → Custom</strong>.</li>
          </ol>
          <p><strong>Missed the switch?</strong> Turn the Digital Crown to <strong>Up Next</strong>. You’ll see how much time is left and what follows. When Recovery starts, keep the workout running while you walk. Pausing freezes the countdown too.</p>
          <p>The NHS plan uses that same workout three times in week one, with a rest day between runs. Save it once and use it again. In week two, the running stretches grow to 90 seconds and the walks to two minutes. The NHS schedule gives you the new repeat count each week.</p>

          <h2 id="first-5k" className="scroll-mt-6">Can I get a free 5K training plan without building each workout?</h2>
          <p>Yes. RunToMax has its own beginner plan for adults. Your first session might be an easy run measured in kilometres or miles. The timed workout above is a separate option.</p>
          <ol className="mb-6 list-decimal space-y-3 pl-6">
            <li>During setup on your iPhone, look for <strong>What are you training for?</strong> Choose <strong>First 5K</strong>, the row marked <strong>Start from zero</strong>.</li>
            <li>Finish setting up your week. Check that the plan offers all weeks free, then tap <strong>Start my plan</strong>.</li>
            <li>On a scheduled run day, open RunToMax on both devices while they’re together. On your watch, open <strong>Today’s plan</strong>, check the session and tap <strong>Use planned</strong>. Follow the prompts to start recording.</li>
          </ol>
          <p><strong>What happens after week one?</strong> Your First 5K plan stays free without a trial. If you see an offer for just one free week, check your goal. Picking <strong>A race</strong> and entering 5K creates a different plan.</p>
          <p><a id="app-store-first-5k" href={GUIDE_STORE_URL}>Get RunToMax and choose First 5K</a></p>

          <h2>Can I leave my iPhone at home?</h2>
          <p>Yes. Check that the right session is on your watch before you go. If you’re taking headphones, <Link href={guides.withoutPhone.path}>check that your music plays from the watch</Link> too. Record the run in whichever app has your workout. You only need to start it once.</p>

          <h2>What if I run for 30 minutes and still haven’t covered 5K?</h2>
          <p>The NHS plan builds up to 30 minutes of running. At 7 minutes per kilometre, that’s about 4.3 km. At the same pace, 5K takes 35 minutes. You can finish the session as planned and count it as a full run. The distance can come later.</p>
          <p>Wondering how long 5K would take at your usual pace? Choose <strong>Pace per km</strong> or <strong>Pace per mile</strong> in the <Link href={guides.paceCalculator.path}>running pace calculator</Link>.</p>
          <p>Already covering the distance? Here’s how to decide <Link href={guides.firstTenK.path}>whether to aim for a faster 5K or your first 10K</Link>.</p>
        </div>
        <a id="app-store-bottom" href={GUIDE_STORE_URL} className="mt-5 inline-block rounded-full bg-[#1FE26C] px-6 py-3 text-center font-semibold text-black">Get the free First 5K plan</a>
        <p className="mt-3 text-sm text-zinc-400">For runners aged 18 and over. No subscription needed for First 5K.</p>
      </article>
      <footer className="border-t border-zinc-900 px-6 py-8 text-center text-sm text-zinc-400">
        <Link href="/privacy/">Privacy</Link><span className="mx-4">·</span><Link href="/support/">Support</Link>
      </footer>
    </main>
  );
}
