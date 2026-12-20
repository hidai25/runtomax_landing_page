import AppFacts from "@/app/_components/AppFacts";
import { pageMetadata, workoutAccess, FR_WEBSITE_STORE_URL } from "@/app/_lib/site";
import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/app/_components/PageShell";
import HomeDevices from "@/app/_components/HomeDevices";
import { alternatesFor } from "@/app/_lib/site";

export const metadata: Metadata = pageMetadata("/fr/", {
  title: "Coach de course pour Apple Watch, iPhone et Garmin",
  description:
    "Préparez votre course avec un plan adapté à vos sorties et à vos disponibilités. Enregistrez vos séances sur Apple Watch ou iPhone et importez vos sorties Garmin.",
  alternates: alternatesFor("/", "fr"),
});

const features = [
  ["/fr/fonctionnalites/apple-watch/", "Suivi sur Apple Watch", "Écrans à composer, séances structurées avec vibrations, sans téléphone."],
  ["/fr/fonctionnalites/garmin/", "Avec une montre Garmin", "Importez vos nouvelles sorties et envoyez vos propres séances gratuitement."],
  ["/fr/fonctionnalites/coaching-apple-sante/", "Coaching depuis Apple Santé", "Vos courses passées comptent dès le premier jour. Un verdict après chaque sortie."],
  ["/fr/fonctionnalites/plans-de-course/", "Plans calés sur votre course", "Du 5 km au marathon. Le plan propose, vous décidez."],
  ["/fr/faq/", "FAQ avant d’acheter", "Faut-il une Apple Watch ? Et avec une Garmin ? Qu’est-ce qui est gratuit ? Que comprend Pro ?"],
  ["/fr/guides/", "Guides pratiques", "Fractionné, sortie sans iPhone, distance sur tapis : les réponses pas à pas."],
  ["/fr/precision/", "Précision mesurée", "Comment nous testons la distance face à une Garmin, avec les chiffres et les limites."],
] as const;

export default function FrenchHome() {
  return (
    <PageShell
      lang="fr"
      eyebrow="Coach course à pied · Apple Watch, iPhone, Garmin"
      title="Un plan de course construit à partir de vos dernières sorties"
      alternate="/"
      updated="2026-12-21"
      intro={
        <div className="grid items-center gap-6 sm:grid-cols-2">
          <div>
            <p>RunToMax adapte votre plan à votre objectif et à vos jours disponibles. Vous validez chaque changement. Essayez la première semaine gratuitement.</p>
            <a id="app-store-hero" href={FR_WEBSITE_STORE_URL} className="mt-5 inline-block rounded-full bg-[#1FE26C] px-5 py-3 text-base font-semibold text-black">Obtenir RunToMax sur l’App Store</a>
            <p className="mt-4 text-sm">Enregistrez sur Apple Watch ou avec l’iPhone seul sous iOS 26 ou ultérieur. Vous pouvez aussi <Link href="/fr/fonctionnalites/garmin/" className="text-white underline underline-offset-4">importer vos sorties Garmin</Link>.</p>
          </div>
          <HomeDevices lang="fr" />
        </div>
      }
    >
      <AppFacts lang="fr" page="home" />
      <h2>Ce que fait RunToMax</h2>
      <ul>
        <li><strong>Sur l’Apple Watch :</strong> des écrans que vous composez, des séances structurées (échauffement, répétitions, récupérations) avec une vibration à chaque transition, et aucune obligation d’emporter l’iPhone.</li>
        <li><strong>Avec une Garmin compatible :</strong> utilisez « Se connecter avec Apple » dans RunToMax, puis autorisez la connexion à Garmin Connect. Vos nouvelles sorties arrivent dans l’app après synchronisation, gratuitement. Vous pouvez aussi envoyer gratuitement vos propres séances au calendrier Garmin Connect, puis à la montre.</li>
        <li><strong>Sur l’iPhone :</strong> au premier lancement, avec votre accord, il lit les courses déjà présentes dans Apple Santé et en tire un profil de départ, dont une allure de seuil estimée sur vos 90 derniers jours.</li>
        <li><strong>Après chaque sortie :</strong> un verdict en français clair — ce que la course dit, et quoi faire ensuite. Chaque jour de plan reçoit une note face à ce qui était demandé.</li>
        <li><strong>Des plans calés sur une date de course</strong>, du 5 km au marathon, qui proposent des ajustements selon votre réponse à l’entraînement. Rien ne change en silence : vous approuvez.</li>
      </ul>

      <h2>En détail</h2>
      <ul>
        {features.map(([href, title, desc]) => (
          <li key={href}>
            <Link href={href}><strong>{title}</strong></Link> — {desc}
          </li>
        ))}
      </ul>

      <h2>Ce qu’il faut</h2>
      <ul>
        <li>Un iPhone sous iOS 17 ou plus récent. Pour enregistrer avec RunToMax sur Apple Watch, il faut watchOS 10 ou plus récent (Series 4 et suivantes, SE, Ultra).</li>
        <li>Sans montre : l’enregistrement avec l’iPhone seul demande iOS 26 ou ultérieur.</li>
        <li>Avec une Garmin : un compte Garmin Connect et une montre compatible. Seules les nouvelles sorties sont importées, pas l’historique.</li>
        <li>Réservé aux coureurs de 18 ans et plus. Application disponible en français, en anglais et en espagnol.</li>
      </ul>

      <h2>Prix</h2>
      <ul>
        <li><strong>Gratuit :</strong> l’enregistrement des sorties en extérieur et sur tapis sur l’Apple Watch, avec un écran de données et cinq champs au choix, la ceinture cardio, un résumé de base, votre historique, Apple Santé et l’export. L’enregistrement local ne demande aucun compte RunToMax. L’import de vos nouvelles sorties est également gratuit une fois Garmin Connect associé.</li>
        <li>{workoutAccess.fr} Aucun abonnement ne démarre automatiquement.</li>
        <li><strong>Essai Pro :</strong> les coureurs éligibles peuvent commencer un essai gratuit par Apple. Apple indique les conditions et le prix de renouvellement avant confirmation. L’abonnement se renouvelle automatiquement sauf résiliation.</li>
        <li><strong>RunToMax Pro :</strong> le coaching continu, la bibliothèque de séances, l’import de séances à partir de texte, les parcours, l’analyse approfondie, les écrans personnalisés et le coaching cloud. Abonnement annuel ou mensuel facturé par Apple au tarif de votre pays, avec un essai gratuit pour les personnes éligibles. Résiliable à tout moment.</li>
      </ul>
      <p>Pas de publicité, aucune vente de données. Vous choisissez les données à partager avec Garmin Connect.</p>
    </PageShell>
  );
}
