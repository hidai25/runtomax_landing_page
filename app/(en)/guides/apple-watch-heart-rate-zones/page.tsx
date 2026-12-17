import Image from "next/image";
import Link from "next/link";
import GuideDetails from "@/app/_components/GuideDetails";
import PageShell from "@/app/_components/PageShell";
import dimensions from "@/app/_lib/image-dimensions.json";
import { guides } from "@/app/_lib/guides";
import { GUIDE_STORE_URL, pageMetadata } from "@/app/_lib/site";

const guide = guides.heartRateZones;

export const metadata = pageMetadata(guide.path, {
  title: guide.title,
  description: guide.description,
  alternates: { canonical: guide.path },
  robots: { index: Boolean(guide.published), follow: true },
  openGraph: { type: "article", publishedTime: guide.published ?? undefined, modifiedTime: guide.updated },
});

export default function HeartRateZonesGuide() {
  return (
    <PageShell lang="en" eyebrow="Running guides · Heart rate" title={guide.title}
      updated={guide.updated} storeUrl={GUIDE_STORE_URL}
      intro={<>
        <p><strong>During a run</strong> in Apple’s Workout app, turn the Digital Crown until you reach <strong>Heart Rate Zones</strong>. If you see only bpm next to your pace, keep scrolling. The five colored zones have their own screen.</p>
        <p className="mt-3"><strong>After your run</strong>, open <strong>Fitness → Sessions</strong> on your iPhone. Choose the run and tap <strong>Show More</strong> next to <strong>Heart Rate</strong>.</p>
      </>}>
      <h2>Why can’t I see heart rate zones during my workout?</h2>
      <p>If you’ve scrolled through every screen and still can’t find your zone, check the views for that type of run. You can have zones on an outdoor run and still be missing them on the treadmill.</p>
      <ol className="mb-6 list-decimal space-y-3 pl-6">
        <li>Before you start the timer, open <strong>Workout</strong> on Apple Watch and find <strong>Outdoor Run</strong> or <strong>Indoor Run</strong>.</li>
        <li>Tap <strong>Views</strong> for that workout. Scroll to <strong>Heart Rate Zones</strong> and turn on <strong>Include</strong>.</li>
        <li>On your next run, turn the Digital Crown to the zones screen. It shows your current zone and how long you’ve spent in it.</li>
      </ol>
      <p>If the view is already on but your ranges are missing, check your date of birth in <strong>Health</strong> on your iPhone. Apple needs it to calculate your zones. <a href="https://support.apple.com/guide/watch/run-with-apple-watch-apd73a43493f/watchos">See Apple’s running workout views</a>.</p>

      <h2>Where do I find my Zone 2 range?</h2>
      <p>On the watch, open <strong>Settings → Workout → Heart Rate Zones</strong>. On iPhone, open the <strong>Watch</strong> app and go to <strong>My Watch → Workout → Heart Rate Zones</strong>. Look at the numbers beside Zone 2. Two runners can be at 142 bpm and see different zones.</p>
      <p>Want a tap when you drift out of range? <Link href={guides.zoneTwoAlert.path}>Set a Zone 2 alert for your run</Link>. Adding the view alone won’t turn on alerts.</p>

      <h2>How long was I in Zone 2?</h2>
      <p>In the expanded heart rate chart in Fitness on your iPhone, read the time beside <strong>Zone 2</strong>. On an interval run, your average might fall in Zone 2 even if you spent most of the session above it on the repeats and below it on the recoveries. <a href="https://support.apple.com/guide/watch/view-heart-rate-zones-apd897dccddf/watchos">Apple explains the time estimates and zone settings</a>.</p>

      <h2>Can I see my zone and pace on the same screen?</h2>
      <p>If you record with <a id="app-store-heart-rate-zones" href={GUIDE_STORE_URL}>RunToMax for Apple Watch</a>, the free running screen shows lap pace and heart rate together by default. Look below your bpm. A white triangle over the second segment from the left means Zone 2.</p>
      <figure className="mx-auto my-8 w-full max-w-72">
        <Image src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/watch-ultra4-metrics-en.webp`}
          alt="RunToMax showing pace and 165 bpm, with the white triangle above the fourth segment of the heart rate bar."
          {...dimensions["watch-ultra4-metrics-en.webp"]} className="mx-auto h-auto w-full max-w-60" />
        <figcaption className="mt-3 text-sm leading-relaxed">Example data on a customized screen. The white triangle marks Zone 4. The pace field shows the average for the run.</figcaption>
      </figure>
      <p>If the zone looks different from Apple’s, check <strong>Settings → Workout → HR Zones</strong> in RunToMax on the watch. The apps can use different ranges. If RunToMax has neither your age nor a maximum heart rate, the live bar uses a generic estimate.</p>
      <GuideDetails guide={guide} />
    </PageShell>
  );
}
