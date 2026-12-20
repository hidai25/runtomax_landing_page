import Link from "next/link";
import PageShell from "@/app/_components/PageShell";
import { guides } from "@/app/_lib/guides";
import { SITE_URL, pageMetadata } from "@/app/_lib/site";

const description = "Des guides pratiques pour courir avec RunToMax : fractionné sur Apple Watch ou Garmin, sortie sans iPhone, distance sur tapis de course.";

export const metadata = pageMetadata("/fr/guides/", {
  title: "Guides de course à pied pour Apple Watch et Garmin",
  description,
  alternates: { canonical: "/fr/guides/", languages: { en: "/guides/", fr: "/fr/guides/", "x-default": "/guides/" } },
});

const listed = [
  [guides.frVo2Accuracy, "Apple Watch · VO₂ max"],
  [guides.garminFractionne, "Garmin Connect"],
  [guides.frIntervals, "Apple Watch · Fractionné"],
  [guides.frWithoutPhone, "Apple Watch · Sans téléphone"],
  [guides.frTreadmill, "Apple Watch · Tapis de course"],
] as const;

const collection = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  url: `${SITE_URL}/fr/guides/`,
  name: "Guides de course à pied pour Apple Watch et Garmin",
  description,
  inLanguage: "fr",
  hasPart: listed.map(([guide]) => ({ "@type": "BlogPosting", headline: guide.title, url: `${SITE_URL}${guide.path}` })),
};

export default function FrenchGuides() {
  return (
    <PageShell lang="fr" eyebrow="Guides" title="Guides pratiques" alternate="/guides/" updated="2026-12-21"
      intro={<p>Des réponses courtes aux questions qui reviennent avant et après une sortie : préparer un fractionné, courir sans téléphone, réconcilier la montre et le tapis. Chaque guide indique ce qui est gratuit et ce qui demande Pro.</p>}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collection).replace(/</g, "\\u003c") }} />
      <nav aria-label="Choisir un guide" className="flex flex-wrap gap-x-6">
        <Link className="py-2" href={guides.frTreadmill.path}>Corriger la distance sur tapis</Link>
        <Link className="py-2" href={guides.frIntervals.path}>Préparer un fractionné</Link>
        <Link className="py-2" href={guides.frWithoutPhone.path}>Courir sans iPhone</Link>
      </nav>
      <h2>Tous les guides</h2>
      <ul>
        {listed.map(([guide, category]) => (
          <li key={guide.path}>
            <Link data-guide-card="" href={guide.path}><strong>{guide.title}</strong></Link>
            <br />
            <span className="text-sm text-zinc-500">{category}</span> — {guide.description}
          </li>
        ))}
      </ul>
      <p>D’autres guides existent en anglais sur la page <Link href="/guides/" hrefLang="en">Guides</Link>.</p>
      <h2 id="editorial" className="scroll-mt-20">Comment nous vérifions nos guides</h2>
      <p>RunToMax publie ces guides pour répondre aux questions des coureurs. Nous vérifions les étapes dans la version indiquée et citons nos sources pour les réglages et les calculs. Une vérification du code ne remplace pas un essai sur le terrain.</p>
      <p>Une erreur ou un menu différent ? <Link href="/support/">Écrivez-nous</Link> avec le lien du guide et votre version de l’app.</p>
    </PageShell>
  );
}
