
import { Member, SiteContent, Article } from './types';

export const contributionTiers = [
    { label: 'De 601 à 1200 DT nets/mois : 15 DT/an', value: '15 DT/an' },
    { label: 'De 1201 à 1600 DT nets/mois : 25 DT/an', value: '25 DT/an' },
    { label: 'De 1601 à 2000 DT nets/mois : 30 DT/an', value: '30 DT/an' },
    { label: 'De 2001 à 3000 DT nets/mois : 40 DT/an', value: '40 DT/an' },
    { label: 'Au-delà de 3000 DT nets/mois : 50 DT/an', value: '50 DT/an' },
];

export const articleCategories = ['Annonce', 'Événement', 'Convention', 'Divers'];

export const initialMembers: Member[] = [
  {
    id: '1',
    nom: 'Doe',
    prenom: 'John',
    telephone: '12345678',
    email: 'john.doe@example.com',
    typePersonnel: 'Actif',
    cotisation: '40 DT/an',
    status: 'pending',
  }
];

export const initialArticles: Article[] = [
    {
        id: 'article-1',
        title: 'Bienvenue sur le nouveau site de l\'Amicale !',
        content: 'Nous sommes ravis de vous accueillir sur notre nouvelle plateforme. Explorez les différentes sections pour découvrir nos activités, nos textes fondateurs et les avantages réservés à nos membres.',
        publishedDate: new Date().toISOString(),
        category: 'Annonce',
    }
];

