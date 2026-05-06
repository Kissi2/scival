import MemoryCard, { Memory } from "@/components/MemoryCard";
import { Tv } from "lucide-react";

const memories: Memory[] = [
  {
    id: 201,
    title: "RTI 1 et la couverture de l'actualité politique ivoirienne : entre service public et allégeance gouvernementale",
    author: "Aka Christelle",
    date: "Août 2024",
    excerpt: "Analyse du traitement de l'information politique par la Radiodiffusion Télévision Ivoirienne lors des élections de 2020 et 2023, interrogeant l'indépendance éditoriale d'une chaîne publique sous financement d'État.",
    category: "Journalisme Télé",
    categoryColor: "bg-orange-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 118,
    downloads: 487,
    views: 2390,
    featured: true,
  },
  {
    id: 202,
    title: "La montée des chaînes privées ivoiriennes : NCI, Life TV et la fragmentation du paysage audiovisuel",
    author: "Traoré Ismail",
    date: "Juin 2024",
    excerpt: "Étude du paysage télévisuel privé ivoirien post-2012, analysant les stratégies de programmation, le financement et l'audience des chaînes NCI, Life TV et La 3 face à l'offre publique de la RTI.",
    category: "Journalisme Télé",
    categoryColor: "bg-orange-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 104,
    downloads: 341,
    views: 1980,
    featured: true,
  },
  {
    id: 203,
    title: "Le direct télévisé lors des crises sécuritaires en Côte d'Ivoire (2020–2024)",
    author: "Ouattara Djeneba",
    date: "Juillet 2024",
    excerpt: "Analyse des pratiques du journalisme en direct lors des incidents sécuritaires survenus en Côte d'Ivoire, évaluant la gestion éditoriale de l'urgence, la vérification des sources et le traitement de l'image violente.",
    category: "Journalisme Télé",
    categoryColor: "bg-orange-500",
    university: "Institut des sciences et techniques de la communication — Licence 3",
    pages: 86,
    downloads: 259,
    views: 1740,
  },
  {
    id: 204,
    title: "Représentation des femmes dans les journaux télévisés ivoiriens",
    author: "Gnagne Ahou",
    date: "Mai 2024",
    excerpt: "Étude sémiotique des JT de RTI 1, NCI et Life TV analysant la place accordée aux femmes en tant que sujets d'information et journalistes présentatrices, sur une période de six mois en 2023.",
    category: "Journalisme Télé",
    categoryColor: "bg-orange-500",
    university: "Institut des sciences et techniques de la communication — Licence 3",
    pages: 79,
    downloads: 213,
    views: 1510,
  },
  {
    id: 205,
    title: "Télévision et cohésion sociale en Côte d'Ivoire : le rôle des émissions de débat post-crise",
    author: "Koné Bintou",
    date: "Avril 2024",
    excerpt: "Évaluation du rôle des émissions de dialogue et de réconciliation diffusées sur les chaînes ivoiriennes entre 2012 et 2024, dans la construction d'un récit national apaisé après les crises électorales.",
    category: "Journalisme Télé",
    categoryColor: "bg-orange-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 135,
    downloads: 398,
    views: 2260,
  },
  {
    id: 206,
    title: "L'information sportive à la télévision ivoirienne : entre passion populaire et faiblesse éditoriale",
    author: "Yao Franck",
    date: "Février 2024",
    excerpt: "Analyse des pratiques journalistiques sportives des chaînes ivoiriennes lors de la Coupe d'Afrique des Nations 2023 organisée en Côte d'Ivoire, interrogeant la qualité de la production et le traitement de la défaite.",
    category: "Journalisme Télé",
    categoryColor: "bg-orange-500",
    university: "Institut des sciences et techniques de la communication — Licence 3",
    pages: 91,
    downloads: 462,
    views: 2870,
  },
  {
    id: 207,
    title: "Publicité télévisée et stéréotypes culturels en Côte d'Ivoire",
    author: "Bédié Lucienne",
    date: "Janvier 2024",
    excerpt: "Décryptage des représentations culturelles et ethniques véhiculées par les spots publicitaires diffusés sur les chaînes ivoiriennes, analysant leur impact sur les perceptions identitaires des téléspectateurs.",
    category: "Journalisme Télé",
    categoryColor: "bg-orange-500",
    university: "Institut des sciences et techniques de la communication — Licence 3",
    pages: 74,
    downloads: 198,
    views: 1340,
  },
  {
    id: 208,
    title: "Télé-réalité et construction de la célébrité en Côte d'Ivoire : le cas Coupé-Décalé Star",
    author: "Gueu Axelle",
    date: "Décembre 2023",
    excerpt: "Étude de la mécanique narrative et de la logique spectaculaire des émissions de télé-réalité musicale ivoiriennes, et de leur rôle dans la fabrication de la notoriété artistique locale.",
    category: "Journalisme Télé",
    categoryColor: "bg-orange-500",
    university: "Institut des sciences et techniques de la communication — Licence 3",
    pages: 82,
    downloads: 274,
    views: 1890,
  },
  {
    id: 209,
    title: "Le journalisme d'investigation télévisé en Côte d'Ivoire : limites et potentiels",
    author: "Diabaté Moussa",
    date: "Novembre 2023",
    excerpt: "Enquête sur les conditions de production du journalisme d'investigation à la télévision ivoirienne, identifiant les obstacles institutionnels, financiers et sécuritaires qui freinent son développement.",
    category: "Journalisme Télé",
    categoryColor: "bg-orange-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 128,
    downloads: 389,
    views: 2150,
  },
  {
    id: 210,
    title: "Audiences télévisuelles et consommation des plateformes VOD chez les 18–35 ans ivoiriens",
    author: "Kouassi Evelyne",
    date: "Octobre 2023",
    excerpt: "Comparaison des comportements de consommation audiovisuelle entre la télévision linéaire et les plateformes VOD (Netflix, Canal+, YouTube) chez les jeunes adultes ivoiriens en milieu urbain.",
    category: "Journalisme Télé",
    categoryColor: "bg-orange-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 111,
    downloads: 507,
    views: 2980,
  },
  {
    id: 211,
    title: "Traitement de la santé publique à la télévision ivoirienne pendant la pandémie COVID-19",
    author: "Zéhi Pernelle",
    date: "Septembre 2023",
    excerpt: "Analyse de la couverture télévisée de la crise sanitaire du COVID-19 par la RTI et les chaînes privées ivoiriennes, évaluant la qualité scientifique de l'information et la gestion des rumeurs.",
    category: "Journalisme Télé",
    categoryColor: "bg-orange-500",
    university: "Institut des sciences et techniques de la communication — Licence 3",
    pages: 96,
    downloads: 321,
    views: 1870,
  },
  {
    id: 212,
    title: "Émissions culturelles et valorisation du patrimoine ivoirien à la télévision",
    author: "Bah Mamadou",
    date: "Août 2023",
    excerpt: "Étude des programmes culturels diffusés sur les chaînes ivoiriennes dédiés à la promotion des traditions, de l'artisanat et des langues nationales, et de leur audience auprès des populations rurales.",
    category: "Journalisme Télé",
    categoryColor: "bg-orange-500",
    university: "Institut des sciences et techniques de la communication — Licence 3",
    pages: 78,
    downloads: 187,
    views: 1230,
  },
  {
    id: 213,
    title: "Économie des chaînes de télévision ivoiriennes : modèles publicitaires et viabilité financière",
    author: "Coulibaly Dramane",
    date: "Juillet 2023",
    excerpt: "Analyse comparative des modèles économiques des chaînes ivoiriennes (abonnement Canal+, publicité, financement public), interrogeant leur capacité à assurer une production éditoriale de qualité dans un marché publicitaire limité.",
    category: "Journalisme Télé",
    categoryColor: "bg-orange-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 119,
    downloads: 276,
    views: 1650,
  },
  {
    id: 214,
    title: "Journalisme de paix et réconciliation nationale dans les programmes télévisés ivoiriens",
    author: "Silué Nahoua",
    date: "Juin 2023",
    excerpt: "Évaluation des dispositifs éditoriaux de promotion de la paix dans les programmes de RTI 2 et Life TV, et de leur contribution effective à la réconciliation intercommunautaire post-crise électorale de 2010–2011.",
    category: "Journalisme Télé",
    categoryColor: "bg-orange-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 134,
    downloads: 413,
    views: 2340,
  },
  {
    id: 215,
    title: "Formation des journalistes télévisuels en Côte d'Ivoire : état des lieux et perspectives",
    author: "Kambou Roselyne",
    date: "Mai 2023",
    excerpt: "Enquête sur les cursus de formation initiale et continue des journalistes de télévision en Côte d'Ivoire, évaluant l'adéquation entre les compétences enseignées et les exigences professionnelles du marché audiovisuel ivoirien.",
    category: "Journalisme Télé",
    categoryColor: "bg-orange-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 107,
    downloads: 352,
    views: 1980,
  },
];

export default function JournalismetelePage() {
  return (
    <div className="px-6 lg:px-8 pt-6 lg:pt-8">
      <div className="mb-8 bg-white border border-gray-200 p-8">
        <div className="flex items-center gap-2 mb-2">
          <Tv className="w-4 h-4 text-orange-500" />
          <p className="text-orange-500 text-xs font-bold uppercase tracking-widest">
            Journalisme · Télévision
          </p>
        </div>
        <h2 className="text-2xl font-bold mb-3 leading-tight max-w-xl text-gray-900">
          Mémoires — Journalisme Télé
        </h2>
        <p className="text-gray-500 max-w-2xl text-sm leading-relaxed">
          Travaux académiques portant sur la télévision, les chaînes audiovisuelles et le journalisme télévisé en Côte d&apos;Ivoire.
        </p>
      </div>

      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-[#0f1b2d]">Mémoires récents</h2>
          <p className="text-gray-500 text-sm mt-0.5">Licence 3 · Master 2 — Institut des sciences et techniques de la communication</p>
        </div>
        <span className="text-sm text-gray-400">{memories.length} mémoires</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mb-8">
        {memories.map((memory) => (
          <MemoryCard key={memory.id} memory={memory} />
        ))}
      </div>
    </div>
  );
}
