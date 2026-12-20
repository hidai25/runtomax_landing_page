import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import GuideDetails from "@/app/_components/GuideDetails";
import { guides } from "@/app/_lib/guides";
import { GUIDE_STORE_URL, pageMetadata } from "@/app/_lib/site";
import PaceCalculator from "./PaceCalculator";

const guide = guides.paceCalculator;

export const metadata: Metadata = pageMetadata(guide.path, {
  title: guide.title,
  description: guide.description,
  alternates: { canonical: guide.path },
  openGraph: { type: "article", publishedTime: guide.published, modifiedTime: guide.updated },
});

export default function RunningPaceGuide() {
  return <main className="min-h-screen bg-black text-white">
    <nav aria-label="Primary" className="border-b border-white/10">
      <div className="mx-auto flex max-w-4xl items-center justify-between gap-3 px-4 py-4 sm:px-6">
        <Link href="/" className="font-bebas text-2xl" aria-label="RunToMax home">RUNTO<span className="text-[#1FE26C]">MAX</span></Link>
        <a id="app-store-nav" href={GUIDE_STORE_URL} className="inline-flex items-center gap-1 text-sm hover:text-[#1FE26C]">Get the app <ArrowUpRight aria-hidden="true" size={16} /></a>
      </div>
    </nav>
    <article className="mx-auto max-w-4xl px-4 pb-16 pt-6 sm:px-6 sm:pt-10">
      <Link href="/guides/" className="mb-4 inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white"><ArrowLeft aria-hidden="true" size={16} /> All guides</Link>
      <h1 className="font-bebas text-[clamp(2.5rem,10vw,4.5rem)] leading-none">
        Running pace calculator
        <span className="sr-only"> for 5K, 10K, half marathon and marathon</span>
      </h1>
      <p className="mb-6 mt-2 max-w-2xl leading-relaxed text-zinc-300">Choose a race. Enter your goal time or switch to pace or treadmill speed to see when you’d finish.</p>
      <PaceCalculator />
      <noscript><p>Turn on JavaScript to change the example. The splits above are for a 5K in 30 minutes.</p></noscript>
      <div className="mx-auto mt-10 max-w-2xl border-t border-white/15">
        <GuideDetails guide={guide} />
        <div className="legal-prose leading-relaxed text-zinc-300">
          <p>Still choosing a goal? <Link href={guides.halfMarathonPredictor.path}>Estimate your half marathon time from a recent 5K or 10K</Link>, then use the calculator above for splits.</p>
          <h2>What pace do I need to run 5K in 30 minutes?</h2>
          <p><strong>Run each kilometre in 6:00, or each mile in about 9:39.</strong> At the 3 km sign, look for 18:00 on your watch. If it reads 18:20, you have 11:40 left for the last two kilometres. That works out to 5:50 each.</p>
          <p>If you’re using miles, there’s a little trap. You’ll pass the third mile marker at 28:58. You still have about 172 metres to run. That’s why the last row of the mile table is so short.</p>
          <p>Still working up to the distance? Here’s <Link href={guides.firstFiveK.path}>how to train for your first 5K with walk breaks</Link>.</p>

          <h2>What speed should I set on the treadmill?</h2>
          <p>For the same 5K, <strong>10 km/h</strong> gets you there in exactly 30 minutes at a constant speed. If your treadmill goes up in tenths of a mile per hour, 6.2 mph gets you there in about 30:04. Those four seconds come from rounding the speed.</p>
          <p>Going outside instead? Say you usually start at 8 km/h and turn the belt up to 10 km/h halfway through. On your watch, those two speeds become <strong>7:30/km</strong> and <strong>6:00/km</strong>. Choose <strong>Speed in km/h</strong> or <strong>Speed in mph</strong> above to convert your own settings.</p>
          <p>The calculator assumes the belt holds that speed throughout the run. If the distance on your wrist is different, here’s <Link href={guides.treadmill.path}>why your Apple Watch and treadmill can disagree</Link>.</p>

          <h2 id="watch" className="scroll-mt-6">How do I follow that pace on Apple Watch?</h2>
          <p>If the watch says you’re 25 seconds ahead, how early will you finish? <Link href={guides.targetPace.path}>See how to read the gap on Apple Watch Pacer</Link>.</p>
          <p>For a single finish goal, open Workout on your watch and go to <strong>Outdoor Run → Goals → Pacer</strong>. Tap the plus button and enter your distance and time. <a href="https://support.apple.com/en-ie/guide/watch/apdf2260a232/27/watchos/27">Apple’s Pacer</a> shows how far ahead or behind you are.</p>
          <p>In RunToMax, you can follow the current mile or kilometre for free. On iPhone, open <strong>You → Apple Watch → Edit run screens</strong>, choose your outdoor screen and put <strong>Lap Pace</strong> alongside time and distance. Check that your automatic lap distance matches the table. Lap Pace starts over with each lap. At a course marker, compare the time since you started with the elapsed column.</p>
          <p>For a run with two different speeds, <Link href={guides.intervals.path}>build a workout in RunToMax</Link>. For a block with identical repeats, turn on <strong>Target pace</strong> under <strong>Work pace</strong> and enter the pace for that part of the run. For the treadmill example, enter 7:30/km in the first block and 6:00/km in the second.</p>
        </div>
        <a id="app-store-pace-watch" href={GUIDE_STORE_URL} className="inline-flex items-center gap-2 rounded-full bg-[#1FE26C] px-6 py-3 font-semibold text-black hover:bg-green-300">Track your pace with RunToMax <ArrowUpRight aria-hidden="true" size={18} /></a>
        <div className="legal-prose leading-relaxed text-zinc-300">
          <h2>How are the splits calculated?</h2>
          <p>Divide total time by distance to get pace. For example, running 10K in 50 minutes takes 5:00 per kilometre. Multiply that pace by the distance to each marker to get elapsed time. Include any stops you expect to make in your finish goal.</p>
          <p>The calculator uses 5 km, 10 km, <a href="https://www.worldathletics.org/en/disciplines/road-running/half-marathon">21.0975 km for a half marathon</a> and twice that for a marathon (42.195 km). <a href="https://www.nist.gov/pml/us-surveyfoot/revised-unit-conversion-factors">One mile is 1.609344 km</a>. Each time is rounded separately to the nearest second, so adding the displayed splits can put you a second or two off.</p>
          <p>Trying to break two hours? The <Link href={guides.halfMarathonPace.path}>half marathon pace chart</Link> shows where to check your time and what to do if you’re off pace.</p>
        </div>
      </div>
    </article>
    <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-zinc-400">
      <Link href="/privacy/">Privacy</Link><span className="mx-4">·</span><Link href="/support/">Support</Link>
    </footer>
  </main>;
}
