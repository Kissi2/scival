import MemoryCard, { Memory } from "@/components/MemoryCard";
import { Tv } from "lucide-react";

const memories: Memory[] = [
  {
    id: 1301,
    title: "Production de l'information télévisée en Côte d'Ivoire : de la rédaction à l'antenne",
    author: "Bamba Aminata",
    date: "Octobre 2024",
    excerpt: "Étude des processus de production des journaux télévisés dans les chaînes ivoiriennes (RTI, NCI, Life TV), analysant les flux de travail, les rôles des équipes de production et les contraintes de bouclage dans un environnement multiplateforme.",
    category: "Production Télé",
    categoryColor: "bg-purple-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 121,
    downloads: 412,
    views: 2240,
    featured: true,
  },
  {
    id: 1302,
    title: "Les émissions de divertissement à la télévision ivoirienne : logiques de production et audiences",
    author: "Kouassi Rodrigue",
    date: "Août 2024",
    excerpt: "Analyse des stratégies de production des émissions de divertissement (jeux, variétés, télé-réalité) diffusées sur les chaînes ivoiriennes, interrogeant leur construction éditoriale, leur budget et leur capacité à fidéliser les audiences locales.",
    category: "Production Télé",
    categoryColor: "bg-purple-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 133,
    downloads: 378,
    views: 2010,
    featured: true,
  },
  {
    id: 1303,
    title: "Régie de production télévisée en Côte d'Ivoire : équipements, compétences et défis technologiques",
    author: "Traoré Issouf",
    date: "Juillet 2024",
    excerpt: "Enquête sur l'état des régies de production dans les studios de télévision ivoiriens, évaluant le niveau d'équipement technique, les formations disponibles pour les techniciens et les écarts avec les standards de production africains.",
    category: "Production Télé",
    categoryColor: "bg-purple-500",
    university: "Institut des sciences et techniques de la communication — Licence 3",
    pages: 86,
    downloads: 251,
    views: 1470,
  },
  {
    id: 1304,
    title: "Production de séries télévisées ivoiriennes : vers une industrie du drama local",
    author: "Dago Christelle",
    date: "Juin 2024",
    excerpt: "Analyse des conditions de production des séries télévisées ivoiriennes (Treich Séries, productions RTI), étudiant les modèles de financement, les calendriers de tournage et les défis de fidélisation des audiences face aux séries étrangères.",
    category: "Production Télé",
    categoryColor: "bg-purple-500",
    university: "Institut des sciences et techniques de la communication — Licence 3",
    pages: 93,
    downloads: 317,
    views: 1860,
  },
  {
    id: 1305,
    title: "Production TV et transition vers le numérique : l'expérience du passage au TNT en Côte d'Ivoire",
    author: "Silué Péguiba",
    date: "Mars 2024",
    excerpt: "Étude de l'impact du déploiement de la Télévision Numérique Terrestre (TNT) sur les pratiques de production des chaînes ivoiriennes, analysant les adaptations techniques, éditoriales et économiques opérées par les diffuseurs entre 2020 et 2024.",
    category: "Production Télé",
    categoryColor: "bg-purple-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 115,
    downloads: 289,
    views: 1620,
  },
  {
    id: 1306,
    title: "La production d'émissions culturelles à la télévision ivoirienne : valorisation et marginalisation du patrimoine",
    author: "Koffi Edwige",
    date: "Janvier 2024",
    excerpt: "Évaluation de la place accordée aux émissions culturelles dans la grille de programmation des chaînes ivoiriennes, analysant les choix de production, les budgets alloués et le traitement du patrimoine culturel ivoirien face aux contenus importés.",
    category: "Production Télé",
    categoryColor: "bg-purple-500",
    university: "Institut des sciences et techniques de la communication — Licence 3",
    pages: 79,
    downloads: 203,
    views: 1310,
  },
];

export default function ProductionTelePage() {
  return (
    <div className="px-6 lg:px-8 pt-6 lg:pt-8">
      <div className="mb-8 bg-white border border-gray-200 p-8">
        <div className="flex items-center gap-2 mb-2">
          <Tv className="w-4 h-4 text-purple-500" />
          <p className="text-purple-500 text-xs font-bold uppercase tracking-widest">
            Production · Télévision
          </p>
        </div>
        <h2 className="text-2xl font-bold mb-3 leading-tight max-w-xl text-gray-900">
          Mémoires — Production Télévision
        </h2>
        <p className="text-gray-500 max-w-2xl text-sm leading-relaxed">
          Travaux académiques portant sur la production télévisuelle, les techniques de régie et les formats audiovisuels en Côte d&apos;Ivoire.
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
