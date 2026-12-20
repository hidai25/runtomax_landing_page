import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import GuideDetails from "@/app/_components/GuideDetails";
import { guides } from "@/app/_lib/guides";
import { GUIDE_STORE_URL, pageMetadata } from "@/app/_lib/site";
import HalfwayExample from "./HalfwayExample";

const guide = guides.targetPace;

export const metadata: Metadata = pageMetadata(guide.path, {
  title: "How to set a target pace on Apple Watch with Pacer",
  description: guide.description,
  authors: [{ name: "RunToMax", url: "https://runtomax.com/" }],
  alternates: { canonical: guide.path },
  openGraph: { type: "article", publishedTime: guide.published, modifiedTime: guide.updated },
});

export default function TargetPaceGuide() {
  return <main className="min-h-screen bg-black text-white">
    <nav aria-label="Primary" className="border-b border-white/10">
      <div className="mx-auto flex max-w-3xl items-center justify-between gap-3 px-4 py-4 sm:px-6">
        <Link href="/" className="font-bebas text-2xl" aria-label="RunToMax home">RUNTO<span className="text-[#1FE26C]">MAX</span></Link>
        <a id="app-store-nav" href={GUIDE_STORE_URL} className="inline-flex items-center gap-1 text-sm hover:text-[#1FE26C]">Get the app <ArrowUpRight aria-hidden="true" size={16} /></a>
      </div>
    </nav>
    <article className="mx-auto max-w-3xl px-4 pb-16 pt-6 sm:px-6 sm:pt-10">
      <Link href="/guides/" className="mb-6 inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white"><ArrowLeft size={16} aria-hidden="true" /> All guides</Link>
      <p className="mb-3 font-mono text-xs uppercase tracking-widest text-[#1FE26C]">Apple Watch · Race pacing</p>
      <h1 className="font-bebas text-5xl uppercase leading-none md:text-7xl">{guide.title}</h1>
      <GuideDetails guide={guide} />

      <p className="mt-8 rounded-2xl border border-[#1FE26C]/25 bg-[#1FE26C]/[0.07] p-5 text-lg leading-relaxed sm:p-6">
        On Apple Watch, open <strong>Workout → Outdoor Run → Goals → Pacer</strong>. Tap <strong>+</strong>, set the distance, tap <strong>Next</strong>, enter your finish time and tap <strong>Done</strong>. Apple works out the pace for you. You can do this with the built-in Workout app for free.
      </p>

      <div className="legal-prose mt-7 text-base leading-relaxed text-zinc-300">
        <p>Say you’re halfway through a race and your watch says you’re 25 seconds ahead. Are you going to finish 25 seconds early? That depends on what you do in the second half.</p>

        <h2>What does 25 seconds ahead mean?</h2>
        <p><a href="https://support.apple.com/guide/watch/start-an-outdoor-run-workout-apdf2260a232/watchos">Apple’s Pacer</a> compares the time you’ve taken so far with the time you’d have taken at your target pace over the distance your watch recorded. You can be ahead even as you slow down on a hill.</p>
        <p>Take a <strong>2:15 half marathon</strong>. That’s about <strong>6:24/km</strong> or <strong>10:18/mile</strong>. At an even pace you’d reach halfway in <strong>1:07:30</strong>. Get there in <strong>1:07:05</strong> and you’re 25 seconds ahead.</p>
        <p>Run the second half in the planned 1:07:30 and you’ll finish in <strong>2:14:35</strong>. Repeat your first half and you’ll finish in <strong>2:14:10</strong>. Same reading at halfway, two different finish times.</p>
      </div>

      <HalfwayExample />

      <div className="legal-prose mt-7 text-base leading-relaxed text-zinc-300">
        <p>Running your first half and unsure what time to put into Pacer? <Link href={guides.halfMarathonPredictor.path}>See what your latest 10K suggests for a half marathon</Link>.</p>
        <p>For your own goal, use the <Link href={guides.paceCalculator.path}>running pace calculator</Link>. If your watch buzzes for mile 10 before you reach the sign, check your elapsed time at the sign against the <Link href={guides.halfMarathonPace.path}>half marathon split chart</Link>. Here’s <Link href={guides.halfMarathonWatchDistance.path}>why the two distances can disagree</Link>.</p>

        <h2>Should I use Pacer or a pace alert?</h2>
        <p><strong>Use Pacer for a finish time.</strong> If you know the pace you want, multiply it by the distance in the same units. For 6:00/km over 5 km, enter 5 km and 30 minutes. The bar tells you how you’re doing against that goal. To change a saved target, open <strong>Goals → Pacer</strong>, tap the edit button on the Pacer tile and choose <strong>Distance • Time</strong>.</p>
        <p><strong>Use a pace alert if you want a nudge when you drift outside a range.</strong> In Workout, find <strong>Outdoor Run</strong>, tap <a href="https://support.apple.com/guide/watch/create-a-custom-workout-apd66fcd5c5c/watchos#apd974ddbaa3">Alerts</a> and choose <strong>Pace</strong>. Set your target or range. If you have a choice between current and average pace, current pace picks up a change sooner. Your average still includes the faster or slower stretch you ran earlier.</p>
        <p>Want to hear how long the last mile took? That’s a split. Here’s <Link href={guides.audioCues.path}>how to hear your splits during intervals</Link>. If the number on screen jumps around, <Link href={guides.runningPace.path}>compare current, lap and average pace</Link>.</p>

        <h2>What pace do I need from here?</h2>
        <p>If you reach halfway in 1:07:05, you have 1:07:55 left to finish in 2:15. That works out to about <strong>6:26/km</strong>. You can see this number change as you run in <strong>RunToMax Pro</strong>.</p>
        <ol className="list-decimal space-y-3 pl-5">
          <li>On iPhone, open <strong>You → Goals and races</strong> in RunToMax. Tap <strong>Add a race</strong>. If you already have a goal or race, tap <strong>Add</strong> first.</li>
          <li>For this example, choose <strong>Half</strong>, enter <strong>2:15:00</strong> under <strong>Goal time</strong>, select <strong>Even</strong> and tap <strong>Save race</strong>. The iPhone preset uses the full half marathon distance. The Watch’s custom distance control moves in half kilometre steps.</li>
          <li>Open RunToMax on Apple Watch and tap <strong>Race</strong>. Check that the saved race appears under <strong>My Goals</strong>, select it and tap <strong>Start Race</strong> when you’re ready.</li>
          <li>During the run, swipe up from the race overview to the pacer screen. <strong>Ahead</strong> or <strong>Behind</strong> shows your gap so far. <strong>Finish</strong> estimates your finish time. <strong>Need</strong> shows the average pace for the distance left to meet your goal.</li>
        </ol>
      </div>
      <a id="app-store-race-pace" href={GUIDE_STORE_URL} className="mt-9 inline-flex items-center gap-2 rounded-full bg-[#1FE26C] px-6 py-3 font-semibold text-black">Get RunToMax for race day <ArrowUpRight size={18} aria-hidden="true" /></a>
    </article>
    <footer className="border-t border-zinc-900 px-6 py-8 text-center text-sm text-zinc-400"><Link href="/privacy/">Privacy</Link><span className="mx-4">·</span><Link href="/support/">Support</Link></footer>
  </main>;
}
