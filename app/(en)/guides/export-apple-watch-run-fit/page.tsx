import GuideDetails from "@/app/_components/GuideDetails";
import { guides } from "@/app/_lib/guides";
import { pageMetadata } from "@/app/_lib/site";
import type { Metadata } from "next";
import Link from "next/link";

const guide = guides.exportRun;
const download = "https://apps.apple.com/app/apple-store/id6767669260?pt=126426469&ct=website-guides&mt=8";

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
    <nav aria-label="Primary" className="border-b border-white/10 px-6 py-5"><div className="mx-auto flex max-w-3xl items-center justify-between gap-4"><Link href="/" className="font-bebas text-2xl" aria-label="RunToMax home">RUNTO<span className="text-[#1FE26C]">MAX</span></Link><a href={download} className="shrink-0 text-sm">Get the app</a></div></nav>
    <article className="mx-auto max-w-3xl px-6 py-16">
      <Link href="/guides/" className="mb-8 inline-block text-sm font-medium text-zinc-400 hover:text-white">← All guides</Link>
      <p className="mb-4 font-mono text-xs uppercase tracking-widest text-[#1FE26C]">RunToMax guide · Workout export</p>
      <h1 className="font-bebas text-5xl uppercase leading-none md:text-7xl">{guide.title}</h1>
      <GuideDetails guide={guide} />
      <div className="mt-8 rounded-2xl border border-[#1FE26C]/25 bg-[#1FE26C]/[0.07] p-6">
        <p className="text-lg leading-relaxed"><strong>If you recorded the run in Apple’s Workout app in the past 30 days, open Strava on your iPhone and import that one workout from Health.</strong> You can leave automatic uploads off. For an older run, or one recorded with RunToMax, you can upload a workout file instead.</p>
      </div>
      <div className="legal-prose mt-10 text-base leading-relaxed text-zinc-300">
        <p>One runner’s 10-mile personal best never appeared on Strava, even though their other workouts that day did. Before entering the distance by hand, look in Fitness on your iPhone for the original recording. Match the date, start time and distance. That recording may still contain the splits and route you want. <a href="https://www.reddit.com/r/Strava/comments/1e7ikmp/apple_watch_not_syncing_every_run_to_strava/">The runner’s question.</a></p>
        <h2>Import a recent Apple Workout run into Strava</h2>
        <ol className="list-decimal space-y-3 pl-5">
          <li>In Strava on iPhone, open <strong>Settings → Manage Apps and Devices → Health</strong>. Connect Apple Health if prompted and allow access to workouts. If you want the map, also allow access to workout routes.</li>
          <li>Find the activity by date and tap <strong>Import</strong> beside that run. You can keep <strong>Automatic Uploads</strong> off.</li>
          <li>Open the activity on Strava and check the start time and distance. If you already see the correct run, you’re done.</li>
        </ol>
        <p>Strava’s Health import lists eligible activities recorded by Apple’s own Workout app within the past 30 days. A run recorded by another watch app can appear in Fitness and still be absent from that list. <a href="https://support.strava.com/en-us/articles/15402024-apple-health-and-strava">Strava’s Apple Health import instructions.</a></p>
        <h2>Upload an older run or a RunToMax recording</h2>
        <p>If you already have the original FIT file, skip straight to the uploader. If the run is available in RunToMax on your iPhone, you can create a file for just that run without linking your RunToMax and Strava accounts.</p>
        <ol className="list-decimal space-y-3 pl-5">
          <li>In RunToMax, open <strong>Runs</strong> and select the saved run. Tap the <strong>•••</strong> menu and choose <strong>Export file</strong>. If you’re using the export controls in the recorded-run details instead, tap <strong>Export FIT</strong>, then <strong>Share file</strong>.</li>
          <li>Choose <strong>Save to Files</strong> or AirDrop the file to your computer. Keep the <strong>.fit</strong> file. It carries the workout data available for that recording and may include your route and heart rate.</li>
          <li>Sign in to <a href="https://www.strava.com/upload/select">Strava’s web file uploader</a> and choose the file. Review the activity and its visibility before saving. Strava accepts FIT files containing workout data up to 25 MB. <a href="https://support.strava.com/en-us/articles/15402066-how-do-i-get-my-activities-to-strava">Supported files and limits.</a></li>
        </ol>
        <h2>What if the run arrives without a map?</h2>
        <p>Check whether the original outdoor workout has a map in Fitness. If it does, check route access for the app reading the workout. A file can only carry the GPS points available to the exporter. If the original has no route, uploading it again cannot recreate the streets you ran. <Link href="/guides/apple-watch-run-map-missing/">Check why an Apple Watch run has no map.</Link></p>
      </div>
      <a href={download} className="mt-10 inline-block rounded-full bg-[#1FE26C] px-7 py-3 font-semibold text-black">Get RunToMax for iPhone and Apple Watch</a>
    </article>
    <footer className="border-t border-zinc-900 px-6 py-8 text-center text-sm text-zinc-400"><Link href="/privacy/">Privacy</Link><span className="mx-4">·</span><Link href="/support/">Support</Link></footer>
  </main>;
}
