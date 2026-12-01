import GuideDetails from "@/app/_components/GuideDetails";
import { guides } from "@/app/_lib/guides";
import { pageMetadata } from "@/app/_lib/site";
import type { Metadata } from "next";
import Link from "next/link";

const guide = guides.runningPauses;
const download = "https://apps.apple.com/app/apple-store/id6767669260?pt=126426469&ct=website-guides&mt=8";

export const metadata: Metadata = pageMetadata(guide.path, {
  title: guide.title,
  description: guide.description,
  authors: [{ name: "RunToMax", url: "https://runtomax.com/" }],
  robots: { index: Boolean(guide.published), follow: true, googleBot: { index: Boolean(guide.published), follow: true } },
  openGraph: { type: "article", publishedTime: guide.published ?? undefined, modifiedTime: guide.updated },
  alternates: { canonical: guide.path },
});

export default function RunningPausesGuide() {
  return <main className="min-h-screen bg-black text-white">
    <nav aria-label="Primary" className="border-b border-white/10 px-6 py-5"><div className="mx-auto flex max-w-3xl items-center justify-between gap-4"><Link href="/" className="font-bebas text-2xl" aria-label="RunToMax home">RUNTO<span className="text-[#1FE26C]">MAX</span></Link><a href={download} className="shrink-0 text-sm">Get the app</a></div></nav>
    <article className="mx-auto max-w-3xl px-6 py-16">
      <Link href="/guides/" className="mb-8 inline-block text-sm font-medium text-zinc-400 hover:text-white">← All guides</Link>
      <p className="mb-4 font-mono text-xs uppercase tracking-widest text-[#1FE26C]">RunToMax guide · Run timing</p>
      <h1 className="font-bebas text-5xl uppercase leading-none md:text-7xl">{guide.title}</h1>
      <GuideDetails guide={guide} />
      <div className="mt-8 rounded-2xl border border-[#1FE26C]/25 bg-[#1FE26C]/[0.07] p-6">
        <p className="text-lg leading-relaxed"><strong>Pause at a red light if you want to know your pace while running. For a race or time trial, use elapsed time.</strong> It includes the wait, just as the finish clock would. On an everyday run, either choice works. Use the same one when comparing routes.</p>
      </div>
      <div className="legal-prose mt-10 text-base leading-relaxed text-zinc-300">
        <h2>Does stopping the watch make my pace look faster?</h2>
        <p>Say you run 10 km in 50 minutes and spend another five minutes at crossings. If you pause at every light, your average running pace is <strong>5:00/km</strong>. From leaving home to finishing, you took 55 minutes, or <strong>5:30/km</strong>. If you leave the timer running throughout, those waits count toward the timer average too.</p>
        <p>A city runner asked which number their running group should use to predict a race. The 5:00/km figure tells you how fast you covered the ground between lights. It cannot tell you whether you could hold that pace for 10 km without the breaks. For a finish-time comparison, choose a route where you can run continuously and read the elapsed time. <a href="https://www.reddit.com/r/runninglifestyle/comments/1wp12yr/to_stop_the_watch_or_not_stop_the_watch/">Read the runner’s original question.</a></p>
        <h2>How to turn on Auto-Pause for an Apple Watch run</h2>
        <p><strong>If you record with Apple’s Workout app,</strong> open <strong>Settings</strong> on the watch, then <strong>Workout → Auto-Pause</strong>. Turn it on for outdoor running, or turn it off to keep the timer going through crossings. <a href="https://support.apple.com/en-gb/guide/watch/apde0be691be/26/watchos/26">Apple’s Workout instructions.</a></p>
        <p><strong>If you record with RunToMax,</strong> open <strong>Settings inside RunToMax on the watch</strong>. Choose <strong>Workout</strong>, scroll to <strong>Session</strong> and switch <strong>Auto-Pause</strong> on or off. If you pause manually at a long light, resume manually when you set off. A forgotten restart can leave part of your run unrecorded.</p>
        <p>Doing <Link href="/guides/interval-workouts-apple-watch/">structured intervals in RunToMax</Link>? Auto-Pause is disabled during an active interval session, so a timed recovery can continue while you stand still. You can still pause manually if a crossing interrupts a rep.</p>
        <h2>Where did the five minutes go after I saved my run?</h2>
        <p>In <strong>Runs</strong> on iPhone, open your RunToMax recording. Look for <strong>Elapsed time</strong> and <strong>Elapsed pace</strong> when comparing a run with recorded pauses. The free recorded-run view shows these fields when elapsed time differs from active time by more than a second. If you stood still with the timer running, those minutes were already on the active clock.</p>
        <p>Comparing with Strava? For an uploaded run with recorded pauses, Strava uses the device’s timer and leaves any other stops in. With no recorded pauses, it estimates moving time from GPS. Tagging a run as a race makes Strava use elapsed time. That distinction can explain why the same run shows two average paces. <a href="https://support.strava.com/en-us/articles/15401804-moving-time-speed-and-pace-calculations">How Strava calculates moving time.</a></p>
      </div>
      <aside className="mt-12 rounded-2xl border border-white/10 bg-zinc-950 p-6" aria-label="Related guides">
        <h2 className="text-xl font-bold">Make the Watch easier to read and control</h2>
        <p className="mt-3 text-zinc-400"><Link className="underline underline-offset-4" href="/guides/apple-watch-running-pace/">Choose between current, lap and average pace</Link></p>
        <p className="mt-3 text-zinc-400"><Link className="underline underline-offset-4" href="/guides/apple-watch-ultra-action-button/">Use the Ultra Action button when screen taps are awkward</Link></p>
        <a href={download} className="mt-6 inline-flex min-h-11 items-center rounded-full bg-[#1FE26C] px-5 font-semibold text-black">Get RunToMax for Apple Watch</a>
      </aside>
    </article>
    <footer className="border-t border-white/10 px-6 py-8 text-sm text-zinc-500"><div className="mx-auto flex max-w-3xl flex-wrap gap-6"><Link href="/guides/">Guides</Link><Link href="/support/">Support</Link><Link href="/privacy/">Privacy</Link><Link href="/terms/">Terms</Link></div></footer>
  </main>;
}
