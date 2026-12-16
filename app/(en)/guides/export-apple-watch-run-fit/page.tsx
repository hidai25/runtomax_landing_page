import GuideDetails from "@/app/_components/GuideDetails";
import { guides } from "@/app/_lib/guides";
import { GUIDE_STORE_URL, pageMetadata } from "@/app/_lib/site";
import type { Metadata } from "next";
import Link from "next/link";

const guide = guides.exportRun;

export const metadata: Metadata = pageMetadata(guide.path, {
  title: guide.title,
  description: guide.description,
  authors: [{ name: "RunToMax", url: "https://runtomax.com/" }],
  robots: guide.published ? { index: true, follow: true } : { index: false, follow: true },
  openGraph: { type: "article", publishedTime: guide.published ?? undefined, modifiedTime: guide.updated },
  alternates: { canonical: guide.path },
});

export default function ExportRunGuide() {
  return <main className="min-h-screen bg-black text-white">
    <nav aria-label="Primary" className="border-b border-white/10 px-6 py-5"><div className="mx-auto flex max-w-3xl items-center justify-between gap-4"><Link href="/" className="font-bebas text-2xl" aria-label="RunToMax home">RUNTO<span className="text-[#1FE26C]">MAX</span></Link><a id="app-store-nav" href={GUIDE_STORE_URL} className="shrink-0 text-sm">Get the app</a></div></nav>
    <article className="mx-auto max-w-3xl px-6 py-16">
      <Link href="/guides/" className="mb-8 inline-block text-sm font-medium text-zinc-400 hover:text-white">← All guides</Link>
      <p className="mb-4 font-mono text-xs uppercase tracking-widest text-[#1FE26C]">RunToMax guide · Workout export</p>
      <h1 className="font-bebas text-5xl uppercase leading-none md:text-7xl">{guide.title}</h1>
      <GuideDetails guide={guide} />
      <div className="mt-8 rounded-2xl border border-[#1FE26C]/25 bg-[#1FE26C]/[0.07] p-6">
        <p className="text-lg leading-relaxed"><strong>If your coach wants to see your splits, send a screenshot of the split table. If they want to open the run in their training software, send a FIT file.</strong> You can export a single saved run from RunToMax on your iPhone and share it directly with your coach.</p>
      </div>
      <div className="legal-prose mt-10 text-base leading-relaxed text-zinc-300">
        <p>An Apple Watch runner working with a remote coach could share the workout summary, but their coach wanted the pace and heart rate for each split. A finish time and average pace alone couldn’t answer that question. <a href="https://www.reddit.com/r/AppleWatch/comments/130dxlj">Read the runner’s question.</a></p>
        <h2>Which splits does your coach want?</h2>
        <p>For an easy run, a coach might ask for kilometre or mile splits. For six 400 m repeats, they probably want the six work intervals and their recoveries. Check the heading above the numbers before taking your screenshot. Crop it to the requested rows. Check the preview for your name, map, start location and any health details you want to keep private.</p>
        <h2>Export one run from RunToMax on iPhone</h2>
        <ol className="list-decimal space-y-3 pl-5">
          <li>Open <strong>Runs</strong> and select the recording. Check the date, start time and distance, especially if you also logged a separate warm-up.</li>
          <li>Open the <strong>•••</strong> menu and tap <strong>Export file</strong>. If you’re using the export controls in the recorded-run details, tap <strong>Export FIT</strong>, then <strong>Share file</strong>.</li>
          <li>Choose <strong>Save to Files</strong> to keep the <strong>.fit</strong> file, or send it to your coach using the iPhone share sheet. Your coach can open it in software that accepts FIT activity files. A FIT file can include your GPS route and heart rate even if you cropped a separate screenshot. Check the recipient before sending. If your coach only needs times, send just the cropped table.</li>
        </ol>
        <h2>Why does the exported file show just one lap?</h2>
        <p>RunToMax uses the laps available from the Watch recording. If that lap data is missing, it can write a single lap for the whole run. Your coach could see the correct overall time and distance without seeing the six individual repeats. If the original recording app still shows those splits, send a screenshot of that table as well.</p>
        <p>For your next interval session, set up the work and recovery steps before you start. <Link href="/guides/interval-workouts-apple-watch/">How to build an interval workout for Apple Watch.</Link></p>
      </div>
      <a id="app-store-bottom" href={GUIDE_STORE_URL} className="mt-10 inline-block rounded-full bg-[#1FE26C] px-7 py-3 font-semibold text-black">Get RunToMax for iPhone and Apple Watch</a>
    </article>
    <footer className="border-t border-zinc-900 px-6 py-8 text-center text-sm text-zinc-400"><Link href="/privacy/">Privacy</Link><span className="mx-4">·</span><Link href="/support/">Support</Link></footer>
  </main>;
}