export const initialContent: SiteContent = {
  about: `L’Amicale de l’Institut Pasteur de Tunis est une association sociale et solidaire, créée pour renforcer les liens entre les membres du personnel et améliorer leur qualité de vie au travail.

Notre mission est de promouvoir l'entraide, la convivialité et la solidarité à travers diverses activités et services destinés à l'ensemble des agents de l’institut.

Nos activités principales :
🌟 Activités sociales : Aide et accompagnement des agents dans des situations particulières ou urgentes (maladie, décès, accidents, etc.).
🧳 Voyages et sorties : Voyages organisés en Tunisie. Sorties culturelles, sportives et familiales pour renforcer la cohésion.
🤝 Conventions : Signature de partenariats avec diverses entreprises (santé, transport, habillement, loisirs, etc.) afin d'offrir des tarifs préférentiels aux agents pasteuriens.
🍽️ Distribution de tickets repas : Facilitation de l'accès aux repas pour les agents.`,
  
  regulations: `
<h2 class="text-2xl font-black mb-8 text-slate-900 border-b pb-4">Règlement intérieur de l’Amicale des agents de l’Institut Pasteur de Tunis</h2>

<div class="space-y-12">
    <section>
        <h3 class="text-primary font-black uppercase tracking-widest text-sm mb-6">Titre I : Principes généraux</h3>
        <div class="space-y-6">
            <p><strong>Article 1 :</strong> Le règlement intérieur fixe les modalités de fonctionnement et de gestion de l’Amicale. Il peut être modifié selon la même procédure que celle prévue pour la modification des statuts.</p>
            <p><strong>Article 2 :</strong> Le règlement intérieur ne peut en aucun cas être en contradiction avec les statuts de l’Amicale.</p>
        </div>
    </section>

    <section>
        <h3 class="text-primary font-black uppercase tracking-widest text-sm mb-6">Titre II : Assemblée générale – Conditions de candidature – Élections</h3>
        <div class="space-y-6">
            <p><strong>Article 3 :</strong> L’assemblée générale ordinaire se tient conformément aux dispositions prévues par les statuts. Le bureau directeur en assure l’organisation (convocation ou annonce, fixation du lieu, enregistrement des participants). L’assemblée générale élective se tient dans les mêmes conditions, sous réserve des dispositions des articles suivants.</p>
            
            <p><strong>Article 4 : Conditions de candidature</strong><br/>Peut se porter candidat au poste de membre du bureau directeur tout adhérent remplissant les conditions suivantes :
                <ul class="list-disc ml-6 mt-2 space-y-2">
                    <li>Être membre actif, en fonction, et titularisé à l’Institut.</li>
                    <li>Justifier d’une ancienneté d’au moins deux ans au sein de l’Amicale.</li>
                    <li>Être à jour du paiement de ses cotisations annuelles pour les deux dernières années.</li>
                    <li>Déposer sa candidature par une demande enregistrée au bureau d’ordre dans les délais fixés.</li>
                </ul>
            </p>

            <p><strong>Article 5 :</strong> L’assemblée générale élective est organisée tous les trois ans en parallèle avec l’assemblée générale ordinaire de l’année en cours. Le processus électoral suit les étapes suivantes :
                <ul class="list-decimal ml-6 mt-2 space-y-2">
                    <li>Décision du bureau directeur affichée publiquement.</li>
                    <li>Ouverture des candidatures (au moins 1 mois avant).</li>
                    <li>Clôture des candidatures (10 jours ouvrables après).</li>
                    <li>Examen des candidatures (15 jours après ouverture).</li>
                    <li>Affichage des listes (10 jours avant l’élection).</li>
                    <li>Date limite des recours (5 jours avant).</li>
                    <li>Affichage final (2 jours avant).</li>
                </ul>
            </p>

            <p><strong>Article 6 :</strong> Le bureau directeur est composé des neuf membres ayant obtenu le plus grand nombre de voix, répartis par catégorie professionnelle. Les postes sont : Président, Vice-président, Secrétaire général, Secrétaire général adjoint, Trésorier, Trésorier adjoint, et trois Membres.</p>
            
            <p><strong>Article 7 : Scrutin</strong><br/>L’élection a lieu au scrutin secret et direct. Le vote respecte la répartition des sièges par catégories professionnelles fixée dans les statuts. Le dépouillement des votes est public.</p>
            
            <p><strong>Article 8 :</strong> La répartition des fonctions se fait lors de la première réunion du bureau élu. Pour la présidence, le candidat doit obtenir les deux tiers des voix au premier tour, ou la majorité absolue au second tour.</p>
            
            <p><strong>Article 9 : Finances</strong><br/>Toutes les opérations financières s’arrêtent la veille de l’assemblée générale. Le bureau sortant prépare un relevé bancaire, collecte les pièces justificatives et établit une liste des opérations en cours pour la passation.</p>
        </div>
    </section>

    <section>
        <h3 class="text-primary font-black uppercase tracking-widest text-sm mb-6">Titre III : Carte d’adhésion et dons</h3>
        <div class="space-y-6">
            <p><strong>Article 10 :</strong> Chaque membre reçoit une carte d’adhésion numérotée après paiement de sa cotisation.</p>
            <p><strong>Article 11 :</strong> Des registres distincts sont tenus pour les cotisations et les dons.</p>
            <p><strong>Article 12 :</strong> La période d’adhésion s’ouvre le 1er janvier et se clôture le 31 mars. Seuls les membres à jour peuvent bénéficier des services de l’Amicale.</p>
            <p><strong>Article 13 :</strong> Les aides financières sont réservées exclusivement aux adhérents.</p>
            <p><strong>Article 14 :</strong> Les retraités de l’Institut Pasteur et leurs familles bénéficient des services de l’Amicale sans cotisation.</p>
        </div>
    </section>

    <section>
        <h3 class="text-primary font-black uppercase tracking-widest text-sm mb-6">Titre IV : Organisation administrative</h3>
        <div class="space-y-6">
            <p><strong>Article 15 :</strong> Tout membre du bureau s’engage à assister aux réunions et à s’acquitter de sa cotisation.</p>
            <p><strong>Article 17 : Répartition des tâches</strong>
                <ul class="list-disc ml-6 mt-2 space-y-2">
                    <li><strong>Le Président :</strong> Dirige les travaux.</li>
                    <li><strong>Le Secrétaire général :</strong> Tient les registres et la correspondance.</li>
                    <li><strong>Le Trésorier :</strong> Encaisse, paie et tient la comptabilité officielle.</li>
                </ul>
            </p>
            <p><strong>Article 19 : Absences</strong><br/>Trois absences consécutives injustifiées entraînent un avertissement, puis la perte de la qualité de membre du bureau.</p>
            <p><strong>Article 21 : Aides Sociales</strong><br/>Les aides sont limitées aux cas de : décès du conjoint/ascendant/descendant, maladie grave non couverte, ou cas exceptionnels décidés par le bureau.</p>
            <p><strong>Article 22 :</strong> Le bureau directeur se réunit au moins une fois par mois. Les décisions sont prises par consensus ou vote à la majorité simple.</p>
        </div>
    </section>
</div>
`,

  statutes: `
<h2 class="text-2xl font-black mb-8 text-slate-900 border-b pb-4">Statuts de l’Association Amicale du Personnel de l’Institut Pasteur de Tunis</h2>

<div class="space-y-12">
    <section>
        <h3 class="text-emerald-600 font-black uppercase tracking-widest text-sm mb-6">Titre I : Constitution</h3>
        <div class="space-y-6">
            <p><strong>Article 1 :</strong> Association dénommée « Amicale du Personnel de l’Institut Pasteur de Tunis », soumise au décret n°88 de l’année 2011. La durée est illimitée.</p>
            <p><strong>Article 2 : Objectifs</strong>
                <ul class="list-disc ml-6 mt-2 space-y-2">
                    <li>Renforcement des liens de convivialité et solidarité.</li>
                    <li>Favoriser la communication professionnelle.</li>
                    <li>Encourager les initiatives collectives.</li>
                </ul>
            </p>
            <p><strong>Article 3 :</strong> Le siège est fixé à l’Institut Pasteur de Tunis, 13 Place Pasteur – Belvédère – Tunis.</p>
        </div>
    </section>

    <section>
        <h3 class="text-emerald-600 font-black uppercase tracking-widest text-sm mb-6">Titre II : Composition – Adhésion</h3>
        <div class="space-y-6">
            <p><strong>Article 4 :</strong> L’association se compose de membres actifs (en fonction), d'agents retraités (membres de droit) et d'anciens agents.</p>
            <p><strong>Article 5 :</strong> Cotisation annuelle obligatoire avant le 31 mars. Le non-paiement entraîne la suspension de l’adhésion.</p>
            <p><strong>Article 6 :</strong> La qualité de membre se perd par démission ou radiation pour faute grave décidée par le comité directeur.</p>
        </div>
    </section>

    <section>
        <h3 class="text-emerald-600 font-black uppercase tracking-widest text-sm mb-6">Titre III : Organisation administrative et financière</h3>
        <div class="space-y-6">
            <p><strong>Article 8 :</strong> Administration par un comité directeur de 9 membres élus pour trois ans.</p>
            <p><strong>Article 9 : Représentation des corps</strong>
                <ul class="list-disc ml-6 mt-2 space-y-2">
                    <li>Corps scientifique : 2 membres</li>
                    <li>Corps technique et technologique : 3 membres</li>
                    <li>Corps administratif : 2 membres</li>
                    <li>Corps ouvrier : 2 membres</li>
                </ul>
            </p>
            <p><strong>Article 11 :</strong> Réunion mensuelle obligatoire. Quorum fixé à la moitié des membres.</p>
            <p><strong>Article 12 :</strong> Le comité dispose de toutes les compétences de gestion courante, adhésion et radiation.</p>
            <p><strong>Article 15 : Ressources</strong><br/>Cotisations, parrainages, mécénats, recettes d’activités, dons et subventions.</p>
            <p><strong>Article 16 :</strong> Les paiements nécessitent la double signature du président et du trésorier.</p>
            <p><strong>Article 19 :</strong> Comptabilité conforme au système comptable des entreprises.</p>
        </div>
    </section>
</div>
`
};
