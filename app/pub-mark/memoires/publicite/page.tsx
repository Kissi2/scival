import MemoryCard, { Memory } from "@/components/MemoryCard";
import { Megaphone } from "lucide-react";

const memories: Memory[] = [
  {
    id: 2001,
    title: "Publicité et représentation de la femme dans les médias ivoiriens (2018–2024)",
    author: "Assoumou Fatoumata",
    date: "Octobre 2024",
    excerpt: "Analyse sémiotique des représentations féminines dans les campagnes publicitaires diffusées dans les médias ivoiriens, interrogeant la persistance des stéréotypes de genre et l'émergence de nouvelles figures de la femme ivoirienne dans la publicité contemporaine.",
    category: "Publicité",
    categoryColor: "bg-green-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 118,
    downloads: 489,
    views: 2560,
    featured: true,
  },
  {
    id: 2002,
    title: "Publicité en langues locales en Côte d'Ivoire : efficacité et enjeux identitaires",
    author: "Koné Ibrahim",
    date: "Août 2024",
    excerpt: "Étude de l'utilisation des langues nationales ivoiriennes (dioula, baoulé, nouchi) dans les campagnes publicitaires, évaluant leur impact sur la mémorisation des messages et la proximité avec les consommateurs non francophones.",
    category: "Publicité",
    categoryColor: "bg-green-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 107,
    downloads: 354,
    views: 1890,
    featured: true,
  },
  {
    id: 2003,
    title: "Publicité télévisée et comportements d'achat des ménages ivoiriens à faibles revenus",
    author: "Diallo Kadiatou",
    date: "Juillet 2024",
    excerpt: "Enquête sur l'influence de la publicité télévisée sur les décisions d'achat des ménages ivoiriens à revenus modestes, analysant les produits les plus publicisés (lessive, huile de cuisine, téléphonie) et l'efficacité perçue de ces campagnes.",
    category: "Publicité",
    categoryColor: "bg-green-500",
    university: "Institut des sciences et techniques de la communication — Licence 3",
    pages: 84,
    downloads: 287,
    views: 1620,
  },
  {
    id: 2004,
    title: "L'affichage publicitaire à Abidjan : entre saturation urbaine et créativité visuelle",
    author: "Coulibaly Drissa",
    date: "Juin 2024",
    excerpt: "Analyse du paysage de l'affichage publicitaire à Abidjan (panneaux 4×3, bâches, publipostage mobile), interrogeant la réglementation en vigueur, les défis environnementaux et les tendances créatives des agences opérant dans l'espace public.",
    category: "Publicité",
    categoryColor: "bg-green-500",
    university: "Institut des sciences et techniques de la communication — Licence 3",
    pages: 76,
    downloads: 231,
    views: 1430,
  },
  {
    id: 2005,
    title: "Publicité programmatique et médias ivoiriens : adoption, freins et perspectives",
    author: "Gbagbo Martial",
    date: "Avril 2024",
    excerpt: "Étude de l'adoption de la publicité programmatique par les régies et annonceurs ivoiriens, analysant les obstacles techniques et culturels à sa diffusion, et les perspectives offertes par la croissance de l'audience numérique locale.",
    category: "Publicité",
    categoryColor: "bg-green-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 122,
    downloads: 312,
    views: 1780,
  },
  {
    id: 2006,
    title: "Agences de publicité ivoiriennes face à la concurrence internationale : stratégies de résistance",
    author: "Aké Sandrine",
    date: "Février 2024",
    excerpt: "Analyse des stratégies déployées par les agences publicitaires locales ivoiriennes pour résister à la concurrence des réseaux internationaux (Publicis, WPP, Ogilvy), interrogeant leur ancrage culturel, leurs atouts créatifs et leurs modèles économiques.",
    category: "Publicité",
    categoryColor: "bg-green-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 114,
    downloads: 276,
    views: 1540,
  },
];

export default function PubMarkPublicitePage() {
  return (
    <div className="px-6 lg:px-8 pt-6 lg:pt-8">
      <div className="mb-8 bg-white border border-gray-200 p-8">
        <div className="flex items-center gap-2 mb-2">
          <Megaphone className="w-4 h-4 text-green-600" />
          <p className="text-green-600 text-xs font-bold uppercase tracking-widest">
            Pub &amp; Mark · Publicité
          </p>
        </div>
        <h2 className="text-2xl font-bold mb-3 leading-tight max-w-xl text-gray-900">
          Mémoires — Publicité
        </h2>
        <p className="text-gray-500 max-w-2xl text-sm leading-relaxed">
          Travaux académiques portant sur la création publicitaire, les stratégies de campagne et la communication commerciale en Côte d&apos;Ivoire.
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
