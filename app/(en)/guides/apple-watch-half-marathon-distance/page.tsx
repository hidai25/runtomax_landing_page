import GuideDetails from "@/app/_components/GuideDetails";
import { guides } from "@/app/_lib/guides";
import { GUIDE_STORE_URL, pageMetadata } from "@/app/_lib/site";
import type { Metadata } from "next";
import Link from "next/link";

const guide = guides.halfMarathonWatchDistance;

export const metadata: Metadata = pageMetadata(guide.path, {
  title: guide.title,
  description: guide.description,
  authors: [{ name: "RunToMax", url: "https://runtomax.com/" }],
  robots: guide.published ? { index: true, follow: true } : { index: false, follow: true },
  openGraph: { type: "article", publishedTime: guide.published ?? undefined, modifiedTime: guide.updated },
  alternates: { canonical: guide.path },
});

export default function HalfMarathonWatchDistanceGuide() {
  return <main className="min-h-screen bg-black text-white">
    <nav aria-label="Primary" className="border-b border-white/10 px-6 py-5"><div className="mx-auto flex max-w-3xl items-center justify-between gap-4"><Link href="/" className="font-bebas text-2xl" aria-label="RunToMax home">RUNTO<span className="text-[#1FE26C]">MAX</span></Link><a id="app-store-nav" href={GUIDE_STORE_URL} className="shrink-0 text-sm">Get the app</a></div></nav>
    <article className="mx-auto max-w-3xl px-6 py-16">
      <Link href="/guides/" className="mb-8 inline-block text-sm font-medium text-zinc-400 hover:text-white">← All guides</Link>
      <p className="mb-4 font-mono text-xs uppercase tracking-widest text-[#1FE26C]">RunToMax guide · Race day</p>
      <h1 className="font-bebas text-5xl uppercase leading-none md:text-7xl">{guide.title}</h1>
      <GuideDetails guide={guide} />
      <div className="legal-prose mt-8 text-lg leading-relaxed text-zinc-200">
        <p>Your watch buzzes for mile 13. You look up, expecting the finish, and the next thing you see is the <em>mile 13 sign</em>. By the time you cross the line, your Apple Watch says 13.3.</p>
        <p><strong>Yes, you can run a properly measured half marathon and finish with 13.3 miles on your watch.</strong> The course is 13.109 miles along its measured line. You may have run a little farther, and GPS may have added or missed some distance. The finish-screen number alone can’t tell you how much came from each.</p>

        <h2>Where did the extra distance come from?</h2>
        <p>Picture a left turn in the first mile. The course measurer can take the inside line. You’re on the right, boxed in behind three other runners, so you go around the outside. Later you cross the road for a cup of water. You really did cover more ground on those turns. The certified course follows the shortest route a runner is allowed to take. <a href="https://www.usatf.org/resources/course-certification/certification-procedures/position-on-gps-used-by-runners">USA Track &amp; Field explains how that measurement works.</a></p>
        <p>Then there’s the GPS trace. Tall buildings or heavy tree cover can interfere with the signal. After the race, zoom in on a street you remember well. If the line crosses through a building while you stayed on the pavement, you’ve found a stretch where the watch misplaced you. If the line hugs the road the whole way, you may never know exactly where the extra distance came from.</p>

        <h2>My watch beeped early. Am I still on pace?</h2>
        <p>Say you’re aiming for <strong>1:59:30</strong>. You start your timer as you cross the start line and leave it running through the water stops. Somewhere down the road, your watch buzzes for 10 km. You can already see the official 10 km sign up ahead.</p>
        <p>Hold your pace. When you pass the sign, glance at the timer. <strong>56:39 at the 10 km sign puts you on schedule.</strong> If it reads 57:09, you’re about 30 seconds behind. The early beep by itself gave you no reason to speed up. You can <Link href="/guides/half-marathon-pace-chart/">look up the mile and kilometre splits for your own finish goal</Link> before the start.</p>
        <p>You can do this with just time and lap pace on your race screen. Time is the number to read at a course marker. Lap pace is useful between markers, particularly once you’ve settled into the mile. In RunToMax, you can put both on the free five-field Watch screen. <Link href="/guides/apple-watch-running-pace/">Here’s how to choose the pace field.</Link> If you already have a timer you like, the same marker check works with that.</p>

        <h2>Which distance should I use after the race?</h2>
        <p>For your race recap, use the official distance and your chip time if the event provides one. Keep the watch recording for the details you’ll want later. Was that slow mile the one with the hill? Did you pick it back up afterwards? Let the watch run until you cross the actual finish mat, even if it says 13.1 a little early.</p>
        <p>If the discrepancy seems huge, check the organiser’s course map and any race-day diversion before blaming your watch. One <a href="https://www.reddit.com/r/AppleWatch/comments/1xb7rbh/apple_watch_gps_way_off_for_race_and_affected/">Apple Watch runner reported their distance was nearly a mile off</a> and said it threw off their pacing. That’s a good reason to look at the trace. For your next start line, write one halfway split on your hand. You’ll still have a pace check even if the GPS has a bad day.</p>
      </div>
      <a id="app-store-bottom" href={GUIDE_STORE_URL} className="mt-10 inline-block rounded-full bg-[#1FE26C] px-7 py-3 font-semibold text-black">Get RunToMax for Apple Watch</a>
    </article>
    <footer className="border-t border-zinc-900 px-6 py-8 text-center text-sm text-zinc-400"><Link href="/privacy/">Privacy</Link><span className="mx-4">·</span><Link href="/support/">Support</Link></footer>
  </main>;
}
