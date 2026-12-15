import type { Metadata } from "next";
import Link from "next/link";
import GuideDetails from "@/app/_components/GuideDetails";
import { guides } from "@/app/_lib/guides";
import { GUIDE_STORE_URL, pageMetadata } from "@/app/_lib/site";

const guide = guides.firstTenK;

export const metadata: Metadata = pageMetadata(guide.path, {
  title: guide.title,
  description: guide.description,
  alternates: { canonical: guide.path },
  openGraph: { type: "article", publishedTime: guide.published, modifiedTime: guide.updated },
});

export default function FirstTenKGuide() {
  return (
    <main className="min-h-screen bg-black text-white">
      <nav aria-label="Primary" className="border-b border-white/10 px-6 py-5">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-4">
          <Link href="/" className="font-bebas text-2xl" aria-label="RunToMax home">RUNTO<span className="text-[#1FE26C]">MAX</span></Link>
          <a id="app-store-nav" href={GUIDE_STORE_URL} className="text-sm">Get the app</a>
        </div>
      </nav>
      <article className="mx-auto max-w-3xl px-5 py-10 sm:px-6 sm:py-12">
        <Link href="/guides/" className="mb-6 inline-block text-sm text-zinc-400 hover:text-white">← All guides</Link>
        <h1 className="text-balance font-bebas text-5xl uppercase leading-none md:text-7xl">{guide.title}</h1>
        <GuideDetails guide={guide} />

        <div className="legal-prose mt-8 text-base leading-relaxed text-zinc-300">
          <p className="text-lg"><strong>You don’t have to break 30 minutes for 5K to start working towards 10K.</strong> If you’d love to finish a 10K and you can already cover 5K comfortably, keep the pace easy as you gradually go farther. If you spend the last kilometre counting down every hundred metres, start by making that same 5K feel easier.</p>

          <h2>What did the last kilometre feel like?</h2>
          <p>Imagine you ran the same flat loop twice, a few weeks apart. Both times you stopped your watch at 32:30. Here’s what you might see if you opened the splits.</p>
          <figure className="my-6 rounded-2xl border border-white/15 bg-zinc-950 p-4 sm:p-6">
            <figcaption className="mb-3 text-sm text-zinc-300">Two example 5Ks · Time for each kilometre</figcaption>
            <table className="w-full text-right text-base tabular-nums">
              <thead className="text-sm text-zinc-400">
                <tr><th scope="col" className="py-2 text-left">Kilometre</th><th scope="col">Run A</th><th scope="col">Run B</th></tr>
              </thead>
              <tbody>
                {[["5:55", "6:33"], ["6:10", "6:29"], ["6:30", "6:32"], ["6:50", "6:28"], ["7:05", "6:28"]].map(([a, b], i) => (
                  <tr key={i} className="border-t border-white/10">
                    <th scope="row" className="py-2 text-left font-normal">{i + 1}</th>
                    <td>{a}</td><td>{b}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot className="border-t border-white/20 font-semibold text-[#1FE26C]">
                <tr><th scope="row" className="pt-3 text-left">Total</th><td className="pt-3">32:30</td><td className="pt-3">32:30</td></tr>
              </tfoot>
            </table>
          </figure>
          <p>On <strong>Run A</strong>, the first kilometre was 70 seconds quicker than the last. If you were hanging on by the end, try leaving the distance alone and starting more slowly. See how you feel when you pass the spot where you usually start to struggle.</p>
          <p>On <strong>Run B</strong>, the splits were almost even. You could still have been racing flat out. The detail your watch can’t tell you is whether you and a friend could have finished a conversation on the way home.</p>
          <p>Try the <a href="https://www.cdc.gov/physical-activity-basics/measuring/index.html">CDC’s talk test</a>. If you need a breath every few words, ease off or walk for a bit. You can also <Link href={guides.firstFiveK.path}>set up timed walk breaks on your watch</Link>.</p>

          <h2>How do I start running farther than 5K?</h2>
          <p>If that loop has felt comfortable several times and you’re recovering well between runs, try a small extra stretch on one easy outing. Pick a familiar landmark close to home so you can turn back early. Keep your other runs familiar and leave a <a href="https://www.nhs.uk/better-health/get-active/get-running-with-couch-to-5k/couch-to-5k-running-plan/">rest day between runs</a>.</p>
          <p>There’s no deadline for the next increase. If you’re still tired when you’d usually head out, take more time. If running hurts, stop. Get medical advice if the pain is severe or persists. The <a href="https://www.nhs.uk/live-well/exercise/knee-pain-and-other-running-injuries/">NHS guide to running injuries</a> explains when to seek help.</p>

          <h2>Can I double my 5K time to predict my 10K?</h2>
          <p>Doubling 32:30 gives you 1:05:00. That assumes you can hold 6:30 per kilometre for twice as long. To work out how much time to set aside, enter a pace that actually feels easy in the <Link href={guides.paceCalculator.path}>running pace calculator</Link> and select 10K. At 7:15 per kilometre, for example, you’d be out for 1 hour 12 minutes and 30 seconds, plus any stops.</p>
          <p>If the part you enjoyed most was trying to beat your time on that loop, a faster 5K is a perfectly good goal. You can keep the same finish line.</p>

          <h2>Can I train for 10K without picking a race?</h2>
          <p>Yes. During RunToMax setup on iPhone, choose <strong>A race → 10K → No date yet</strong>. Pick the days you can run and use <strong>Long run on</strong> to choose the day you have the most time. Review the first week against what you’ve been running lately.</p>
          <p>On a scheduled run day, open RunToMax on your iPhone and Apple Watch while they’re together. Tap <strong>Today’s plan</strong> on the watch to check the session before you head out.</p>
          <p>RunToMax is for adults aged 18 and over. The first week of a <Link href="/features/race-plans/">personalized 10K plan</Link> is free. Later weeks require Pro.</p>
        </div>
        <a id="app-store-10k" href={GUIDE_STORE_URL} className="inline-block rounded-full bg-[#1FE26C] px-6 py-3 text-center font-semibold text-black">Try a 10K plan in RunToMax</a>
        <p className="mt-10 border-t border-white/10 pt-5 text-sm leading-relaxed text-zinc-400">RunToMax publishes this guide independently. Apple Inc. has not sponsored or approved it. Apple Watch and iPhone are trademarks of Apple Inc.</p>
      </article>
      <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-zinc-400">
        <Link href="/privacy/">Privacy</Link><span className="mx-4">·</span><Link href="/support/">Support</Link>
      </footer>
    </main>
  );
}
