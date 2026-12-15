import GuideDetails from "@/app/_components/GuideDetails";
import { guideAlternates, guides } from "@/app/_lib/guides";
import { GUIDE_STORE_URL, pageMetadata } from "@/app/_lib/site";
import type { Metadata } from "next";
import Link from "next/link";

const guide = guides.withoutPhone;
const apple = "https://support.apple.com/en-us/108300";

export const metadata: Metadata = pageMetadata(guide.path, {
  title: "Running with Apple Watch without an iPhone: GPS and offline music",
  description: guide.description,
  authors: [{ name: "RunToMax", url: "https://runtomax.com/" }],
  openGraph: { type: "article", publishedTime: guide.published, modifiedTime: guide.updated },
  alternates: guideAlternates(guide.path),
});

export default function RunWithoutPhoneGuide() {
  return <main className="min-h-screen bg-black text-white">
    <nav aria-label="Primary" className="border-b border-white/10 px-6 py-5"><div className="mx-auto flex max-w-3xl items-center justify-between gap-4"><Link href="/" className="font-bebas text-2xl" aria-label="RunToMax home">RUNTO<span className="text-[#1FE26C]">MAX</span></Link><a id="app-store-nav" href={GUIDE_STORE_URL} className="shrink-0 text-sm">Get the app</a></div></nav>
    <article className="mx-auto max-w-3xl px-6 py-16">
      <Link href="/guides/" className="mb-8 inline-block text-sm font-medium text-zinc-400 hover:text-white">← All guides</Link>
      <p className="mb-4 font-mono text-xs uppercase tracking-widest text-[#1FE26C]">RunToMax guide · Apple Watch</p>
      <h1 className="font-bebas text-5xl uppercase leading-none md:text-7xl">Can I run with my Apple Watch without my iPhone?</h1>
      <GuideDetails guide={guide} />
      <div className="mt-8 rounded-2xl border border-[#1FE26C]/25 bg-[#1FE26C]/[0.07] p-6">
        <p className="text-lg leading-relaxed"><strong>Yes. An Apple Watch with built-in GPS can record your outdoor run while your iPhone stays home.</strong> You can also listen through Bluetooth headphones without a cellular plan if the music is downloaded to the watch.</p>
      </div>
      <div className="legal-prose mt-10 text-base leading-relaxed text-zinc-300">
        <h2>Can you run with Apple Watch without a phone and listen to music?</h2>
        <p>Yes. Download the playlist to the watch itself and connect your AirPods or other Bluetooth headphones to the watch. A playlist saved only on your iPhone stays behind with it.</p>
        <ul>
          <li><strong>Apple Music.</strong> If you subscribe, open the playlist in Music on the watch. Tap the more button, choose <strong>Add to Library</strong> if needed, then open the menu again and choose <strong>Download</strong>. If you sync albums you own from your iPhone, use the Music settings in the iPhone’s Watch app. <a href="https://support.apple.com/en-euro/guide/watch/apd483798d11/27/watchos/27">Apple’s watch music instructions</a></li>
          <li><strong>Spotify.</strong> Direct playback on the watch requires Premium. In Spotify on iPhone, open a playlist, tap the more button, choose <strong>Download to other devices</strong>, then select your watch. Once it finishes, open <strong>Your Library → Downloads</strong> in Spotify on the watch. Spotify Free can use the watch as a remote for the phone. <a href="https://support.spotify.com/us/article/spotify-on-apple-watch/">Spotify’s Apple Watch instructions</a></li>
        </ul>
        <p><strong>Try one song before the run.</strong> Leave your phone inside, step beyond its Bluetooth range and your home Wi-Fi, and start a fresh track from the watch’s downloads. On a cellular watch, briefly turn cellular off for this check and turn it back on afterward. If the song stays silent, check where your headphones are connected and whether the download finished.</p>
        <h2>Do I need a cellular Apple Watch to track my run?</h2>
        <p>A GPS model can log the route, distance and heart rate in Apple’s Workout app or RunToMax. Cellular matters if you want to stream something you haven’t downloaded, make a call or send a message away from Wi-Fi and your iPhone. <a href={apple}>What Apple Watch can do away from your iPhone</a></p>
        <h2>Before your first RunToMax run without the phone</h2>
        <ol className="list-decimal space-y-4 pl-5">
          <li><strong>Set up both apps.</strong> Open RunToMax on your iPhone and Watch, complete setup, and allow the Health and location permissions needed for recording.</li>
          <li><strong>Send the session before leaving.</strong> For a structured workout, open <strong>You → Workouts</strong> on iPhone and <strong>Send to Watch</strong> (or <strong>Send workout &amp; route</strong>). Open RunToMax on the Watch and check that the intended session has arrived. <Link href="/guides/interval-workouts-apple-watch/">Follow the interval setup guide</Link> if needed.</li>
          <li><strong>Check the Watch itself.</strong> Confirm the workout and battery before you put the phone away.</li>
          <li><strong>Start on your wrist.</strong> For an ordinary run, choose <strong>Outdoor</strong> in RunToMax on the Watch. For a sent session, open that workout and follow the Watch’s start flow.</li>
        </ol>
        <p>Basic Outdoor and Treadmill recording is free. If you’re just starting out, you can <Link href={guides.firstFiveK.path}>train for your first 5K on Apple Watch for free</Link>. Choose <strong>First 5K</strong> during setup and check for today’s planned run on your wrist before leaving home.</p>
        <h2>What happens when you get home?</h2>
        <p>End and save the workout on the Watch. Bring it near your iPhone and open RunToMax to review the run when syncing completes. For an outdoor run, open the same workout in Fitness on your iPhone to see the route your watch recorded. If you see a distance but no map, <Link href={guides.missingRunMap.path}>find the route map after your run</Link> and check which app has access to it.</p>
        <p>A fresh coaching decision is different from a workout already on the Watch. Refreshing Today’s call needs the iPhone to be reachable. Check the day’s guidance before leaving.</p>
        <h2>When would you still carry the phone?</h2>
        <p>Bring it if you want its camera, prefer its music setup, or rely on phone-based contact or location sharing. Runners describe <a href="https://www.reddit.com/r/AppleWatch/comments/1v98ipf/jogging_with_or_without_phone_if_you_have_gps/">both choices in this discussion</a>; that is individual preference, not evidence that one setup suits everyone.</p>
        <p>GPS recording alone does not mean you can make a call or share your location live. Check the connection and safety features available on your particular Watch before relying on them.</p>
        <p className="text-sm text-zinc-400">RunToMax recording, workout transfer and First 5K access checked against the 1.5.0 release source on December 12, 2026.</p>
        <p><Link href="/features/apple-watch/">Explore RunToMax on Apple Watch</Link> · <Link href="/support/">Setup help</Link></p>
      </div>
      <a id="app-store-bottom" href={GUIDE_STORE_URL} className="mt-10 inline-block rounded-full bg-[#1FE26C] px-7 py-3 font-semibold text-black">Get RunToMax</a>
    </article>
    <footer className="border-t border-zinc-900 px-6 py-8 text-center text-sm text-zinc-400"><Link href="/privacy/">Privacy</Link><span className="mx-4">·</span><Link href="/support/">Support</Link></footer>
  </main>;
}
