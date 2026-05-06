import MemoryCard, { Memory } from "@/components/MemoryCard";
import { Network } from "lucide-react";

const memories: Memory[] = [
  {
    id: 3001,
    title: "Déploiement de la fibre optique en Côte d'Ivoire : état des lieux et enjeux pour la connectivité nationale",
    author: "Koné Moussa",
    date: "Octobre 2024",
    excerpt: "Analyse de l'avancement du déploiement de l'infrastructure fibre optique en Côte d'Ivoire, évaluant la couverture territoriale, les investissements publics et privés engagés, et les obstacles techniques et réglementaires qui freinent son extension dans les zones rurales.",
    category: "Réseaux",
    categoryColor: "bg-cyan-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 139,
    downloads: 412,
    views: 2140,
    featured: true,
  },
  {
    id: 3002,
    title: "Qualité de service des réseaux télécoms ivoiriens : analyse comparative des opérateurs",
    author: "Bamba Issouf",
    date: "Août 2024",
    excerpt: "Étude comparative des indicateurs de qualité de service (QoS) des trois principaux opérateurs télécoms ivoiriens (Orange, MTN, Moov), analysant les performances réseau, les taux de disponibilité et les réclamations clients enregistrées auprès de l'ARTCI.",
    category: "Réseaux",
    categoryColor: "bg-cyan-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 127,
    downloads: 356,
    views: 1890,
    featured: true,
  },
  {
    id: 3003,
    title: "Interconnexion des réseaux en Afrique de l'Ouest : le rôle de la Côte d'Ivoire comme hub régional",
    author: "Coulibaly Djeneba",
    date: "Juillet 2024",
    excerpt: "Analyse du positionnement de la Côte d'Ivoire comme plaque tournante des télécommunications en Afrique de l'Ouest, étudiant les câbles sous-marins atterrissant à Abidjan, les accords d'interconnexion régionaux et les opportunités économiques liées à ce rôle.",
    category: "Réseaux",
    categoryColor: "bg-cyan-500",
    university: "Institut des sciences et techniques de la communication — Licence 3",
    pages: 93,
    downloads: 287,
    views: 1640,
  },
  {
    id: 3004,
    title: "Sécurité des réseaux télécoms en Côte d'Ivoire : vulnérabilités et stratégies de protection",
    author: "Traoré Mamadou",
    date: "Juin 2024",
    excerpt: "Étude des principales menaces pesant sur les réseaux télécoms ivoiriens (fraude, intrusion, attaques DDoS), analysant les dispositifs de protection déployés par les opérateurs et le cadre réglementaire mis en place par l'ARTCI pour la cybersécurité.",
    category: "Réseaux",
    categoryColor: "bg-cyan-500",
    university: "Institut des sciences et techniques de la communication — Licence 3",
    pages: 87,
    downloads: 312,
    views: 1780,
  },
  {
    id: 3005,
    title: "Migration vers la 5G en Côte d'Ivoire : défis technologiques, réglementaires et économiques",
    author: "Diallo Sékou",
    date: "Avril 2024",
    excerpt: "Analyse des conditions de déploiement de la 5G en Côte d'Ivoire, évaluant l'état des infrastructures existantes, les fréquences disponibles, les modèles économiques envisagés et les usages potentiels dans les secteurs de la santé, de l'agriculture et des transports.",
    category: "Réseaux",
    categoryColor: "bg-cyan-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 134,
    downloads: 489,
    views: 2670,
  },
  {
    id: 3006,
    title: "Réseaux communautaires et accès à Internet dans les zones rurales ivoiriennes",
    author: "Zoro Abla",
    date: "Février 2024",
    excerpt: "Étude des initiatives de déploiement de réseaux communautaires low-cost dans les zones rurales ivoiriennes non couvertes par les opérateurs commerciaux, analysant leurs modèles techniques, leurs modes de gouvernance et leur impact sur l'inclusion numérique.",
    category: "Réseaux",
    categoryColor: "bg-cyan-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 111,
    downloads: 267,
    views: 1490,
  },
];

export default function TelecomReseauxPage() {
  return (
    <div className="px-6 lg:px-8 pt-6 lg:pt-8">
      <div className="mb-8 bg-white border border-gray-200 p-8">
        <div className="flex items-center gap-2 mb-2">
          <Network className="w-4 h-4 text-cyan-600" />
          <p className="text-cyan-600 text-xs font-bold uppercase tracking-widest">
            Télécom · Réseaux
          </p>
        </div>
        <h2 className="text-2xl font-bold mb-3 leading-tight max-w-xl text-gray-900">
          Mémoires — Réseaux &amp; Infrastructures
        </h2>
        <p className="text-gray-500 max-w-2xl text-sm leading-relaxed">
          Travaux académiques portant sur les réseaux de télécommunications, la connectivité et les infrastructures numériques en Côte d&apos;Ivoire.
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
