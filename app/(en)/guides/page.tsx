import { WEBSITE_STORE_URL, SITE_URL, pageMetadata } from "@/app/_lib/site";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDownRight, ArrowRight } from "lucide-react";
import { guides as guideDefinitions } from "@/app/_lib/guides";

const description = "Estimate your half marathon time, calculate your pace, build Apple Watch workouts and send intervals to Garmin Connect with RunToMax.";

export const metadata: Metadata = pageMetadata("/guides/", {
  title: "Running Guides for Apple Watch and Garmin",
  description,
  alternates: { canonical: "/guides/", languages: { en: "/guides/", fr: "/fr/guides/", "x-default": "/guides/" } },
});

const waterLock = guideDefinitions.waterLock;

const garminTreadmill = guideDefinitions.garminTreadmill;
const guides = [
  {
    href: guideDefinitions.halfMarathonPredictor.path,
    category: "Calculator · Race prediction",
    title: guideDefinitions.halfMarathonPredictor.title,
    description: guideDefinitions.halfMarathonPredictor.description,
    date: guideDefinitions.halfMarathonPredictor.published,
    dateLabel: new Date(`${guideDefinitions.halfMarathonPredictor.published}T12:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }),
  },
  {
    href: guideDefinitions.targetPace.path,
    category: "Apple Watch · Race pacing",
    title: guideDefinitions.targetPace.title,
    description: guideDefinitions.targetPace.description,
    date: guideDefinitions.targetPace.published,
    dateLabel: new Date(`${guideDefinitions.targetPace.published}T12:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }),
  },
  {
    href: guideDefinitions.paceCalculator.path,
    category: "Calculator · Race pacing",
    title: guideDefinitions.paceCalculator.title,
    description: guideDefinitions.paceCalculator.description,
    date: guideDefinitions.paceCalculator.published,
    dateLabel: new Date(`${guideDefinitions.paceCalculator.published}T12:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }),
  },
  {
    href: guideDefinitions.firstFiveK.path,
    category: "Apple Watch · First 5K",
    title: guideDefinitions.firstFiveK.title,
    description: guideDefinitions.firstFiveK.description,
    date: guideDefinitions.firstFiveK.published,
    dateLabel: new Date(`${guideDefinitions.firstFiveK.published}T12:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }),
  },
  {
    href: guideDefinitions.zoneTwoAlert.path,
    category: "Apple Watch · Heart rate alerts",
    title: guideDefinitions.zoneTwoAlert.title,
    description: guideDefinitions.zoneTwoAlert.description,
    date: guideDefinitions.zoneTwoAlert.published,
    dateLabel: new Date(`${guideDefinitions.zoneTwoAlert.published}T12:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }),
  },
  {
    href: guideDefinitions.halfMarathonWatchDistance.path,
    category: "Apple Watch · Race distance",
    title: guideDefinitions.halfMarathonWatchDistance.title,
    description: guideDefinitions.halfMarathonWatchDistance.description,
    date: guideDefinitions.halfMarathonWatchDistance.published,
    dateLabel: new Date(`${guideDefinitions.halfMarathonWatchDistance.published}T12:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }),
  },
  {
    href: guideDefinitions.halfMarathonPace.path,
    category: "Race day · Half marathon",
    title: guideDefinitions.halfMarathonPace.title,
    description: guideDefinitions.halfMarathonPace.description,
    date: guideDefinitions.halfMarathonPace.published,
    dateLabel: new Date(`${guideDefinitions.halfMarathonPace.published}T12:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }),
  },
  {
    href: guideDefinitions.shoeMileage.path,
    category: "Apple Watch · Running gear",
    title: guideDefinitions.shoeMileage.title,
    description: guideDefinitions.shoeMileage.description,
    date: guideDefinitions.shoeMileage.published,
    dateLabel: new Date(`${guideDefinitions.shoeMileage.published}T12:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }),
  },
  ...(guideDefinitions.audioCues.published ? [{
    href: guideDefinitions.audioCues.path,
    category: "Apple Watch · Spoken splits",
    title: guideDefinitions.audioCues.title,
    description: guideDefinitions.audioCues.description,
    date: guideDefinitions.audioCues.published,
    dateLabel: new Date(`${guideDefinitions.audioCues.published}T12:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }),
  }] : []),
  {
    href: garminTreadmill.path,
    category: "Garmin · Treadmill",
    title: garminTreadmill.title,
    description: garminTreadmill.description,
    date: garminTreadmill.published,
    dateLabel: new Date(`${garminTreadmill.published}T12:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }),
  },
  ...(guideDefinitions.heartRateZones.published ? [{
    href: guideDefinitions.heartRateZones.path,
    category: "Apple Watch · Heart rate",
    title: guideDefinitions.heartRateZones.title,
    description: guideDefinitions.heartRateZones.description,
    date: guideDefinitions.heartRateZones.published,
    dateLabel: new Date(`${guideDefinitions.heartRateZones.published}T12:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }),
  }] : []),
  ...(guideDefinitions.vo2Accuracy.published ? [{
    href: guideDefinitions.vo2Accuracy.path,
    category: "Apple Watch · Cardio fitness",
    title: guideDefinitions.vo2Accuracy.title,
    description: guideDefinitions.vo2Accuracy.description,
    date: guideDefinitions.vo2Accuracy.published,
    dateLabel: new Date(`${guideDefinitions.vo2Accuracy.published}T12:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }),
  }] : []),
  {
    href: guideDefinitions.garminIntervalsEn.path,
    category: "Garmin Connect · Intervals",
    title: guideDefinitions.garminIntervalsEn.title,
    description: guideDefinitions.garminIntervalsEn.description,
    date: guideDefinitions.garminIntervalsEn.published,
    dateLabel: new Date(`${guideDefinitions.garminIntervalsEn.published}T12:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }),
  },
  ...(guideDefinitions.missingRunMap.published ? [{
    href: guideDefinitions.missingRunMap.path,
    category: "Apple Watch · Troubleshooting",
    title: guideDefinitions.missingRunMap.title,
    description: guideDefinitions.missingRunMap.description,
    date: guideDefinitions.missingRunMap.published,
    dateLabel: new Date(`${guideDefinitions.missingRunMap.published}T12:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }),
  }] : []),
  {
    href: guideDefinitions.runningCadence.path,
    category: "Apple Watch · Cadence",
    title: guideDefinitions.runningCadence.title,
    description: guideDefinitions.runningCadence.description,
    date: guideDefinitions.runningCadence.published,
    dateLabel: guideDefinitions.runningCadence.published
      ? new Date(`${guideDefinitions.runningCadence.published}T12:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" })
      : "Draft",
  },
  {
    href: waterLock.path,
    category: "Apple Watch · Run controls",
    title: waterLock.title,
    description: "Use Water Lock to keep rain and wet sleeves from tapping your run controls.",
    date: waterLock.published,
    dateLabel: waterLock.published
      ? new Date(`${waterLock.published}T12:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" })
      : "Draft",
  },
  {
    href: guideDefinitions.strydPower.path,
    category: "Apple Watch · Running power",
    title: guideDefinitions.strydPower.title,
    description: "Set a power range, connect your pod and follow watts in RunToMax Pro.",
    date: guideDefinitions.strydPower.published,
    dateLabel: guideDefinitions.strydPower.published
      ? new Date(`${guideDefinitions.strydPower.published}T12:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" })
      : "Draft",
  },
  {
    href: "/guides/apple-watch-ultra-action-button/",
    category: "Apple Watch Ultra · Controls",
    title: "Sweaty screen? Use the Apple Watch Ultra Action button",
    description: "Set up physical controls for pause, resume and laps when sweaty fingers make screen taps frustrating.",
    date: "2026-11-06",
    dateLabel: "November 6, 2026",
  },
  {
    href: "/guides/apple-watch-running-pace/",
    category: "Apple Watch · Pace",
    title: "Apple Watch pace jumping? Choose the right pace field",
    description: "What each pace number means and how to choose your fields in RunToMax.",
    date: "2026-11-04",
    dateLabel: "November 4, 2026",
  },
  {
    href: "/guides/run-apple-watch-without-iphone/",
    category: "Apple Watch · Getting started",
    title: guideDefinitions.withoutPhone.title,
    description: guideDefinitions.withoutPhone.description,
    date: "2026-11-03",
    dateLabel: "November 3, 2026",
  },
  {
    href: "/guides/apple-watch-treadmill-distance/",
    category: "Apple Watch · Treadmill",
    title: "Apple Watch and treadmill distance don’t match?",
    description: "Why the watch and the belt disagree on distance and pace, which to trust, and how to calibrate.",
    date: "2026-11-02",
    dateLabel: "November 2, 2026",
  },
  {
    href: "/guides/interval-workouts-apple-watch/",
    category: "Apple Watch · Workouts",
    title: guideDefinitions.intervals.title,
    description: guideDefinitions.intervals.description,
    date: "2026-10-31",
    dateLabel: "October 31, 2026",
  },
];

const tasks = [
  ["Fix a run", [
    [guideDefinitions.treadmill.path, "Correct treadmill distance"],
    [guideDefinitions.missingRunMap.path, "Find a missing route map"],
    [guideDefinitions.garminTreadmill.path, "Calibrate a Garmin"],
  ]],
  ["Choose a pace", [
    [guideDefinitions.halfMarathonPredictor.path, "Estimate a half marathon time"],
    [guideDefinitions.paceCalculator.path, "Calculate pace and splits"],
    [guideDefinitions.halfMarathonPace.path, "Check race day times"],
  ]],
  ["Set up your watch", [
    [guideDefinitions.targetPace.path, "Follow a target pace"],
    [guideDefinitions.intervals.path, "Create an interval workout"],
    [guideDefinitions.strydPower.path, "Set a Stryd power target"],
  ]],
] as const;

const visibleGuides = guides.filter(guide => guide.date);
const collection = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  url: `${SITE_URL}/guides/`,
  name: "Running guides for Apple Watch and Garmin",
  description,
  isPartOf: { "@id": `${SITE_URL}/#website` },
  mainEntity: {
    "@type": "ItemList",
    itemListElement: visibleGuides.map((guide, index) => ({
      "@type": "ListItem", position: index + 1, name: guide.title, url: SITE_URL + guide.href,
    })),
  },
};

export default function GuidesPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collection).replace(/</g, "\\u003c") }} />
      <header className="border-b border-white/[0.08]">
        <nav className="mx-auto flex min-h-16 max-w-6xl items-center justify-between gap-4 px-6" aria-label="Primary">
          <Link href="/" className="font-bebas text-2xl tracking-wide" aria-label="RunToMax home">RUNTO<span className="text-[#1FE26C]">MAX</span></Link>
          <div className="flex items-center gap-5 text-sm font-medium">
            <Link href="/fr/guides/" hrefLang="fr" lang="fr" className="text-zinc-400 transition-colors hover:text-white">Français</Link>
            <a id="app-store-nav" href={WEBSITE_STORE_URL} className="font-semibold text-white transition-colors hover:text-[#1FE26C]">Get the app</a>
          </div>
        </nav>
      </header>
      <section className="relative overflow-hidden border-b border-white/[0.08] px-6 py-10 sm:py-16">
        <div className="pointer-events-none absolute -right-16 top-0 h-64 w-64 rounded-full bg-[#1FE26C]/[0.09] blur-[100px]" />
        <div className="relative mx-auto max-w-6xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#1FE26C]">RunToMax guides</p>
          <h1 className="mt-6 max-w-3xl font-bebas text-6xl uppercase leading-[0.92] sm:text-8xl">Running<br /><span className="text-[#1FE26C]">guides</span></h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-zinc-400">{description}</p>
          <nav aria-label="Find a guide by task" className="mt-9 grid gap-6 border-t border-white/10 pt-7 md:grid-cols-3">
            {tasks.map(([task, links]) => (
              <div key={task}>
                <h2 className="mb-2 text-xl font-semibold">{task}</h2>
                {links.map(([href, label]) => (
                  <Link key={href} href={href} className="block py-2 text-[#1FE26C] hover:underline">{label} →</Link>
                ))}
              </div>
            ))}
          </nav>
          <a href="#latest" className="mt-9 inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-[#1FE26C]">All guides <ArrowDownRight className="h-4 w-4" aria-hidden="true" /></a>
        </div>
      </section>
      <section id="latest" className="mx-auto max-w-6xl px-6 py-20 sm:py-24" aria-labelledby="latest-heading">
        <div className="flex items-end justify-between gap-4 border-b border-white/[0.08] pb-5">
          <div><p className="font-mono text-xs uppercase tracking-[0.18em] text-[#1FE26C]">For your next run</p><h2 id="latest-heading" className="mt-3 font-bebas text-4xl uppercase">Latest guides</h2></div>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleGuides.map((guide) => (
            <article key={guide.href} className="group relative flex flex-col rounded-3xl border border-white/[0.09] bg-zinc-950 p-7 transition-colors hover:border-[#1FE26C]/40">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#1FE26C]">{guide.category}</p>
              <h3 className="mt-6 text-2xl font-bold leading-tight tracking-tight"><Link data-guide-card="" href={guide.href} className="after:absolute after:inset-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#1FE26C]">{guide.title}</Link></h3>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-zinc-400">{guide.description}</p>
              <div className="mt-8 flex items-center justify-between border-t border-white/[0.07] pt-5 text-xs text-zinc-500">{guide.date ? <time dateTime={guide.date}>{guide.dateLabel}</time> : <span>{guide.dateLabel}</span>}<span className="flex items-center gap-2 font-semibold text-zinc-300 group-hover:text-[#1FE26C]">Read guide <ArrowRight className="h-4 w-4" aria-hidden="true" /></span></div>
            </article>
          ))}
        </div>
      </section>
      <footer className="border-t border-white/[0.08] px-6 py-8 text-sm text-zinc-500"><div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-5"><Link href="/" className="font-bebas text-xl text-white">RUNTO<span className="text-[#1FE26C]">MAX</span></Link><div className="flex flex-wrap gap-6"><Link href="/support/" className="hover:text-white">Support</Link><Link href="/privacy/" className="hover:text-white">Privacy</Link><Link href="/terms/" className="hover:text-white">Terms</Link></div></div></footer>
      <section id="editorial" className="mx-auto max-w-6xl scroll-mt-20 px-6 pb-16">
        <h2 className="font-bebas text-4xl">How we check our guides</h2>
        <p className="mt-3 max-w-2xl leading-relaxed text-zinc-300">RunToMax publishes these guides to answer runners’ questions. We check product instructions against the release shown on each guide and link to original sources for device settings and calculations. A check of the app code alone does not establish how a device performed on a run.</p>
        <p className="mt-3 text-zinc-300">Found a different menu or a mistake? <Link className="text-[#1FE26C] underline" href="/support/">Send a correction</Link> with the guide link and app version.</p>
      </section>
    </main>
  );
}
