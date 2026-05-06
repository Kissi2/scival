import MemoryCard, { Memory } from "@/components/MemoryCard";
import { Monitor } from "lucide-react";

const memories: Memory[] = [
  {
    id: 3301,
    title: "Streaming vidéo et nouveaux usages médiatiques des jeunes Ivoiriens",
    author: "Bamba Lacina",
    date: "Octobre 2024",
    excerpt: "Analyse des pratiques de consommation de contenus vidéo en streaming (YouTube, Netflix, Canal+ Afrique) chez les 18–35 ans ivoiriens, interrogeant l'impact sur les habitudes télévisuelles traditionnelles et les nouvelles formes de sociabilité numérique autour des séries.",
    category: "Multimédia",
    categoryColor: "bg-cyan-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 119,
    downloads: 487,
    views: 2640,
    featured: true,
  },
  {
    id: 3302,
    title: "Convergence numérique et nouveaux modèles des opérateurs télécoms ivoiriens",
    author: "Ouattara Salif",
    date: "Août 2024",
    excerpt: "Étude de la convergence entre télécommunications, médias et services numériques dans les offres des opérateurs ivoiriens (Orange, MTN), analysant leurs stratégies de contenus (musique, sport, TV) et l'évolution vers des modèles de plateformes multimédias.",
    category: "Multimédia",
    categoryColor: "bg-cyan-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 132,
    downloads: 356,
    views: 1920,
    featured: true,
  },
  {
    id: 3303,
    title: "Jeu vidéo et gaming en Côte d'Ivoire : une industrie émergente à accompagner",
    author: "Traoré Abdoulaye",
    date: "Juillet 2024",
    excerpt: "Exploration de l'émergence de la scène gaming ivoirienne, analysant les pratiques des joueurs, les tournois e-sport organisés à Abidjan, les besoins en infrastructure réseau et les opportunités de développement d'une industrie locale du jeu vidéo.",
    category: "Multimédia",
    categoryColor: "bg-cyan-500",
    university: "Institut des sciences et techniques de la communication — Licence 3",
    pages: 84,
    downloads: 398,
    views: 2290,
  },
  {
    id: 3304,
    title: "Applications éducatives multimédias en Côte d'Ivoire : développement et usages scolaires",
    author: "Konan Estelle",
    date: "Juin 2024",
    excerpt: "Analyse des applications éducatives multimédias développées ou adaptées pour le système scolaire ivoirien, évaluant leur qualité pédagogique, leur adéquation au programme national et les conditions de leur déploiement dans les établissements équipés.",
    category: "Multimédia",
    categoryColor: "bg-cyan-500",
    university: "Institut des sciences et techniques de la communication — Licence 3",
    pages: 78,
    downloads: 267,
    views: 1540,
  },
  {
    id: 3305,
    title: "Musique en streaming en Côte d'Ivoire : Boomplay, Spotify et la nouvelle économie musicale locale",
    author: "Dago Princia",
    date: "Mars 2024",
    excerpt: "Étude de la pénétration des plateformes de streaming musical en Côte d'Ivoire, analysant les habitudes d'écoute des utilisateurs, les revenus générés pour les artistes ivoiriens et les tensions entre modèles freemium et accès payant dans un contexte de revenus limités.",
    category: "Multimédia",
    categoryColor: "bg-cyan-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 107,
    downloads: 412,
    views: 2180,
  },
  {
    id: 3306,
    title: "Réalité virtuelle et augmentée : perspectives et freins à l'adoption en Côte d'Ivoire",
    author: "Soro Nohoua",
    date: "Janvier 2024",
    excerpt: "Analyse du potentiel de la réalité virtuelle (VR) et augmentée (AR) dans les secteurs ivoiriens du tourisme, de la formation professionnelle et de l'immobilier, interrogeant les freins liés au coût des équipements, à la connectivité et aux compétences disponibles.",
    category: "Multimédia",
    categoryColor: "bg-cyan-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 123,
    downloads: 287,
    views: 1610,
  },
];

export default function TelecomMultimediaPage() {
  return (
    <div className="px-6 lg:px-8 pt-6 lg:pt-8">
      <div className="mb-8 bg-white border border-gray-200 p-8">
        <div className="flex items-center gap-2 mb-2">
          <Monitor className="w-4 h-4 text-cyan-600" />
          <p className="text-cyan-600 text-xs font-bold uppercase tracking-widest">
            Télécom · Multimédia
          </p>
        </div>
        <h2 className="text-2xl font-bold mb-3 leading-tight max-w-xl text-gray-900">
          Mémoires — Multimédia &amp; Convergence
        </h2>
        <p className="text-gray-500 max-w-2xl text-sm leading-relaxed">
          Travaux académiques portant sur les usages multimédias, le streaming et la convergence numérique en Côte d&apos;Ivoire.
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
