import MemoryCard, { Memory } from "@/components/MemoryCard";
import { Camera } from "lucide-react";

const memories: Memory[] = [
  {
    id: 1101,
    title: "Le documentaire comme outil de mémoire collective en Côte d'Ivoire post-crise",
    author: "Coulibaly Adja",
    date: "Octobre 2024",
    excerpt: "Analyse du rôle du genre documentaire dans la reconstruction mémorielle ivoirienne après les crises de 2002 et 2010, à travers l'étude de productions nationales et internationales sur les conflits et la réconciliation.",
    category: "Documentaire",
    categoryColor: "bg-purple-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 117,
    downloads: 398,
    views: 2040,
    featured: true,
  },
  {
    id: 1102,
    title: "Documentaire et environnement en Côte d'Ivoire : filmer la déforestation et le changement climatique",
    author: "Yao Prisca",
    date: "Septembre 2024",
    excerpt: "Étude des documentaires produits en Côte d'Ivoire sur les questions environnementales (déforestation, pollution lagunaire, orpaillage illégal), analysant leur capacité à mobiliser l'opinion publique et les décideurs politiques.",
    category: "Documentaire",
    categoryColor: "bg-purple-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 129,
    downloads: 421,
    views: 2310,
    featured: true,
  },
  {
    id: 1103,
    title: "Pratiques de tournage documentaire en milieu rural ivoirien : contraintes et solutions créatives",
    author: "Gbagbo Franck",
    date: "Juillet 2024",
    excerpt: "Enquête ethnographique sur les conditions de production documentaire dans les zones rurales de Côte d'Ivoire, documentant les défis logistiques, linguistiques et éthiques rencontrés par les réalisateurs en dehors d'Abidjan.",
    category: "Documentaire",
    categoryColor: "bg-purple-500",
    university: "Institut des sciences et techniques de la communication — Licence 3",
    pages: 82,
    downloads: 267,
    views: 1580,
  },
  {
    id: 1104,
    title: "Le webdocumentaire en Côte d'Ivoire : un format émergent pour un journalisme immersif",
    author: "Soro Mariétou",
    date: "Juin 2024",
    excerpt: "Analyse des premières expériences de webdocumentaire produites par des médias ivoiriens en ligne, étudiant leur démarche éditoriale, leurs formats interactifs et leur réception auprès des audiences numériques locales.",
    category: "Documentaire",
    categoryColor: "bg-purple-500",
    university: "Institut des sciences et techniques de la communication — Licence 3",
    pages: 75,
    downloads: 213,
    views: 1340,
  },
  {
    id: 1105,
    title: "Documentaire sportif et construction identitaire : le cas des Éléphants de Côte d'Ivoire",
    author: "Ouattara Sekou",
    date: "Avril 2024",
    excerpt: "Étude des documentaires consacrés à l'équipe nationale de football ivoirienne et aux générations Drogba, Touré et Zokora, analysant leur contribution à la construction d'un récit identitaire national autour du football.",
    category: "Documentaire",
    categoryColor: "bg-purple-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 94,
    downloads: 476,
    views: 2890,
  },
  {
    id: 1106,
    title: "Financement et diffusion du documentaire ivoirien indépendant (2018–2024)",
    author: "Diabaté Harouna",
    date: "Février 2024",
    excerpt: "Analyse des circuits de financement (fonds européens, télévisions publiques, ONG) et de diffusion (festivals, chaînes thématiques, VOD) du documentaire indépendant ivoirien, interrogeant la viabilité économique de ce genre en Afrique de l'Ouest.",
    category: "Documentaire",
    categoryColor: "bg-purple-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 108,
    downloads: 302,
    views: 1710,
  },
];

export default function ProductionDocumentairePage() {
  return (
    <div className="px-6 lg:px-8 pt-6 lg:pt-8">
      <div className="mb-8 bg-white border border-gray-200 p-8">
        <div className="flex items-center gap-2 mb-2">
          <Camera className="w-4 h-4 text-purple-500" />
          <p className="text-purple-500 text-xs font-bold uppercase tracking-widest">
            Production · Documentaire
          </p>
        </div>
        <h2 className="text-2xl font-bold mb-3 leading-tight max-w-xl text-gray-900">
          Mémoires — Documentaire
        </h2>
        <p className="text-gray-500 max-w-2xl text-sm leading-relaxed">
          Travaux académiques portant sur la production documentaire, ses enjeux narratifs et sa diffusion en Côte d&apos;Ivoire.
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
