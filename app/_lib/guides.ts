import { guideImage, SITE_URL } from "./site";

export const guides = {
  halfMarathonPredictor: {
    path: "/guides/half-marathon-time-predictor/",
    title: "Half marathon time predictor from a 5K or 10K",
    description: "Enter a recent 5K or 10K race time to estimate your half marathon finish and pace per km and mile. See how close a 54:00 10K comes to a sub-2 half.",
    release: "1.5.2", devices: "iPhone and Apple Watch",
    published: "2026-12-20", updated: "2026-12-20",
  },
  targetPace: {
    path: "/guides/apple-watch-target-pace/",
    title: "How to set a target pace on Apple Watch and know if you’re on track",
    description: "Set a finish time with Apple Watch Pacer, see what 25 seconds ahead means in a 2:15 half marathon and decide when to use a pace alert.",
    release: "1.5.2", devices: "iPhone and Apple Watch",
    published: "2026-12-18", updated: "2026-12-18",
  },
  paceCalculator: {
    path: "/guides/running-pace-calculator/",
    title: "Running pace calculator for 5K, 10K, half marathon and marathon",
    description: "Enter a finish time, pace or treadmill speed. Get minutes per mile and per km, even splits and belt speeds in mph and km/h. See how to use them on Apple Watch.",
    release: "1.5.2", devices: "iPhone and Apple Watch",
    published: "2026-12-14", updated: "2026-12-21",
  },
  firstFiveK: {
    path: "/guides/apple-watch-5k-training-plan/",
    title: "How to train for your first 5K with an Apple Watch for free",
    description: "Set up run and walk intervals for your first outing, see when to switch, or follow the free First 5K plan on Apple Watch without starting a trial.",
    release: "1.5.0", devices: "iPhone and Apple Watch",
    published: "2026-12-12", updated: "2026-12-12",
  },
  zoneTwoAlert: {
    path: "/guides/apple-watch-zone-2-alert/",
    title: "How do I get my Apple Watch to alert me when I leave Zone 2?",
    description: "Set a Zone 2 heart rate alert for an outdoor run, check why your watch stayed quiet, and choose a wrist tap or a spoken cue in RunToMax.",
    release: "1.4.8", devices: "Apple Watch",
    published: "2026-12-09", updated: "2026-12-09",
  },
  halfMarathonWatchDistance: {
    path: "/guides/apple-watch-half-marathon-distance/",
    title: "Why did my Apple Watch say I ran 13.3 miles in a half marathon?",
    description: "Your watch beeps for mile 10 before the sign. Here’s why GPS and race distance can disagree, and how to tell if you’re still on pace for your finish time.",
    release: "1.4.7", devices: "iPhone and Apple Watch",
    published: "2026-12-05", updated: "2026-12-05",
  },
  halfMarathonPace: {
    path: "/guides/half-marathon-pace-chart/",
    title: "Half marathon pace chart: mile and kilometre splits for a sub-2 finish",
    description: "See every mile or kilometre split for a 1:59:30 half marathon, or choose a finish goal from 1:30 to 3:00. Check your elapsed time at each course marker.",
    release: "1.4.4", devices: "iPhone and Apple Watch",
    published: "2026-12-02", updated: "2026-12-21",
  },
  shoeMileage: {
    path: "/guides/track-running-shoe-mileage/",
    title: "How to track running shoe mileage with an Apple Watch",
    description: "Switching from Garmin or rotating two pairs? Carry over each shoe’s starting mileage, choose a pair on Apple Watch and fix a run logged against the wrong shoes.",
    release: "1.4.4", devices: "iPhone and Apple Watch",
    published: "2026-11-30", updated: "2026-11-30",
  },
  audioCues: {
    path: "/guides/apple-watch-running-voice-cues/",
    title: "How do I hear my pace every kilometre or mile during Apple Watch intervals?",
    description: "Get spoken splits across work and recovery in RunToMax, test your headphones before you run and check Voice Feedback in Apple’s Workout app.",
    release: "1.4.3", devices: "iPhone and Apple Watch",
    published: "2026-11-27", updated: "2026-11-27",
  },
  garminTreadmill: {
    path: "/guides/garmin-treadmill-calibrate-and-save/",
    title: "Garmin treadmill distance wrong? Why “Calibrate & Save” is missing",
    description: "Find the distance your Garmin must record, when to enter the belt reading and how to fix a saved treadmill run. See what happens to your lap paces.",
    release: "1.4.3", devices: "compatible Garmin watches and Garmin Connect",
    published: "2026-11-26", updated: "2026-12-21",
  },
  heartRateZones: {
    path: "/guides/apple-watch-heart-rate-zones/",
    title: "How to see heart rate zones on Apple Watch",
    description: "Seeing only bpm during a workout? Turn the Digital Crown to find your zone, add the missing view and check time in Zone 2 in Fitness on iPhone.",
    release: "1.5.2", devices: "iPhone and Apple Watch",
    published: "2026-11-25", updated: "2026-12-17",
  },
  vo2Accuracy: {
    path: "/guides/apple-watch-vo2-max-accuracy/",
    title: "How accurate is Apple Watch VO₂ max?",
    description: "Why your Apple Watch VO₂ max can drop while your running improves, how it compares with lab testing, and which run data to check before changing your training.",
    release: "1.4.1", devices: "iPhone and Apple Watch",
    published: "2026-11-23", updated: "2026-11-23",
  },
  frVo2Accuracy: {
    path: "/fr/guides/fiabilite-vo2-max-apple-watch/",
    title: "La VO₂ max de l’Apple Watch est-elle fiable ?",
    description: "Votre VO₂ max baisse alors que vous courez plus vite ? Découvrez la précision de l’Apple Watch et les données à comparer avant de modifier votre entraînement.",
    release: "1.4.1", devices: "iPhone et Apple Watch",
    published: "2026-11-23", updated: "2026-11-23",
  },
  garminIntervalsEn: {
    path: "/guides/send-interval-workout-garmin-connect/",
    title: "How to send an interval workout to Garmin Connect from your iPhone",
    description: "Send a RunToMax session to your Garmin Connect calendar and check the repeats on your watch before you run. Sending your own workouts is free.",
    release: "1.4", devices: "iPhone and Garmin Connect",
    published: "2026-11-21", updated: "2026-12-16",
  },
  frWithoutPhone: {
    path: "/fr/guides/courir-apple-watch-sans-iphone/",
    title: "Peut-on courir avec son Apple Watch sans iPhone ?",
    description: "Pas besoin de forfait cellulaire pour enregistrer une sortie. Ce qu’il faut préparer dans RunToMax, ce qui fonctionne sur la montre et ce qui demande une connexion.",
    release: "1.4", devices: "iPhone et Apple Watch",
    published: "2026-11-21", updated: "2026-11-21",
  },
  frTreadmill: {
    path: "/fr/guides/distance-tapis-apple-watch/",
    title: "Apple Watch et tapis de course : les distances ne correspondent pas ?",
    description: "Quelle distance retenir entre le tapis et la montre, comment corriger une sortie enregistrée avec RunToMax et reporter la distance du tapis dans Apple Santé.",
    release: "1.4", devices: "iPhone et Apple Watch",
    published: "2026-11-21", updated: "2026-11-22",
  },
  frIntervals: {
    path: "/fr/guides/fractionne-apple-watch/",
    title: "Créer une séance de fractionné pour son Apple Watch",
    description: "Composez votre séance de fractionné dans RunToMax sur l’iPhone, envoyez-la à votre Apple Watch et suivez les répétitions au poignet.",
    release: "1.5.2", devices: "iPhone et Apple Watch",
    published: "2026-11-21", updated: "2026-12-21",
  },
  missingRunMap: {
    path: "/guides/apple-watch-run-map-missing/",
    title: "Apple Watch saved my run. Where is the route map?",
    description: "Find out what to check when Apple Watch saves your distance but the route map is missing in Fitness or RunToMax, even after a phone-free outdoor run.",
    release: "1.4",
    published: "2026-11-21", updated: "2026-12-21",
  },
  runningCadence: {
    path: "/guides/apple-watch-running-cadence/",
    title: "How to see running cadence on Apple Watch",
    description: "Find running cadence in Apple’s Workout app or add it to your RunToMax screen. Understand steps per minute, free field choices and the difference from pace.",
    release: "1.5.2",
    published: "2026-11-20", updated: "2026-12-21",
  },
  garminFractionne: {
    path: "/fr/guides/fractionne-garmin-connect-iphone/",
    title: "Comment envoyer une séance de fractionné vers Garmin Connect depuis son iPhone ?",
    description: "Retrouvez votre séance RunToMax dans le calendrier Garmin Connect et vérifiez les répétitions sur votre montre avant de courir. L’envoi de vos propres séances est gratuit.",
    devices: "iPhone et Garmin Connect",
    published: "2026-11-19", updated: "2026-12-16",
  },
  waterLock: {
    path: "/guides/apple-watch-water-lock-running/",
    title: "How to lock your Apple Watch screen on a rainy run",
    description: "Stop rain or a wet sleeve from tapping your Apple Watch. Turn on Water Lock during a run, then unlock the screen to pause or save in RunToMax.",
    published: "2026-11-19", updated: "2026-11-19",
  },
  strydPower: {
    path: "/guides/stryd-power-apple-watch/",
    title: "Run by watts with Stryd and RunToMax on Apple Watch",
    description: "Pair your Stryd pod with RunToMax, set a power target in watts or a percentage of your threshold, and follow the guidance on Apple Watch. Requires RunToMax Pro.",
    release: "1.5.2",
    published: "2026-11-10", updated: "2026-12-21",
  },
  ultraActionButton: {
    path: "/guides/apple-watch-ultra-action-button/",
    title: "Sweaty screen? Use the Apple Watch Ultra Action button",
    description: "Sweaty fingers making screen taps difficult? Set up the Apple Watch Ultra Action button in RunToMax to pause, resume, mark laps and start a run.",
    published: "2026-11-06", updated: "2026-11-06",
  },
  runningPace: {
    path: "/guides/apple-watch-running-pace/",
    title: "Apple Watch pace jumping? Choose the right pace field",
    description: "Understand Pace, Lap Pace, Smoothed Pace and Avg Pace, then choose the running fields you want in RunToMax on Apple Watch.",
    release: "1.5.2",
    published: "2026-11-04", updated: "2026-12-21",
  },
  withoutPhone: {
    path: "/guides/run-apple-watch-without-iphone/",
    title: "Can I run with my Apple Watch without my iPhone?",
    description: "Leave your iPhone at home. See what GPS records, how to play downloaded music and where to find your route map after the run.",
    release: "1.5.0",
    published: "2026-11-03", updated: "2026-12-21",
  },
  intervals: {
    path: "/guides/interval-workouts-apple-watch/",
    title: "How to create an interval workout for Apple Watch on your iPhone",
    description: "Set repeats, work and recovery in RunToMax for free. Send the workout to your Apple Watch and check what to do if it stays queued.",
    release: "1.5.2",
    published: "2026-10-31", updated: "2026-12-21",
  },
  treadmill: {
    path: "/guides/apple-watch-treadmill-distance/",
    title: "Apple Watch and treadmill distance don’t match?",
    description: "Calibrate your Apple Watch outdoors for better treadmill estimates. See how to save the belt distance to Apple Health after a RunToMax run.",
    release: "1.4.6",
    published: "2026-11-02", updated: "2026-12-21",
  },
} as const;
export type Guide = (typeof guides)[keyof typeof guides];
export const publishedGuides = Object.values(guides).filter(guide => guide.published);

