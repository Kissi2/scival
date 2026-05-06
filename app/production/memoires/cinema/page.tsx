import MemoryCard, { Memory } from "@/components/MemoryCard";
import { Film } from "lucide-react";

const memories: Memory[] = [
  {
    id: 1001,
    title: "Le cinéma ivoirien à l'ère du numérique : entre opportunités et défis de production",
    author: "Kouamé Serge",
    date: "Octobre 2024",
    excerpt: "Analyse des transformations induites par la révolution numérique dans la production cinématographique ivoirienne, interrogeant les nouvelles pratiques de tournage, de montage et de diffusion des cinéastes locaux.",
    category: "Cinéma",
    categoryColor: "bg-purple-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 124,
    downloads: 431,
    views: 2180,
    featured: true,
  },
  {
    id: 1002,
    title: "Financement du cinéma ivoirien : état des lieux et nouvelles stratégies (2015–2024)",
    author: "Diallo Mariam",
    date: "Août 2024",
    excerpt: "Étude des mécanismes de financement disponibles pour les cinéastes ivoiriens (FONSIC, coproductions africaines, plateformes de crowdfunding), et des stratégies adoptées pour contourner la rareté des fonds publics dédiés au cinéma.",
    category: "Cinéma",
    categoryColor: "bg-purple-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 138,
    downloads: 387,
    views: 1960,
    featured: true,
  },
  {
    id: 1003,
    title: "Nollywood et le cinéma ivoirien : concurrence, influence et hybridation culturelle",
    author: "Traoré Fanta",
    date: "Juillet 2024",
    excerpt: "Étude comparative de l'influence de l'industrie cinématographique nigériane sur les productions locales ivoiriennes, analysant les emprunts esthétiques, narratifs et économiques dans les films ivoiriens des années 2018–2024.",
    category: "Cinéma",
    categoryColor: "bg-purple-500",
    university: "Institut des sciences et techniques de la communication — Licence 3",
    pages: 87,
    downloads: 312,
    views: 1740,
  },
  {
    id: 1004,
    title: "La représentation de la femme dans le cinéma ivoirien contemporain",
    author: "Gnagne Ahou",
    date: "Juin 2024",
    excerpt: "Analyse sémiotique des personnages féminins dans les longs métrages ivoiriens produits entre 2010 et 2024, questionnant la persistance des stéréotypes de genre et l'émergence de nouvelles figures féminines dans la fiction nationale.",
    category: "Cinéma",
    categoryColor: "bg-purple-500",
    university: "Institut des sciences et techniques de la communication — Licence 3",
    pages: 79,
    downloads: 246,
    views: 1530,
  },
  {
    id: 1005,
    title: "Les festivals de cinéma comme vecteurs de promotion du cinéma ivoirien",
    author: "Bamba Drissa",
    date: "Avril 2024",
    excerpt: "Évaluation du rôle du FESPACO, du CLAP Ivoire et d'autres festivals régionaux dans la visibilité et la distribution des films ivoiriens, analysant leur impact sur la carrière des réalisateurs et la reconnaissance internationale.",
    category: "Cinéma",
    categoryColor: "bg-purple-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 111,
    downloads: 298,
    views: 1620,
  },
  {
    id: 1006,
    title: "Salles de cinéma et accès aux œuvres en Côte d'Ivoire : entre déclin et renaissance",
    author: "Koné Lacina",
    date: "Février 2024",
    excerpt: "Étude de la fermeture progressive des salles de cinéma ivoiriennes depuis les années 1990 et des tentatives de relance portées par des entrepreneurs privés et des initiatives publiques, interrogeant les conditions d'accès à la culture cinématographique.",
    category: "Cinéma",
    categoryColor: "bg-purple-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 103,
    downloads: 271,
    views: 1440,
  },
];

export default function ProductionCinemaPage() {
  return (
    <div className="px-6 lg:px-8 pt-6 lg:pt-8">
      <div className="mb-8 bg-white border border-gray-200 p-8">
        <div className="flex items-center gap-2 mb-2">
          <Film className="w-4 h-4 text-purple-500" />
          <p className="text-purple-500 text-xs font-bold uppercase tracking-widest">
            Production · Cinéma
          </p>
        </div>
        <h2 className="text-2xl font-bold mb-3 leading-tight max-w-xl text-gray-900">
          Mémoires — Cinéma
        </h2>
        <p className="text-gray-500 max-w-2xl text-sm leading-relaxed">
          Travaux académiques portant sur la production cinématographique, le financement et la distribution des films en Côte d&apos;Ivoire.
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
