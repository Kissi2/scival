import MemoryCard, { Memory } from "@/components/MemoryCard";
import { Calendar } from "lucide-react";

const memories: Memory[] = [
  {
    id: 2301,
    title: "Organisation d'événements culturels en Côte d'Ivoire : MASA, FEMUA et les défis de la production événementielle",
    author: "Coulibaly Fatoumata",
    date: "Octobre 2024",
    excerpt: "Analyse des processus d'organisation des grands festivals culturels ivoiriens (MASA, FEMUA, CLAP Ivoire), étudiant leur gestion logistique, leur modèle de financement et leur impact économique sur les industries créatives locales.",
    category: "Événementiel",
    categoryColor: "bg-green-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 137,
    downloads: 467,
    views: 2470,
    featured: true,
  },
  {
    id: 2302,
    title: "Événementiel sportif et communication en Côte d'Ivoire : leçons de la CAN 2023",
    author: "Dago Sylvain",
    date: "Septembre 2024",
    excerpt: "Étude de la stratégie événementielle et communicationnelle déployée par la Côte d'Ivoire lors de l'organisation de la Coupe d'Afrique des Nations 2023, analysant la gestion des accréditations médias, la communication officielle et l'expérience spectateur.",
    category: "Événementiel",
    categoryColor: "bg-green-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 148,
    downloads: 612,
    views: 3240,
    featured: true,
  },
  {
    id: 2303,
    title: "Salons professionnels en Côte d'Ivoire : la SIAM, le SARA et leur rôle dans la communication B2B",
    author: "Konan Yves",
    date: "Juillet 2024",
    excerpt: "Analyse de la fonction communicationnelle des salons professionnels ivoiriens (SIAM, SARA, FIABI), étudiant les stratégies d'exposition des entreprises participantes, leur retour sur investissement et l'évolution vers des formats hybrides post-COVID.",
    category: "Événementiel",
    categoryColor: "bg-green-500",
    university: "Institut des sciences et techniques de la communication — Licence 3",
    pages: 91,
    downloads: 289,
    views: 1680,
  },
  {
    id: 2304,
    title: "Communication événementielle des marques ivoiriennes : sponsoring et activation",
    author: "Soro Karidja",
    date: "Juin 2024",
    excerpt: "Étude des stratégies de sponsoring et d'activation événementielle des grandes marques présentes en Côte d'Ivoire (MTN, Orange, Brassivoire), analysant leur retour sur image et leur cohérence avec les stratégies de communication globale.",
    category: "Événementiel",
    categoryColor: "bg-green-500",
    university: "Institut des sciences et techniques de la communication — Licence 3",
    pages: 83,
    downloads: 241,
    views: 1520,
  },
  {
    id: 2305,
    title: "Événementiel hybride en Côte d'Ivoire : entre présentiel et numérique après la pandémie",
    author: "Traoré Kadidiatou",
    date: "Avril 2024",
    excerpt: "Analyse de l'adoption des formats événementiels hybrides (en présentiel + streaming) par les organisateurs ivoiriens après la pandémie de COVID-19, étudiant les outils utilisés, les modèles tarifaires et la satisfaction des participants.",
    category: "Événementiel",
    categoryColor: "bg-green-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 112,
    downloads: 301,
    views: 1740,
  },
  {
    id: 2306,
    title: "Gestion des crises lors d'événements publics en Côte d'Ivoire : sécurité, communication et résilience",
    author: "Assoumou Patrick",
    date: "Janvier 2024",
    excerpt: "Étude des protocoles de gestion de crise mis en place lors des grands événements publics ivoiriens, analysant la coordination entre organisateurs, forces de sécurité et médias, et les retours d'expérience après des incidents lors de manifestations populaires.",
    category: "Événementiel",
    categoryColor: "bg-green-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 119,
    downloads: 278,
    views: 1590,
  },
];

export default function PubMarkEvenementielPage() {
  return (
    <div className="px-6 lg:px-8 pt-6 lg:pt-8">
      <div className="mb-8 bg-white border border-gray-200 p-8">
        <div className="flex items-center gap-2 mb-2">
          <Calendar className="w-4 h-4 text-green-600" />
          <p className="text-green-600 text-xs font-bold uppercase tracking-widest">
            Pub &amp; Mark · Événementiel
          </p>
        </div>
        <h2 className="text-2xl font-bold mb-3 leading-tight max-w-xl text-gray-900">
          Mémoires — Communication Événementielle
        </h2>
        <p className="text-gray-500 max-w-2xl text-sm leading-relaxed">
          Travaux académiques portant sur l&apos;organisation d&apos;événements, le sponsoring et la communication événementielle en Côte d&apos;Ivoire.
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
