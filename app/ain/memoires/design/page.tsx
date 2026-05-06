import MemoryCard, { Memory } from "@/components/MemoryCard";
import { PenTool } from "lucide-react";

const memories: Memory[] = [
  {
    id: 4001,
    title: "Design graphique ivoirien et valorisation des patrimoines culturels traditionnels",
    author: "Konan Ange-Marie",
    date: "Octobre 2024",
    excerpt: "Analyse des démarches de designers graphiques ivoiriens qui intègrent les motifs, symboles et codes visuels des cultures traditionnelles (Baoulé, Sénoufo, Dan) dans des créations contemporaines, interrogeant la tension entre authenticité culturelle et lisibilité internationale.",
    category: "Design",
    categoryColor: "bg-indigo-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 126,
    downloads: 412,
    views: 2180,
    featured: true,
  },
  {
    id: 4002,
    title: "Identité visuelle des marques ivoiriennes : entre mimétisme occidental et ancrage local",
    author: "Gbagbo Cécile",
    date: "Août 2024",
    excerpt: "Étude comparative de l'identité visuelle de marques ivoiriennes dans les secteurs de l'alimentation, des boissons et des services, interrogeant les choix typographiques, chromatiques et iconographiques opérés et leur cohérence avec les valeurs culturelles locales.",
    category: "Design",
    categoryColor: "bg-indigo-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 118,
    downloads: 356,
    views: 1870,
    featured: true,
  },
  {
    id: 4003,
    title: "UX/UI design pour les applications mobiles africaines : adapter les interfaces aux contextes locaux",
    author: "Coulibaly Wassa",
    date: "Juillet 2024",
    excerpt: "Analyse des enjeux de design d'interface (UX/UI) pour les applications mobiles destinées aux utilisateurs ivoiriens, étudiant l'adaptation aux contraintes de connectivité, aux niveaux d'alphabétisation variés et aux préférences culturelles locales dans la conception des parcours utilisateurs.",
    category: "Design",
    categoryColor: "bg-indigo-500",
    university: "Institut des sciences et techniques de la communication — Licence 3",
    pages: 91,
    downloads: 389,
    views: 2090,
  },
  {
    id: 4004,
    title: "Design de packaging et consommation responsable en Côte d'Ivoire",
    author: "Doumbia Djénéba",
    date: "Juin 2024",
    excerpt: "Étude du rôle du design de packaging dans la promotion de pratiques de consommation responsable en Côte d'Ivoire, analysant comment les entreprises locales intègrent des matériaux durables et des codes visuels écologiques dans leurs emballages.",
    category: "Design",
    categoryColor: "bg-indigo-500",
    university: "Institut des sciences et techniques de la communication — Licence 3",
    pages: 77,
    downloads: 231,
    views: 1380,
  },
  {
    id: 4005,
    title: "Écoles de design en Côte d'Ivoire : formation, pratiques pédagogiques et insertion professionnelle",
    author: "Assoumou Rachelle",
    date: "Avril 2024",
    excerpt: "Analyse de l'offre de formation en design graphique et numérique en Côte d'Ivoire (ISTC, écoles privées, formations en ligne), évaluant la qualité des cursus, les outils enseignés et l'adéquation avec les besoins du marché de la communication visuelle.",
    category: "Design",
    categoryColor: "bg-indigo-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 113,
    downloads: 289,
    views: 1590,
  },
  {
    id: 4006,
    title: "Illustration et bande dessinée ivoiriennes : entre création locale et marchés internationaux",
    author: "Silué Marius",
    date: "Février 2024",
    excerpt: "Étude du milieu de l'illustration et de la bande dessinée en Côte d'Ivoire, analysant les profils et parcours des auteurs locaux, les circuits de publication (édition locale, auto-édition, numériques), et les stratégies déployées pour accéder aux marchés européens et nord-américains.",
    category: "Design",
    categoryColor: "bg-indigo-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 109,
    downloads: 312,
    views: 1720,
  },
];

export default function AinDesignPage() {
  return (
    <div className="px-6 lg:px-8 pt-6 lg:pt-8">
      <div className="mb-8 bg-white border border-gray-200 p-8">
        <div className="flex items-center gap-2 mb-2">
          <PenTool className="w-4 h-4 text-indigo-500" />
          <p className="text-indigo-500 text-xs font-bold uppercase tracking-widest">
            AIN · Design
          </p>
        </div>
        <h2 className="text-2xl font-bold mb-3 leading-tight max-w-xl text-gray-900">
          Mémoires — Design
        </h2>
        <p className="text-gray-500 max-w-2xl text-sm leading-relaxed">
          Travaux académiques portant sur le design graphique, l&apos;identité visuelle et l&apos;expérience utilisateur en Côte d&apos;Ivoire.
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
