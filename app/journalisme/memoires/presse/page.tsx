import MemoryCard, { Memory } from "@/components/MemoryCard";
import { FileText } from "lucide-react";

const memories: Memory[] = [
  {
    id: 301,
    title: "Fraternité Matin face au déclin de la presse quotidienne en Côte d'Ivoire",
    author: "Diabaté Moussa",
    date: "Octobre 2024",
    excerpt: "Analyse des stratégies d'adaptation éditoriale et économique de Fraternité Matin face à la chute des ventes de la presse papier ivoirienne entre 2015 et 2024, incluant sa transition numérique.",
    category: "Presse écrite",
    categoryColor: "bg-orange-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 122,
    downloads: 503,
    views: 2640,
    featured: true,
  },
  {
    id: 302,
    title: "Liberté de la presse et ligne éditoriale dans les quotidiens ivoiriens d'opposition (2010–2024)",
    author: "Soro Aminata",
    date: "Septembre 2024",
    excerpt: "Étude des tensions entre liberté éditoriale et pressions politico-économiques dans des quotidiens comme Le Temps, Notre Voie et L'Inter, à travers l'analyse de leur traitement des crises gouvernementales.",
    category: "Presse écrite",
    categoryColor: "bg-orange-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 139,
    downloads: 421,
    views: 2180,
    featured: true,
  },
  {
    id: 303,
    title: "La presse people et de divertissement ivoirienne : entre audience et questionnement éthique",
    author: "Kouassi Evelyne",
    date: "Juillet 2024",
    excerpt: "Analyse du développement de la presse tabloïd et de divertissement en Côte d'Ivoire (Gbich!, Ivoire People), interrogeant ses codes éditoriaux, son lectorat et les limites déontologiques du genre.",
    category: "Presse écrite",
    categoryColor: "bg-orange-500",
    university: "Institut des sciences et techniques de la communication — Licence 3",
    pages: 84,
    downloads: 312,
    views: 1870,
  },
  {
    id: 304,
    title: "Presse régionale et développement local en Côte d'Ivoire : le cas de l'Ouest ivoirien",
    author: "Zéhi Pernelle",
    date: "Juin 2024",
    excerpt: "Enquête sur le rôle des journaux régionaux dans la couverture des enjeux locaux du Guémon, de la Nawa et du Cavally, évaluant leur capacité à servir de contre-pouvoir dans des zones sous-couvertes par la presse nationale.",
    category: "Presse écrite",
    categoryColor: "bg-orange-500",
    university: "Institut des sciences et techniques de la communication — Licence 3",
    pages: 77,
    downloads: 184,
    views: 1320,
  },
  {
    id: 305,
    title: "Économie de la presse écrite ivoirienne : modèles de financement et dépendance aux subventions publiques",
    author: "Coulibaly Dramane",
    date: "Mars 2024",
    excerpt: "Analyse des structures de financement des quotidiens ivoiriens, de leur dépendance aux aides de l'État et des pistes alternatives (abonnements numériques, publicité programmatique) pour assurer leur pérennité.",
    category: "Presse écrite",
    categoryColor: "bg-orange-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 114,
    downloads: 276,
    views: 1690,
  },
  {
    id: 306,
    title: "Le traitement de la crise postélectorale de 2010–2011 dans la presse ivoirienne : mémoire et reconstruction",
    author: "Bédié Lucienne",
    date: "Janvier 2024",
    excerpt: "Étude de la manière dont les journaux ivoiriens ont couvert et continuent de traiter les événements de la crise postélectorale, interrogeant le rôle de la presse dans la réconciliation nationale et la fabrique mémorielle.",
    category: "Presse écrite",
    categoryColor: "bg-orange-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 148,
    downloads: 589,
    views: 3120,
  },
];

export default function JournalismePresseEcritePage() {
  return (
    <div className="px-6 lg:px-8 pt-6 lg:pt-8">
      <div className="mb-8 bg-white border border-gray-200 p-8">
        <div className="flex items-center gap-2 mb-2">
          <FileText className="w-4 h-4 text-orange-500" />
          <p className="text-orange-500 text-xs font-bold uppercase tracking-widest">
            Journalisme · Presse écrite
          </p>
        </div>
        <h2 className="text-2xl font-bold mb-3 leading-tight max-w-xl text-gray-900">
          Mémoires — Presse écrite
        </h2>
        <p className="text-gray-500 max-w-2xl text-sm leading-relaxed">
          Travaux académiques portant sur les quotidiens, hebdomadaires et la presse magazine en Côte d&apos;Ivoire.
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
