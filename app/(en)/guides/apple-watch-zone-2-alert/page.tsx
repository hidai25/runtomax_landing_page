import Link from "next/link";
import GuideDetails from "@/app/_components/GuideDetails";
import PageShell from "@/app/_components/PageShell";
import { guides } from "@/app/_lib/guides";
import { GUIDE_STORE_URL, pageMetadata } from "@/app/_lib/site";

const guide = guides.zoneTwoAlert;

export const metadata = pageMetadata(guide.path, {
  title: guide.title,
  description: guide.description,
  alternates: { canonical: guide.path },
  openGraph: { type: "article", publishedTime: guide.published, modifiedTime: guide.updated },
});

export default function ZoneTwoAlertGuide() {
  return (
    <PageShell lang="en" eyebrow="Running guides · Apple Watch" title={guide.title}
      updated={guide.updated} storeUrl={GUIDE_STORE_URL}
      intro={<p>In Apple’s Workout app, set a <strong>Zone 2 heart rate alert</strong> for <strong>Outdoor Run</strong> before you head out. When the trail starts to climb, you can keep your eyes on your footing and let the watch tell you when you’ve drifted out of range.</p>}>
      <h2>Set it before you start the timer</h2>
      <ol className="mb-6 list-decimal space-y-3 pl-6">
        <li>In Apple’s <strong>Workout</strong> app, turn the Digital Crown until you reach <strong>Outdoor Run</strong>. Stay on that screen for a moment.</li>
        <li>Tap the <strong>Alerts</strong> button on that workout. Under <strong>Heart Rate</strong>, choose <strong>Zone 2</strong>. You can use the range the watch has already worked out for you.</li>
        <li>Go back and start your run. Workout remembers the alert for that workout. If you want it for <strong>Indoor Run</strong> too, set it there separately.</li>
      </ol>
      <p>If you can see a coloured zone bar but have never felt a tap, you may have added the zone <em>view</em> and stopped there. Open <strong>Alerts</strong> before your next run and check which heart rate target is selected. <a href="https://support.apple.com/guide/watch/create-a-custom-workout-apd66fcd5c5c/watchos#apd974ddbaa3">Apple shows the Alerts button in its Workout guide.</a></p>

      <h2>My watch stayed quiet. What should I check?</h2>
      <p><strong>I felt a tap, but heard nothing.</strong> On the watch, open <strong>Settings → Workout → Voice Feedback</strong>. Apple uses this switch for spoken workout updates. If you want to hear them over a podcast, check which device your headphones are connected to. <a href="https://support.apple.com/guide/watch/start-a-workout-apdd16e8761a/watchos">Apple’s workout audio settings</a>.</p>
      <p><strong>I got no alerts at all on my long run.</strong> If you turned on Low Power Mode to stretch the battery, check <strong>Settings → Workout → Fewer GPS and Heart Rate Readings</strong>. On watches that offer it, using that setting in Low Power Mode turns off workout alerts during outdoor runs. <a href="https://support.apple.com/en-us/108320">Apple’s Low Power Mode guide</a>.</p>
      <p><strong>I can’t find my Zone 2 range.</strong> Apple needs your date of birth in Health on your iPhone to calculate your zones. Once that’s in place, you can <Link href={guides.heartRateZones.path}>see your zone on the watch and check your time in Zone 2 after the run</Link>.</p>

      <h2>If you record the run with RunToMax</h2>
      <p>For a steady run with RunToMax Pro, open <strong>Settings → Alerts → Target HR Zone</strong> in RunToMax on the watch. Tap <strong>Target zone</strong> and pick <strong>Zone 2</strong>. For a spoken cue as well, go to <strong>Settings → Voice</strong>, turn on <strong>Spoken Cues</strong> and enable <strong>HR zone alerts</strong>. Leave <strong>Quiet Mode</strong> off.</p>
      <p>Say you reach a short rise and your heart rate just tips into Zone 3. A few seconds there can pass quietly. RunToMax waits until you’re more than three beats per minute beyond the edge for 20 seconds before it taps. Once you’ve had that warning, it gives you a different tap when you settle back in range. This target is for steady runs. Intervals and races use their own cues.</p>
      <GuideDetails guide={guide} />
    </PageShell>
  );
}
