import GuideDetails from "@/app/_components/GuideDetails";
import { guideAlternates, guides } from "@/app/_lib/guides";
import { GUIDE_STORE_URL, pageMetadata, workoutAccess } from "@/app/_lib/site";
import type { Metadata } from "next";
import Link from "next/link";

const guide = guides.intervals;

export const metadata: Metadata = pageMetadata("/guides/interval-workouts-apple-watch/", {
  title: guide.title,
  description: guide.description,
  authors: [{ name: "RunToMax", url: "https://runtomax.com/" }],
  openGraph: { type: "article", publishedTime: guide.published, modifiedTime: guide.updated },
  alternates: guideAlternates(guide.path),
});


export default function IntervalGuide() {
  return <main className="min-h-screen bg-black text-white">
    <nav className="border-b border-white/10 px-6 py-5"><div className="mx-auto flex max-w-3xl justify-between"><Link href="/" className="font-bebas text-2xl">RUNTO<span className="text-[#1FE26C]">MAX</span></Link><a id="app-store-nav" href={GUIDE_STORE_URL} className="text-sm">Get the app</a></div></nav>
    <article className="mx-auto max-w-3xl px-6 py-16">
      <Link href="/guides/" className="mb-8 inline-block text-sm font-medium text-zinc-400 hover:text-white">← All guides</Link>
      <p className="mb-4 font-mono text-xs uppercase tracking-widest text-[#1FE26C]">RunToMax guide · Apple Watch</p>
      <h1 className="font-bebas text-5xl uppercase leading-none md:text-7xl">{guide.title}</h1>
      <GuideDetails guide={guide} />
      <div className="legal-prose mt-10 text-base leading-relaxed text-zinc-300">
        <p>On your iPhone, open <strong>RunToMax → You → Workouts</strong>. Choose <strong>Running</strong> or <strong>My workouts</strong>. If you’re on the Strength tab, the button to create a running workout won’t appear.</p>
        <p>{workoutAccess.en} Importing a workout from text and choosing a session from the curated library require Pro.</p>
        <h2>Build your own intervals</h2>
        <ol><li>In <strong>You → Workouts</strong>, tap <strong>+</strong>, then <strong>Build new</strong>.</li><li>Name your workout and choose outdoor or treadmill.</li><li>Set a warmup if you want one. Open <strong>Block 1</strong> to set repeats, the time or distance for each effort, and recovery.</li><li>Add another block if needed, set a cooldown, then tap <strong>Save</strong>.</li><li>Find your workout under <strong>My workouts</strong> and tap <strong>Send to Watch</strong>. Open RunToMax on your Watch to receive it, then start the session when you’re ready.</li></ol>
        <p>If your session says 4 × 2 minutes, set <strong>Repeats</strong> to 4 and <strong>Work</strong> to 2 minutes. Entering the total of 8 minutes in that field would give you 32 minutes of work. Check the recovery against your own session, too.</p>
        <h2>Choose a workout from the Pro library</h2>
        <p>In <strong>You → Workouts → Running</strong>, open a session, review the steps and tap <strong>Send to Watch</strong>. Open RunToMax on your Apple Watch to receive it.</p>
        <h2>If the workout hasn’t arrived</h2><p>Check that your iPhone and Apple Watch are paired and open RunToMax on the Watch. A queued message means the workout is waiting to be delivered; it does not mean your run has started. Screen labels may vary by app version.</p>
        <p><a href="/features/apple-watch/">Explore RunToMax on Apple Watch</a> · <a href="/support/">Get help</a></p>
      </div>
      <a id="app-store-bottom" href={GUIDE_STORE_URL} className="mt-10 inline-block rounded-full bg-[#1FE26C] px-7 py-3 font-semibold text-black">Get RunToMax</a>
    </article>
    <footer className="border-t border-zinc-900 px-6 py-8 text-center text-sm text-zinc-400"><Link href="/privacy/">Privacy</Link><span className="mx-4">·</span><Link href="/support/">Support</Link></footer>
  </main>;
}