/** A guide and its translation: English path -> French path. The pages'
 *  hreflang alternates and the sitemap are derived from it. */
export const GUIDE_PAIRS: Record<string, string> = {
  [guides.vo2Accuracy.path]: guides.frVo2Accuracy.path,
  "/guides/send-interval-workout-garmin-connect/": "/fr/guides/fractionne-garmin-connect-iphone/",
  "/guides/run-apple-watch-without-iphone/": "/fr/guides/courir-apple-watch-sans-iphone/",
  "/guides/apple-watch-treadmill-distance/": "/fr/guides/distance-tapis-apple-watch/",
  "/guides/interval-workouts-apple-watch/": "/fr/guides/fractionne-apple-watch/",
};

/** `alternates` for a guide: its own canonical, plus the hreflang pair when
 *  it has a translation. */
export function guideAlternates(path: string) {
  const en = path in GUIDE_PAIRS ? path : Object.keys(GUIDE_PAIRS).find(key => GUIDE_PAIRS[key] === path);
  if (!en) return { canonical: path };
  return { canonical: path, languages: { en, fr: GUIDE_PAIRS[en], "x-default": en } };
}

export function guideJsonLd(guide: Guide) {
  const url = `${SITE_URL}${guide.path}`;
  const fr = guide.path.startsWith("/fr/");
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting", "@id": `${url}#article`, url,
        headline: guide.title, description: guide.description, inLanguage: guide.path.startsWith("/fr/") ? "fr" : "en",
        datePublished: guide.published ?? undefined, dateModified: guide.updated,
        author: { "@type": "Organization", "@id": `${SITE_URL}/#org`, name: "RunToMax", url: SITE_URL },
        publisher: { "@id": `${SITE_URL}/#org` },
        mainEntityOfPage: url, image: guideImage(guide.path).url,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "RunToMax", item: `${SITE_URL}${fr ? "/fr/" : "/"}` },
          { "@type": "ListItem", position: 2, name: "Guides", item: `${SITE_URL}${fr ? "/fr/guides/" : "/guides/"}` },
          { "@type": "ListItem", position: 3, name: guide.title, item: url },
        ],
      },
    ],
  };
}
