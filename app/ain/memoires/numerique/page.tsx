import MemoryCard, { Memory } from "@/components/MemoryCard";
import { Globe } from "lucide-react";

const memories: Memory[] = [
  {
    id: 4301,
    title: "Transformation numérique de l'administration publique en Côte d'Ivoire : e-gouvernement et services citoyens",
    author: "Koné Gaoussou",
    date: "Octobre 2024",
    excerpt: "Analyse de l'avancement de la transformation numérique de l'administration ivoirienne (carte d'identité biométrique, e-Taxe, télédéclarations), évaluant l'accessibilité des services en ligne, les obstacles à leur adoption et l'impact sur les délais de traitement pour les citoyens.",
    category: "Numérique",
    categoryColor: "bg-indigo-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 142,
    downloads: 456,
    views: 2380,
    featured: true,
  },
  {
    id: 4302,
    title: "Intelligence artificielle et secteur financier ivoirien : adoption, risques et régulation",
    author: "Bamba Mariam",
    date: "Août 2024",
    excerpt: "Étude de l'adoption de l'intelligence artificielle par les institutions financières ivoiriennes (banques, assurances, fintech), analysant les cas d'usage déployés (scoring crédit, détection de fraude, chatbots), les risques associés et le cadre réglementaire en construction.",
    category: "Numérique",
    categoryColor: "bg-indigo-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 137,
    downloads: 389,
    views: 2040,
    featured: true,
  },
  {
    id: 4303,
    title: "Agriculture numérique en Côte d'Ivoire : applications mobiles, données et transformation des filières",
    author: "Traoré Seydou",
    date: "Juillet 2024",
    excerpt: "Analyse des solutions numériques déployées dans le secteur agricole ivoirien (applications de conseil aux agriculteurs, plateformes de mise en relation avec les acheteurs, systèmes de traçabilité du cacao), évaluant leur adoption par les petits producteurs et leur impact sur les revenus.",
    category: "Numérique",
    categoryColor: "bg-indigo-500",
    university: "Institut des sciences et techniques de la communication — Licence 3",
    pages: 95,
    downloads: 312,
    views: 1740,
  },
  {
    id: 4304,
    title: "Protection des données personnelles en Côte d'Ivoire : la ARTCI et les défis de la vie privée numérique",
    author: "Coulibaly Aïcha",
    date: "Juin 2024",
    excerpt: "Étude du cadre juridique ivoirien de protection des données personnelles, analysant les textes adoptés, le rôle de l'Autorité de Régulation des Télécommunications (ARTCI) et les pratiques des entreprises locales en matière de collecte et de traitement des données utilisateurs.",
    category: "Numérique",
    categoryColor: "bg-indigo-500",
    university: "Institut des sciences et techniques de la communication — Licence 3",
    pages: 88,
    downloads: 267,
    views: 1530,
  },
  {
    id: 4305,
    title: "Développement web en Côte d'Ivoire : compétences, marchés et perspectives pour les développeurs locaux",
    author: "Diallo Souleymane",
    date: "Mars 2024",
    excerpt: "Enquête sur le marché du développement web en Côte d'Ivoire, analysant les compétences demandées, les niveaux de rémunération, les opportunités de travail à distance (freelance, travail pour des clients internationaux) et les formations disponibles pour les développeurs locaux.",
    category: "Numérique",
    categoryColor: "bg-indigo-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 116,
    downloads: 423,
    views: 2260,
  },
  {
    id: 4306,
    title: "Blockchain et économie décentralisée en Côte d'Ivoire : entre innovation et méfiance",
    author: "Assoumou Jean-Baptiste",
    date: "Janvier 2024",
    excerpt: "Analyse de la pénétration de la blockchain et des cryptomonnaies en Côte d'Ivoire, étudiant les usages adoptés par les particuliers et entreprises (investissement, remises de fonds, NFT), les risques de fraude et la position ambiguë des autorités régulatrices ivoiriennes.",
    category: "Numérique",
    categoryColor: "bg-indigo-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 128,
    downloads: 356,
    views: 1920,
  },
];

export default function AinNumeriquePage() {
  return (
    <div className="px-6 lg:px-8 pt-6 lg:pt-8">
      <div className="mb-8 bg-white border border-gray-200 p-8">
        <div className="flex items-center gap-2 mb-2">
          <Globe className="w-4 h-4 text-indigo-500" />
          <p className="text-indigo-500 text-xs font-bold uppercase tracking-widest">
            AIN · Numérique
          </p>
        </div>
        <h2 className="text-2xl font-bold mb-3 leading-tight max-w-xl text-gray-900">
          Mémoires — Numérique &amp; Innovation
        </h2>
        <p className="text-gray-500 max-w-2xl text-sm leading-relaxed">
          Travaux académiques portant sur la transformation numérique, l&apos;intelligence artificielle et l&apos;innovation technologique en Côte d&apos;Ivoire.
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
