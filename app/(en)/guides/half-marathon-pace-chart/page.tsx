import { clock, readings } from "../running-pace-calculator/pace";
import GuideDetails from "@/app/_components/GuideDetails";
import { guides } from "@/app/_lib/guides";
import { GUIDE_STORE_URL, pageMetadata } from "@/app/_lib/site";
import type { Metadata } from "next";
import Link from "next/link";

import PaceChart from "./PaceChart";

const guide = guides.halfMarathonPace;

export const metadata: Metadata = pageMetadata(guide.path, {
  title: guide.title,
  description: guide.description,
  authors: [{ name: "RunToMax", url: "https://runtomax.com/" }],
  robots: guide.published ? { index: true, follow: true } : { index: false, follow: true },
  openGraph: { type: "article", publishedTime: guide.published ?? undefined, modifiedTime: guide.updated },
  alternates: { canonical: guide.path },
});

export default function HalfMarathonPaceGuide() {
  return <main className="min-h-screen bg-black text-white">
    <nav aria-label="Primary" className="border-b border-white/10 px-6 py-5"><div className="mx-auto flex max-w-3xl items-center justify-between gap-4"><Link href="/" className="font-bebas text-2xl" aria-label="RunToMax home">RUNTO<span className="text-[#1FE26C]">MAX</span></Link><a id="app-store-nav" href={GUIDE_STORE_URL} className="shrink-0 text-sm">Get the app</a></div></nav>
    <article className="mx-auto max-w-3xl px-6 py-16">
      <Link href="/guides/" className="mb-8 inline-block text-sm font-medium text-zinc-400 hover:text-white">← All guides</Link>
      <p className="mb-4 font-mono text-xs uppercase tracking-widest text-[#1FE26C]">RunToMax guide · Race day</p>
      <h1 className="font-bebas text-5xl uppercase leading-none md:text-7xl">{guide.title}</h1>
      <GuideDetails guide={guide} />
      <div className="mt-8 rounded-2xl border border-[#1FE26C]/25 bg-[#1FE26C]/[0.07] p-6">
        <p className="text-lg leading-relaxed"><strong>To finish in 1:59:30, average 5:40 per kilometre or 9:07 per mile.</strong> On even splits, look for 28:19 at 5 km, 56:39 at 10 km and 1:31:09 at mile 10. Those are elapsed times from the start line.</p>
      </div>
      <PaceChart />
      <div className="legal-prose mt-10 text-base leading-relaxed text-zinc-300">
        <p>Unsure which finish time to pick? Try your last 5K or 10K result in the <Link href={guides.halfMarathonPredictor.path}>half marathon time predictor</Link>.</p>
        <p>Have a specific time in mind, down to the second? Choose <strong>Half</strong> in the <Link href={guides.paceCalculator.path}>running pace calculator</Link> and enter your own finish goal.</p>
        <p>Want to follow that time on your wrist? <Link href={guides.targetPace.path}>Set a target pace on Apple Watch</Link> and try the 2:15 example at halfway.</p>
        <h2>Common half marathon finish times</h2>
        <p>For a 2:15 finish, for instance, look for about 1:04:00 at 10 km. These checkpoints assume even pacing over 21.0975 km. Each time is rounded separately.</p>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm tabular-nums">
            <caption className="sr-only">Average pace and elapsed time at 10 km by half marathon goal</caption>
            <thead><tr><th scope="col">Finish</th><th scope="col">Per km</th><th scope="col">Per mile</th><th scope="col">10 km</th></tr></thead>
            <tbody>
              {[6300, 7170, 7200, 8100, 9000].map(seconds => {
                const pace = seconds / 21.0975;
                const row = readings(21.0975, pace);
                return <tr key={seconds} className="border-t border-white/15">
                  <th className="py-3" scope="row">{row.finish}</th>
                  <td>{row.km}</td><td>{row.mile}</td><td>{clock(10 * pace)}</td>
                </tr>;
              })}
            </tbody>
          </table>
        </div>
        <h2>What if I’m ahead or behind at 5 km?</h2>
        <p>A runner who had twice finished around 2:06 asked whether to bank time early for a sub-two finish. They had been losing pace in the last quarter. For that runner, the first checkpoint is a useful way to spot another fast start. At 27:30 for 5 km, you’re already 49 seconds ahead of the 1:59:30 schedule. There’s room to ease back towards goal pace. <a href="https://www.reddit.com/r/UKRunners/comments/1ry8zpt/sub_2hr_hm_pacing_advice/">Read the runner’s pacing question.</a></p>
        <p>If you reach 5 km in 28:49, you’re 30 seconds behind that schedule. You have just over 16 km left. Spread across that distance, the gap is about two seconds per kilometre. On a hilly course, use the next comparable stretch to reassess your effort.</p>
        <h2>Which time should I read on my watch?</h2>
        <p>Start your timer as you cross the start line. At an official marker, compare your total elapsed time with that row in the chart. If your watch beeps for mile 10 before the sign, read your time again as you pass the sign. Here’s <Link href="/guides/apple-watch-half-marathon-distance/">why your watch can reach 13.1 miles before the finish</Link>. Include stops at aid stations. Between markers, lap pace can help you see how the current mile or kilometre is going. <Link href="/guides/apple-watch-running-pace/">Choose a pace field in RunToMax.</Link></p>
        <h2>Why aim for 1:59:30?</h2>
        <p>It gives you 30 seconds inside two hours. The chart calculates each checkpoint from the full 21.0975 km course and rounds only the displayed time. The distance left after mile 13 or kilometre 21 still counts. Choose 2:00:00 in the chart to see the exact two-hour schedule. <a href="https://worldathletics.org/disciplines/road-races/half-marathon">World Athletics half marathon distance.</a></p>
        <p>Still building up to race distance? Our <Link href="/plans/beginner-half-marathon-12-weeks/">12-week beginner half marathon plan</Link> shows an example week by week for a runner focused on finishing.</p>
      </div>
      <a id="app-store-bottom" href={GUIDE_STORE_URL} className="mt-10 inline-block rounded-full bg-[#1FE26C] px-7 py-3 font-semibold text-black">Get RunToMax for race training</a>
    </article>
    <footer className="border-t border-zinc-900 px-6 py-8 text-center text-sm text-zinc-400"><Link href="/privacy/">Privacy</Link><span className="mx-4">·</span><Link href="/support/">Support</Link></footer>
  </main>;
}
