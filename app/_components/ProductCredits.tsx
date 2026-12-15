const appleMarks = "AirPods, Apple, Apple Music, Apple Watch, Digital Crown, HealthKit, iCloud, iPhone, StoreKit, watchOS, WeatherKit";

export default function ProductCredits({ lang }: { lang: "en" | "fr" }) {
  const fr = lang === "fr";
  return (
    <div className="mx-auto max-w-3xl px-6 py-5 text-center text-sm leading-relaxed text-zinc-400">
      <p>{fr
        ? "RunToMax publie ses guides de façon indépendante. Apple ne les parraine pas et ne les a pas approuvés."
        : "RunToMax publishes its guides independently. Apple has not sponsored or approved them."}</p>
      <details className="mt-2">
        <summary className="cursor-pointer underline underline-offset-4 hover:text-white focus-visible:outline focus-visible:outline-2">
          {fr ? "Marques citées" : "Trademark credits"}
        </summary>
        <p className="mt-3">
          {fr
            ? `${appleMarks} et le logo Apple sont des marques d’Apple Inc. App Store est une marque de service d’Apple Inc.`
            : `${appleMarks} and the Apple logo are trademarks of Apple Inc. App Store is a service mark of Apple Inc.`}
        </p>
        <p className="mt-2">
          {fr
            ? "Garmin, Garmin Connect, Forerunner et Enduro sont des marques de Garmin Ltd. ou de ses filiales. Les autres marques appartiennent à leurs propriétaires respectifs. Leur mention ne vaut pas approbation de RunToMax."
            : "Garmin, Garmin Connect, Forerunner and Enduro are trademarks of Garmin Ltd. or its subsidiaries. Other marks belong to their respective owners. References to these products do not imply endorsement of RunToMax."}
        </p>
      </details>
    </div>
  );
}
