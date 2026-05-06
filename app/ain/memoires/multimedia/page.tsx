import MemoryCard, { Memory } from "@/components/MemoryCard";
import { Monitor } from "lucide-react";

const memories: Memory[] = [
  {
    id: 4201,
    title: "Muséographie numérique en Côte d'Ivoire : numérisation du patrimoine et médiation culturelle",
    author: "Dago Mireille",
    date: "Octobre 2024",
    excerpt: "Analyse des projets de numérisation du patrimoine culturel ivoirien (Musée des Civilisations de Côte d'Ivoire, collections de masques, tissages traditionnels), évaluant les dispositifs multimédias de médiation et leur accessibilité pour les publics locaux et diasporiques.",
    category: "Multimédia",
    categoryColor: "bg-indigo-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 133,
    downloads: 378,
    views: 1980,
    featured: true,
  },
  {
    id: 4202,
    title: "Production de contenus multimédias pour YouTube ivoirien : créateurs, formats et monétisation",
    author: "Konan Aristide",
    date: "Août 2024",
    excerpt: "Étude des créateurs de contenus ivoiriens sur YouTube, analysant leurs formats éditoriaux, leurs pratiques de production, leurs stratégies de croissance et les revenus générés via la monétisation dans un contexte de marché publicitaire limité.",
    category: "Multimédia",
    categoryColor: "bg-indigo-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 121,
    downloads: 467,
    views: 2540,
    featured: true,
  },
  {
    id: 4203,
    title: "Infographies et datavisualisation dans les médias ivoiriens : pratiques et enjeux",
    author: "Soro Mariama",
    date: "Juillet 2024",
    excerpt: "Analyse de l'utilisation de l'infographie et de la datavisualisation dans les rédactions ivoiriennes en ligne (Abidjan.net, Fratmat, Connectionivoirienne), évaluant la qualité des productions, les outils utilisés et la formation des journalistes à ces nouvelles formes narratives.",
    category: "Multimédia",
    categoryColor: "bg-indigo-500",
    university: "Institut des sciences et techniques de la communication — Licence 3",
    pages: 86,
    downloads: 298,
    views: 1640,
  },
  {
    id: 4204,
    title: "Accessibilité numérique en Côte d'Ivoire : les personnes en situation de handicap face aux interfaces multimédias",
    author: "Bamba Maïmouna",
    date: "Juin 2024",
    excerpt: "Étude de l'accessibilité des sites web et applications multimédias ivoiriens pour les personnes en situation de handicap (visuel, auditif, moteur), analysant les lacunes des interfaces locales et formulant des recommandations inspirées des standards WCAG.",
    category: "Multimédia",
    categoryColor: "bg-indigo-500",
    university: "Institut des sciences et techniques de la communication — Licence 3",
    pages: 81,
    downloads: 213,
    views: 1370,
  },
  {
    id: 4205,
    title: "Photographie numérique et narration documentaire en Côte d'Ivoire",
    author: "Assi Dominique",
    date: "Mars 2024",
    excerpt: "Analyse des pratiques documentaires des photographes ivoiriens à l'ère numérique, interrogeant l'évolution des techniques, des sujets abordés et des circuits de diffusion (presse, expositions, réseaux sociaux) depuis la démocratisation des appareils photo numériques et des smartphones.",
    category: "Multimédia",
    categoryColor: "bg-indigo-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 108,
    downloads: 341,
    views: 1820,
  },
  {
    id: 4206,
    title: "Création multimédia et industries créatives : la scène abidjanaise des arts numériques",
    author: "Ouattara Ibrahim",
    date: "Janvier 2024",
    excerpt: "Étude de l'écosystème des arts numériques à Abidjan (artistes numériques, NFT, installations interactives), analysant les espaces d'expression disponibles (festivals, galeries numériques, en ligne), les modèles économiques des créateurs et leur insertion dans les circuits de l'art contemporain africain.",
    category: "Multimédia",
    categoryColor: "bg-indigo-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 119,
    downloads: 312,
    views: 1690,
  },
];

export default function AinMultimediaPage() {
  return (
    <div className="px-6 lg:px-8 pt-6 lg:pt-8">
      <div className="mb-8 bg-white border border-gray-200 p-8">
        <div className="flex items-center gap-2 mb-2">
          <Monitor className="w-4 h-4 text-indigo-500" />
          <p className="text-indigo-500 text-xs font-bold uppercase tracking-widest">
            AIN · Multimédia
          </p>
        </div>
        <h2 className="text-2xl font-bold mb-3 leading-tight max-w-xl text-gray-900">
          Mémoires — Multimédia
        </h2>
        <p className="text-gray-500 max-w-2xl text-sm leading-relaxed">
          Travaux académiques portant sur la production multimédia, les contenus numériques et les arts visuels interactifs en Côte d&apos;Ivoire.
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
