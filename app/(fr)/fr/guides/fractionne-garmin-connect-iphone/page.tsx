import GuideDetails from "@/app/_components/GuideDetails";
import PageShell from "@/app/_components/PageShell";
import { guideAlternates, guides } from "@/app/_lib/guides";
import { FR_GUIDE_STORE_URL, pageMetadata } from "@/app/_lib/site";

const guide = guides.garminFractionne;
export const metadata = pageMetadata(guide.path, {
  title: guide.title, description: guide.description,
  alternates: guideAlternates(guide.path), openGraph: { type: "article" },
});

export default function GarminGuide() {
  return (
    <PageShell lang="fr" eyebrow="Guide · Garmin Connect" title={guide.title} updated={guide.updated}
      alternate="/guides/send-interval-workout-garmin-connect/"
      storeUrl={FR_GUIDE_STORE_URL}
      intro={<p>Si votre séance est déjà prête dans RunToMax, vous pouvez la retrouver sur une Garmin compatible sans ressaisir chaque répétition. Il vous faut le compte Garmin Connect associé à votre montre et une synchronisation avant le départ. L’envoi de vos propres séances est gratuit ; pour la plupart des plans, les séances après la première semaine demandent RunToMax Pro.</p>}>
      <ol>
        <li><strong>Associez votre compte.</strong> Sur l’iPhone, ouvrez les réglages de RunToMax, puis Connexions et Garmin Connect. Suivez les étapes de connexion et autorisez l’envoi des entraînements.</li>
        <li><strong>Choisissez votre fractionné.</strong> Ouvrez votre séance de course dans le plan ou la bibliothèque RunToMax. Vérifiez les répétitions, les récupérations et la cible, puis touchez « Envoyer vers Garmin » et confirmez. Une séance de la bibliothèque est ajoutée au calendrier du jour. En envoyer une autre depuis la bibliothèque pour aujourd’hui remplace la précédente.</li>
        <li><strong>Vérifiez le calendrier.</strong> Dans Garmin Connect sur l’iPhone, ouvrez le calendrier à la date de la séance. Vérifiez son nom, puis synchronisez la montre. La confirmation dans RunToMax indique que Garmin Connect a reçu la séance.</li>
        <li><strong>Vérifiez sur la montre avant de partir.</strong> Ouvrez l’activité Course et cherchez la séance dans le calendrier d’entraînement. Les menus varient selon le modèle. Ouvrez le détail et vérifiez, par exemple, que vos six répétitions de 400 m et leurs récupérations sont bien là avant de lancer le chrono.</li>
      </ol>
      <h2>La séance apparaît sur l’iPhone mais pas sur la montre</h2>
      <p>Vérifiez la date, le compte Garmin et la montre sélectionnée, puis relancez la synchronisation dans Garmin Connect. Vérifiez que votre modèle accepte les séances programmées. Après la synchronisation, ouvrez le calendrier sur la montre et vérifiez la date de la séance. <a href="https://support.garmin.com/fr-FR/?faq=wZ52AaLbLG2GC1Lxu2l4k7">Gérer ses entraînements dans Garmin Connect</a>.</p>
      <h2>Faut-il un abonnement ?</h2>
      <p>L’enregistrement, l’import de vos nouvelles sorties Garmin, l’envoi de vos propres séances et la première semaine de chaque plan sont gratuits. La suite de la plupart des plans demande Pro. L’essai Pro, si vous y êtes éligible, devient un abonnement payant à renouvellement automatique sauf résiliation. Si vous préférez saisir votre séance vous-même, vous pouvez la créer directement dans Garmin Connect. <a href="/fr/faq/#garmin-connect">Tarifs et questions fréquentes</a>.</p>
      <p><a href="/fr/fonctionnalites/garmin/">RunToMax avec une montre Garmin</a> · <a href="/fr/guides/">Tous les guides</a></p>
      <GuideDetails guide={guide} />
    </PageShell>
  );
}
