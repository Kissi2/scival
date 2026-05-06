import MemoryCard, { Memory } from "@/components/MemoryCard";
import { Layers } from "lucide-react";

const memories: Memory[] = [
  {
    id: 4101,
    title: "Animation 2D et 3D en Côte d'Ivoire : émergence d'une industrie créative",
    author: "Traoré Kader",
    date: "Octobre 2024",
    excerpt: "Analyse de l'émergence du secteur de l'animation en Côte d'Ivoire, étudiant les studios et freelances actifs à Abidjan, leurs outils de production (Blender, Adobe Animate, Cinema 4D), leurs marchés cibles et les défis économiques d'une industrie encore en construction.",
    category: "Animation",
    categoryColor: "bg-indigo-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 128,
    downloads: 398,
    views: 2080,
    featured: true,
  },
  {
    id: 4102,
    title: "Animation et publicité en Côte d'Ivoire : l'essor du motion design dans la communication visuelle",
    author: "Koné Fatou",
    date: "Août 2024",
    excerpt: "Étude de l'adoption du motion design et de l'animation dans les campagnes publicitaires des marques ivoiriennes sur les réseaux sociaux, analysant les studios producteurs, les tendances esthétiques dominantes et l'impact sur l'engagement des audiences numériques.",
    category: "Animation",
    categoryColor: "bg-indigo-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 116,
    downloads: 356,
    views: 1860,
    featured: true,
  },
  {
    id: 4103,
    title: "Dessins animés africains pour enfants : entre stéréotypes importés et créations ivoiriennes originales",
    author: "Bah Fatoumata",
    date: "Juillet 2024",
    excerpt: "Analyse des dessins animés africains produits ou diffusés en Côte d'Ivoire à destination des enfants, interrogeant la représentation des personnages, les valeurs véhiculées et les initiatives de création locale (Kirikou CI, productions pour les chaînes ivoiriennes).",
    category: "Animation",
    categoryColor: "bg-indigo-500",
    university: "Institut des sciences et techniques de la communication — Licence 3",
    pages: 82,
    downloads: 312,
    views: 1730,
  },
  {
    id: 4104,
    title: "Animation pédagogique et e-learning en Côte d'Ivoire : le potentiel des contenus animés dans l'éducation",
    author: "Ouattara Mariam",
    date: "Juin 2024",
    excerpt: "Étude de l'intégration de contenus animés dans les dispositifs d'e-learning ivoiriens, évaluant leur efficacité pédagogique dans l'enseignement des mathématiques, des sciences et des langues, et les conditions techniques nécessaires à leur déploiement à grande échelle.",
    category: "Animation",
    categoryColor: "bg-indigo-500",
    university: "Institut des sciences et techniques de la communication — Licence 3",
    pages: 79,
    downloads: 241,
    views: 1450,
  },
  {
    id: 4105,
    title: "Formation à l'animation numérique en Côte d'Ivoire : autodidactes, tutoriels et écoles spécialisées",
    author: "Coulibaly Ibrahima",
    date: "Avril 2024",
    excerpt: "Enquête sur les parcours de formation des animateurs numériques ivoiriens, comparant l'apprentissage autodidacte via YouTube et les plateformes en ligne, les formations courtes dans les écoles privées d'Abidjan et les cursus académiques disponibles à l'ISTC et ailleurs.",
    category: "Animation",
    categoryColor: "bg-indigo-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 104,
    downloads: 289,
    views: 1580,
  },
  {
    id: 4106,
    title: "Storytelling et narration visuelle dans l'animation ivoirienne contemporaine",
    author: "Yao Stéphanie",
    date: "Janvier 2024",
    excerpt: "Analyse des techniques de storytelling et de narration visuelle employées dans les courts métrages animés produits par les créateurs ivoiriens, interrogeant leur capacité à adapter des récits culturels locaux aux codes du langage animé international.",
    category: "Animation",
    categoryColor: "bg-indigo-500",
    university: "Institut des sciences et techniques de la communication — Licence 3",
    pages: 87,
    downloads: 267,
    views: 1490,
  },
];

export default function AinAnimationPage() {
  return (
    <div className="px-6 lg:px-8 pt-6 lg:pt-8">
      <div className="mb-8 bg-white border border-gray-200 p-8">
        <div className="flex items-center gap-2 mb-2">
          <Layers className="w-4 h-4 text-indigo-500" />
          <p className="text-indigo-500 text-xs font-bold uppercase tracking-widest">
            AIN · Animation
          </p>
        </div>
        <h2 className="text-2xl font-bold mb-3 leading-tight max-w-xl text-gray-900">
          Mémoires — Animation &amp; Motion Design
        </h2>
        <p className="text-gray-500 max-w-2xl text-sm leading-relaxed">
          Travaux académiques portant sur l&apos;animation 2D/3D, le motion design et la narration visuelle en Côte d&apos;Ivoire.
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
