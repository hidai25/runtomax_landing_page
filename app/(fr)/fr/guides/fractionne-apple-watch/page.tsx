import GuideDetails from "@/app/_components/GuideDetails";
import PageShell from "@/app/_components/PageShell";
import { guideAlternates, guides } from "@/app/_lib/guides";
import { FR_GUIDE_STORE_URL, pageMetadata, workoutAccess } from "@/app/_lib/site";

const guide = guides.frIntervals;
export const metadata = pageMetadata(guide.path, {
  title: guide.title, description: guide.description,
  alternates: guideAlternates(guide.path),
  openGraph: { type: "article", publishedTime: guide.published, modifiedTime: guide.updated },
});

export default function FractionneAppleWatchGuide() {
  return (
    <PageShell lang="fr" eyebrow="Guide · Apple Watch" title={guide.title} updated={guide.updated}
      alternate="/guides/interval-workouts-apple-watch/" storeUrl={FR_GUIDE_STORE_URL}
      intro={<p>Sur l’iPhone, ouvrez <strong>RunToMax → Vous → Séances</strong>. {workoutAccess.fr}</p>}>
      <h2>Choisir une séance de la bibliothèque Pro</h2>
      <ol>
        <li>Ouvrez RunToMax sur l’iPhone, puis l’onglet <strong>Vous</strong> et <strong>Séances</strong>.</li>
        <li>Sous <strong>Course</strong>, choisissez une séance et ouvrez son détail.</li>
        <li>Touchez <strong>Envoyer à la montre</strong>. Ouvrez RunToMax sur l’Apple Watch pour la recevoir.</li>
      </ol>
      <h2>Composer son propre fractionné</h2>
      <p>Si le bouton <strong>+</strong> manque, quittez l’onglet <strong>Renforcement</strong> et ouvrez <strong>Mes séances</strong>. Vous pouvez créer et modifier vos propres séances gratuitement. L’import à partir de texte demande Pro.</p>
      <ol>
        <li>Dans <strong>Séances</strong>, touchez <strong>+</strong>, puis <strong>Créer une séance</strong>.</li>
        <li>Nommez la séance et choisissez extérieur ou tapis.</li>
        <li>Ajoutez un échauffement si vous en voulez un. Ouvrez <strong>Bloc 1</strong> pour régler le nombre de répétitions, la durée ou la distance de chaque effort, et la récupération.</li>
        <li>Ajoutez un autre bloc au besoin, réglez le retour au calme, puis touchez <strong>Enregistrer</strong>.</li>
        <li>Retrouvez votre séance sous <strong>Mes séances</strong> et touchez <strong>Envoyer à la montre</strong>. Ouvrez RunToMax sur la montre pour la recevoir, puis lancez la séance quand vous êtes prêt.</li>
      </ol>
      <p>Un exemple : si votre plan demande quatre efforts de deux minutes, réglez <strong>Répétitions</strong> sur 4 et <strong>Effort</strong> sur deux minutes. Si vous entrez huit minutes dans ce champ, les quatre répétitions totaliseront 32 minutes d’effort. Reprenez la récupération indiquée dans votre plan.</p>
      <h2>Pendant la séance</h2>
      <p>Échauffement, répétitions, récupérations et retour au calme s’enchaînent au poignet. La montre vibre à chaque transition et affiche la cible de l’étape en cours : inutile de fixer l’écran pour savoir qu’une répétition commence.</p>
      <h2>Si la séance n’est pas arrivée</h2>
      <p>Vérifiez que l’iPhone et l’Apple Watch sont jumelés, puis ouvrez RunToMax sur la montre. La mention <strong>En attente</strong> signifie que la séance attend d’être transmise. Elle ne signifie pas que votre course a commencé. Les libellés peuvent varier selon la version de l’app.</p>
      <h2>Vous courez avec une Garmin ?</h2>
      <p>Vous pouvez envoyer gratuitement vos propres séances vers le calendrier Garmin Connect. Le guide <a href="/fr/guides/fractionne-garmin-connect-iphone/">Envoyer une séance de fractionné vers Garmin Connect</a> décrit les étapes.</p>
      <p><a href="/fr/fonctionnalites/apple-watch/">RunToMax sur Apple Watch</a> · <a href="/fr/guides/">Tous les guides</a> · <a href="/support/">Aide</a> (en anglais)</p>
      <GuideDetails guide={guide} />
    </PageShell>
  );
}
