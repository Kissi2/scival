import MemoryCard, { Memory } from "@/components/MemoryCard";
import { Globe } from "lucide-react";

const memories: Memory[] = [
  {
    id: 101,
    title: "Usage des réseaux sociaux dans la diffusion de l'information journalistique en Côte d'Ivoire",
    author: "Gba Yann",
    date: "Juin 2024",
    excerpt: "Analyse de l'impact de Facebook, Twitter et TikTok sur les pratiques informationnelles des journalistes ivoiriens, avec une étude de cas sur la couverture de l'actualité politique en période électorale.",
    category: "Journalisme Web",
    categoryColor: "bg-orange-500",
    university: "Institut des sciences et techniques de la communication — Licence 3",
    pages: 89,
    downloads: 412,
    views: 1830,
    featured: true,
  },
  {
    id: 102,
    title: "Le fact-checking en ligne face à la désinformation politique en Côte d'Ivoire",
    author: "Koné Awa",
    date: "Septembre 2024",
    excerpt: "Évaluation des dispositifs de vérification de l'information déployés par les médias ivoiriens en ligne, à travers l'analyse de plateformes comme Abidjan.net et Connectionivoirienne.net durant les cycles électoraux.",
    category: "Journalisme Web",
    categoryColor: "bg-orange-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 112,
    downloads: 389,
    views: 2140,
    featured: true,
  },
  {
    id: 103,
    title: "Les pure players ivoiriens et la conquête des audiences numériques (2018–2024)",
    author: "Bamba Lacina",
    date: "Juillet 2024",
    excerpt: "Étude longitudinale des stratégies éditoriales et économiques des médias natifs numériques ivoiriens, interrogeant leur modèle de financement et leur audience face aux médias traditionnels.",
    category: "Journalisme Web",
    categoryColor: "bg-orange-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 98,
    downloads: 271,
    views: 1620,
  },
  {
    id: 104,
    title: "WhatsApp comme vecteur d'information en milieu rural ivoirien",
    author: "Touré Mariam",
    date: "Avril 2024",
    excerpt: "Enquête sur l'utilisation de WhatsApp comme canal d'information principale dans les communes rurales d'Aboisso et de Séguéla, et sur le rôle des journalistes citoyens dans la circulation des nouvelles locales.",
    category: "Journalisme Web",
    categoryColor: "bg-orange-500",
    university: "Institut des sciences et techniques de la communication — Licence 3",
    pages: 74,
    downloads: 198,
    views: 1320,
  },
  {
    id: 105,
    title: "Intelligence artificielle et rédaction automatisée dans les newsrooms ivoiriennes",
    author: "Coulibaly Issouf",
    date: "Mars 2024",
    excerpt: "Analyse de l'intégration des outils d'IA générative (ChatGPT, Mistral) dans les pratiques rédactionnelles des journalistes web d'Abidjan, et leurs effets sur la qualité et la vérification de l'information.",
    category: "Journalisme Web",
    categoryColor: "bg-orange-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 127,
    downloads: 534,
    views: 3010,
  },
  {
    id: 106,
    title: "Monétisation des contenus journalistiques en ligne : stratégies des éditeurs ivoiriens",
    author: "Dago Prisca",
    date: "Janvier 2024",
    excerpt: "Étude comparative des modèles économiques adoptés par Abidjan.net, Koaci.com et Fratmat.info pour rentabiliser leurs contenus numériques dans un contexte de blocage publicitaire croissant.",
    category: "Journalisme Web",
    categoryColor: "bg-orange-500",
    university: "Institut des sciences et techniques de la communication — Licence 3",
    pages: 81,
    downloads: 247,
    views: 1480,
  },
];

export default function JournalismeWebPage() {
  return (
    <div className="px-6 lg:px-8 pt-6 lg:pt-8">
      <div className="mb-8 bg-white border border-gray-200 p-8">
        <div className="flex items-center gap-2 mb-2">
          <Globe className="w-4 h-4 text-orange-500" />
          <p className="text-orange-500 text-xs font-bold uppercase tracking-widest">
            Journalisme · Web
          </p>
        </div>
        <h2 className="text-2xl font-bold mb-3 leading-tight max-w-xl text-gray-900">
          Mémoires — Journalisme Web
        </h2>
        <p className="text-gray-500 max-w-2xl text-sm leading-relaxed">
          Travaux académiques portant sur le journalisme en ligne, les réseaux sociaux et les médias numériques en Côte d&apos;Ivoire.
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
