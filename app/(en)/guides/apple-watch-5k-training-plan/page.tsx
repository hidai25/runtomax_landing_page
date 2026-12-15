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
          <p className="text-lg">If you’d like the watch to tell you when to run and when to walk, you can set those reminders in Apple’s Workout app for free. If you’d like a plan that puts sessions on your calendar, <a href="#first-5k">choose First 5K in RunToMax</a>. All weeks of that plan are free.</p>

          <h2>How do I set run and walk intervals on Apple Watch?</h2>
          <p>Start with the times you want to use. Check where the last walk goes before you save. If you’ve already put it inside the repeat, adding the same walk as a cooldown gives you two walks back to back.</p>
          <ol className="mb-6 list-decimal space-y-3 pl-6">
            <li>Open <a href="https://support.apple.com/guide/watch/create-a-custom-workout-apd66fcd5c5c/watchos">Workout on your watch</a>. Find <strong>Outdoor Run</strong> and tap <strong>Goals → Custom → +</strong>.</li>
            <li>Choose your warmup. Tap <strong>Add</strong> and use <strong>Work</strong> for the run and <strong>Recovery</strong> for the walk. Choose a time for each.</li>
            <li>Add the remaining intervals for your session. Check the last step and the cooldown, then tap <strong>Create Workout</strong>.</li>
          </ol>
          <p>Prefer a bigger screen? With watchOS 26 or later you can <a href="https://support.apple.com/guide/iphone/customize-a-workout-iphbcd56be45/27/ios/27">build the workout in Fitness on iPhone</a>. Open <strong>Fitness → Workout → Outdoor Run → Goals → Custom → +</strong>. Use <strong>Add Step</strong> for the run and walk, then <strong>Add Repeat</strong>. Name the session and tap <strong>Done</strong>.</p>
          <h2>Do I pause the watch when I walk?</h2>
          <p>Leave it running during a planned walk. Pausing stops the countdown too. If you miss the tap on your wrist, turn the Digital Crown to <strong>Up Next</strong> to check how much time is left and what comes next.</p>
          <p>The timer is a reminder. You can walk sooner or end the session early. If running hurts, stop. See <a href="https://www.nhs.uk/live-well/exercise/knee-pain-and-other-running-injuries/">the NHS guidance on running injuries</a> for when to get help.</p>

          <h2 id="first-5k" className="scroll-mt-6">Can I get a free 5K training plan without building each workout?</h2>
          <p>Yes. RunToMax has its own beginner plan for adults. Check the first session before heading out. It may use distance in kilometres or miles, even if you usually run by time.</p>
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
          <p>At 7 minutes per kilometre, 30 minutes comes to about 4.3 km. A full 5K at that pace takes 35 minutes. If you set out for half an hour, you’ve done what you planned. You don’t need to add the extra distance today.</p>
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
