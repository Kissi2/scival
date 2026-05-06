import MemoryCard, { Memory } from "@/components/MemoryCard";
import { Wifi } from "lucide-react";

const memories: Memory[] = [
  {
    id: 3201,
    title: "Fracture numérique et accès à Internet en Côte d'Ivoire : entre Abidjan et les régions",
    author: "Diallo Kadiatou",
    date: "Octobre 2024",
    excerpt: "Analyse des inégalités d'accès à Internet entre la métropole abidjanaise et les régions ivoiriennes, cartographiant les disparités de connectivité, interrogeant leurs causes structurelles et évaluant les politiques publiques visant à réduire la fracture numérique.",
    category: "Internet",
    categoryColor: "bg-cyan-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 132,
    downloads: 423,
    views: 2230,
    featured: true,
  },
  {
    id: 3202,
    title: "Gouvernance d'Internet en Côte d'Ivoire : souveraineté numérique et régulation du cyberespace",
    author: "Konan Franck",
    date: "Août 2024",
    excerpt: "Étude du cadre institutionnel et réglementaire de la gouvernance d'Internet en Côte d'Ivoire, analysant les lois sur la cybersécurité, les transactions électroniques et la protection des données personnelles adoptées entre 2013 et 2024.",
    category: "Internet",
    categoryColor: "bg-cyan-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 144,
    downloads: 378,
    views: 1980,
    featured: true,
  },
  {
    id: 3203,
    title: "Coût de l'Internet en Côte d'Ivoire : analyse des tarifs et impact sur l'usage",
    author: "Touré Rokia",
    date: "Juillet 2024",
    excerpt: "Comparaison des tarifs de l'Internet fixe et mobile en Côte d'Ivoire avec la moyenne africaine et les recommandations de l'Alliance for Affordable Internet (A4AI), analysant l'impact du coût sur les taux de pénétration et les usages numériques des ménages.",
    category: "Internet",
    categoryColor: "bg-cyan-500",
    university: "Institut des sciences et techniques de la communication — Licence 3",
    pages: 88,
    downloads: 312,
    views: 1720,
  },
  {
    id: 3204,
    title: "Cybercriminalité en Côte d'Ivoire : phénomène du 'broutage' et réponses institutionnelles",
    author: "Assi Koffi",
    date: "Juin 2024",
    excerpt: "Analyse du phénomène de la cybercriminalité ivoirienne (arnaque en ligne, phishing, usurpation d'identité), étudiant les profils des cybercriminels, les mécanismes des escroqueries et les réponses des autorités (PLCC, ARTCI) pour lutter contre ce fléau.",
    category: "Internet",
    categoryColor: "bg-cyan-500",
    university: "Institut des sciences et techniques de la communication — Licence 3",
    pages: 94,
    downloads: 534,
    views: 3180,
  },
  {
    id: 3205,
    title: "Économie numérique et startups tech en Côte d'Ivoire : l'écosystème d'Abidjan",
    author: "Coulibaly Mariétou",
    date: "Mars 2024",
    excerpt: "Étude de l'écosystème des startups technologiques abidjanaises (Orange Digital Center, Côte d'Ivoire Tech, incubateurs privés), analysant leurs modèles économiques, leurs besoins en connectivité et leur contribution à la transformation numérique de l'économie ivoirienne.",
    category: "Internet",
    categoryColor: "bg-cyan-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 121,
    downloads: 398,
    views: 2170,
  },
  {
    id: 3206,
    title: "Éducation en ligne et accès à Internet dans les universités ivoiriennes",
    author: "Doumbia Salif",
    date: "Janvier 2024",
    excerpt: "Analyse de l'infrastructure Internet des universités publiques ivoiriennes (FHB, Péléforo Gon Coulibaly, UFHB), évaluant la qualité de la connexion disponible pour les étudiants et le personnel, et son adéquation avec le développement des cours en ligne et des plateformes d'e-learning.",
    category: "Internet",
    categoryColor: "bg-cyan-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 113,
    downloads: 301,
    views: 1640,
  },
];

export default function TelecomInternetPage() {
  return (
    <div className="px-6 lg:px-8 pt-6 lg:pt-8">
      <div className="mb-8 bg-white border border-gray-200 p-8">
        <div className="flex items-center gap-2 mb-2">
          <Wifi className="w-4 h-4 text-cyan-600" />
          <p className="text-cyan-600 text-xs font-bold uppercase tracking-widest">
            Télécom · Internet
          </p>
        </div>
        <h2 className="text-2xl font-bold mb-3 leading-tight max-w-xl text-gray-900">
          Mémoires — Internet &amp; Numérique
        </h2>
        <p className="text-gray-500 max-w-2xl text-sm leading-relaxed">
          Travaux académiques portant sur l&apos;accès à Internet, la gouvernance du cyberespace et la fracture numérique en Côte d&apos;Ivoire.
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
