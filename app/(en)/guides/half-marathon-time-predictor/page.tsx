import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import GuideDetails from "@/app/_components/GuideDetails";
import { guides } from "@/app/_lib/guides";
import { GUIDE_STORE_URL, pageMetadata } from "@/app/_lib/site";
import { clock, predictHalfMarathon } from "../running-pace-calculator/pace";
import Predictor from "./Predictor";

const guide = guides.halfMarathonPredictor;

export const metadata: Metadata = pageMetadata(guide.path, {
  title: guide.title,
  description: guide.description,
  alternates: { canonical: guide.path },
  openGraph: { type: "article", publishedTime: guide.published, modifiedTime: guide.updated },
});

export default function HalfMarathonPredictorGuide() {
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
        Half marathon time predictor
        <span className="sr-only"> from a 5K or 10K</span>
      </h1>
      <p className="mb-6 mt-2 max-w-2xl leading-relaxed text-zinc-300">Enter a recent 5K or 10K race time to estimate your finish and pace.</p>
      <Predictor />
      <noscript><p>Turn on JavaScript to change the example, or use the 10K table below.</p></noscript>

      <div className="mx-auto mt-10 max-w-2xl border-t border-white/15">
        <GuideDetails guide={guide} />
        <div className="legal-prose leading-relaxed text-zinc-300">
          <h2>Can I break two hours with a 54-minute 10K?</h2>
          <p><strong>It’s close enough that the calculator can’t call it.</strong> Your 10K pace was 5:24 per kilometre. To finish a half in two hours you’d average about 5:41 per kilometre, or 9:09 per mile.</p>
          <p>That gives you 17 seconds more per kilometre. The catch? When you pass the 10K sign, you’ve still got over 11 km to go. Your 10K time alone can’t tell you how much pace you’ll lose in those last few kilometres.</p>
          <p>The <Link href={guides.halfMarathonPace.path}>half marathon pace chart</Link> shows what the clock would read at each checkpoint for a two-hour finish.</p>
        </div>
        <table className="mt-6 w-full text-right text-sm tabular-nums sm:text-base">
          <caption className="pb-3 text-left font-semibold">Half marathon estimates from a 10K race</caption>
          <thead className="text-zinc-300">
            <tr><th scope="col" className="py-2 pl-2 text-left">10K</th><th scope="col">Half</th><th scope="col">Per km</th><th scope="col" className="pr-2">Per mile</th></tr>
          </thead>
          <tbody>
            {[45, 50, 54, 55, 60, 65].map(minutes => {
              const estimate = predictHalfMarathon(10, minutes * 60);
              return <tr key={minutes} className={minutes === 54 ? "border-t border-white/15 bg-[#1FE26C]/10 text-[#1FE26C]" : "border-t border-white/15"}>
                <th scope="row" className="py-3 pl-2 text-left font-medium">{clock(minutes * 60)}</th>
                <td>{estimate.finish}</td><td>{estimate.km}</td><td className="pr-2">{estimate.mile}</td>
              </tr>;
            })}
          </tbody>
        </table>
        <div className="legal-prose leading-relaxed text-zinc-300">
          <h2>Should I use my 5K or my 10K time?</h2>
          <p>If you raced both recently on similar courses, use the 10K. It’s closer to half marathon distance. But if your 10K was an easy Sunday run and you raced a 5K last weekend, use the 5K.</p>
          <p>Try both if you’re curious. A 25:00 5K comes out to <strong>1:56:40</strong>. A 54:00 10K comes out to <strong>2:00:02</strong>. Before you pick the faster one, ask yourself whether the two races were comparable. Was one downhill? Did you stop at a crossing?</p>

          <h2 id="formula" className="scroll-mt-6">Why does the predictor show two times?</h2>
          <p>The Riegel formula makes a guess about how much you’ll slow down over a longer distance. A half marathon is <a href="https://www.worldathletics.org/en/disciplines/road-running/half-marathon">21.0975 km</a>. For a 10K result, the calculation is simple enough to try on a phone calculator.</p>
          <p className="rounded-xl border border-white/15 bg-zinc-950 px-4 py-3 text-center font-medium text-white">Half marathon time ≈ 10K time × (21.0975 ÷ 10)<sup>1.07</sup></p>
          <p>For a 5K, use your 5K time and divide the distance by 5 instead.</p>
          <p>In a <a href="https://link.springer.com/article/10.1186/s13102-016-0052-y">study of 2,303 recreational runners</a>, the researchers used 1.07 and also tried 1.06. That assumes you hold on to a little more speed. For the same 54:00, it moves the estimate to <strong>1:59:09</strong>. The two answers are 53 seconds apart. You could easily finish outside both, especially if the half is hotter or hillier.</p>

          <h2>Why is my RunToMax prediction different?</h2>
          <p>This free calculator sees one result. RunToMax looks back over 90 days of running. A strong outdoor effort can carry more weight than yesterday’s easy jog. Your estimate can change when an older fast run drops out of those 90 days.</p>
          <p>On iPhone with RunToMax Pro, open <strong>Trends → Race predictions</strong> to see how your estimate has changed. If the half marathon is missing, the app needs a qualifying run of at least 8 km in that window and usable outdoor pace data.</p>
        </div>
        <a id="app-store-predictions" href={GUIDE_STORE_URL} className="inline-flex items-center gap-2 rounded-full bg-[#1FE26C] px-6 py-3 font-semibold text-black hover:bg-green-300">See race predictions in RunToMax <ArrowUpRight aria-hidden="true" size={18} /></a>
        <div className="legal-prose leading-relaxed text-zinc-300">
          <h2>Already picked a finish time?</h2>
          <p>Use the <Link href={guides.paceCalculator.path}>running pace calculator</Link> to get your mile or kilometre splits. Then <Link href={guides.targetPace.path}>set a target pace on Apple Watch</Link> to see how far ahead or behind you are during the race.</p>
        </div>
      </div>
    </article>
    <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-zinc-400">
      <Link href="/privacy/">Privacy</Link><span className="mx-4">·</span><Link href="/support/">Support</Link>
    </footer>
  </main>;
}
