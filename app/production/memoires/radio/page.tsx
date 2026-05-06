import MemoryCard, { Memory } from "@/components/MemoryCard";
import { Radio } from "lucide-react";

const memories: Memory[] = [
  {
    id: 1201,
    title: "Production radiophonique et identité culturelle en Côte d'Ivoire : les émissions en langues locales",
    author: "Koné Bakary",
    date: "Octobre 2024",
    excerpt: "Analyse des pratiques de production des émissions radiophoniques en langues nationales ivoiriennes (dioula, baoulé, bété), interrogeant les choix techniques, éditoriaux et linguistiques des équipes de production en charge de ces formats.",
    category: "Production Radio",
    categoryColor: "bg-purple-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 114,
    downloads: 356,
    views: 1870,
    featured: true,
  },
  {
    id: 1202,
    title: "Le magazine radiophonique en Côte d'Ivoire : techniques de production et narration sonore",
    author: "Touré Aminata",
    date: "Août 2024",
    excerpt: "Étude des processus de production des magazines radio dans les grandes stations ivoiriennes (Fréquence 2, Radio Côte d'Ivoire, NCI Radio), analysant la préparation, le montage sonore et la gestion du temps d'antenne.",
    category: "Production Radio",
    categoryColor: "bg-purple-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 126,
    downloads: 312,
    views: 1690,
    featured: true,
  },
  {
    id: 1203,
    title: "Podcast de fiction sonore en Côte d'Ivoire : une industrie créative en construction",
    author: "Assi Rodrigue",
    date: "Juillet 2024",
    excerpt: "Exploration du développement de la fiction audio et du podcast narratif en Côte d'Ivoire, étudiant les techniques de production, les pratiques de bruitage et les modèles de diffusion des créateurs ivoiriens indépendants.",
    category: "Production Radio",
    categoryColor: "bg-purple-500",
    university: "Institut des sciences et techniques de la communication — Licence 3",
    pages: 83,
    downloads: 278,
    views: 1540,
  },
  {
    id: 1204,
    title: "La production en direct à la radio ivoirienne : gestion des imprévus et qualité sonore",
    author: "Gbagbo Mireille",
    date: "Mai 2024",
    excerpt: "Enquête sur les conditions de production des émissions en direct dans les studios des radios ivoiriennes, analysant la gestion des contraintes techniques, des intervenants extérieurs et des aléas en temps réel.",
    category: "Production Radio",
    categoryColor: "bg-purple-500",
    university: "Institut des sciences et techniques de la communication — Licence 3",
    pages: 71,
    downloads: 198,
    views: 1280,
  },
  {
    id: 1205,
    title: "Évolution des techniques de production radiophonique en Côte d'Ivoire (2000–2024)",
    author: "Coulibaly Mahamadou",
    date: "Mars 2024",
    excerpt: "Analyse de la transition des studios de radio ivoiriens des équipements analogiques vers les outils numériques, évaluant l'impact de ces changements technologiques sur les pratiques de production et les compétences des techniciens du son.",
    category: "Production Radio",
    categoryColor: "bg-purple-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 97,
    downloads: 241,
    views: 1420,
  },
  {
    id: 1206,
    title: "Production musicale et promotion des artistes ivoiriens à la radio",
    author: "Doumbia Salimata",
    date: "Janvier 2024",
    excerpt: "Étude de la relation entre les producteurs musicaux ivoiriens et les programmateurs radio, analysant les mécanismes de promotion des artistes locaux (Coupé-Décalé, Afrobeats CI, Zouglou) et les pratiques de payola dans le secteur.",
    category: "Production Radio",
    categoryColor: "bg-purple-500",
    university: "Institut des sciences et techniques de la communication — Licence 3",
    pages: 78,
    downloads: 387,
    views: 2160,
  },
];

export default function ProductionRadioPage() {
  return (
    <div className="px-6 lg:px-8 pt-6 lg:pt-8">
      <div className="mb-8 bg-white border border-gray-200 p-8">
        <div className="flex items-center gap-2 mb-2">
          <Radio className="w-4 h-4 text-purple-500" />
          <p className="text-purple-500 text-xs font-bold uppercase tracking-widest">
            Production · Radio
          </p>
        </div>
        <h2 className="text-2xl font-bold mb-3 leading-tight max-w-xl text-gray-900">
          Mémoires — Production Radio
        </h2>
        <p className="text-gray-500 max-w-2xl text-sm leading-relaxed">
          Travaux académiques portant sur la production radiophonique, les techniques du son et les formats audio en Côte d&apos;Ivoire.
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
