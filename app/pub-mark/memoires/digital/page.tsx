import MemoryCard, { Memory } from "@/components/MemoryCard";
import { TrendingUp } from "lucide-react";

const memories: Memory[] = [
  {
    id: 2101,
    title: "Marketing d'influence et marques ivoiriennes : stratégies et retour sur investissement",
    author: "Touré Mariam",
    date: "Octobre 2024",
    excerpt: "Analyse des collaborations entre les marques ivoiriennes et les influenceurs locaux sur Instagram, TikTok et YouTube, évaluant les stratégies de sélection des créateurs, les formats de contenu sponsorisé et leur impact sur la notoriété des marques.",
    category: "Marketing Digital",
    categoryColor: "bg-green-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 127,
    downloads: 543,
    views: 2980,
    featured: true,
  },
  {
    id: 2102,
    title: "SEO et visibilité en ligne des entreprises ivoiriennes : pratiques et lacunes",
    author: "N'Goran Parfait",
    date: "Août 2024",
    excerpt: "Audit des pratiques d'optimisation pour les moteurs de recherche (SEO) dans les PME ivoiriennes, identifiant les lacunes techniques et éditoriales qui limitent leur visibilité sur Google et proposant des recommandations adaptées au contexte local.",
    category: "Marketing Digital",
    categoryColor: "bg-green-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 116,
    downloads: 398,
    views: 2140,
    featured: true,
  },
  {
    id: 2103,
    title: "E-commerce en Côte d'Ivoire : stratégies marketing et barrières à la conversion",
    author: "Konan Brice",
    date: "Juillet 2024",
    excerpt: "Étude des stratégies marketing déployées par les plateformes d'e-commerce ivoiriennes (Jumia CI, Cdiscount CI, Jkash), analysant les obstacles à la conversion (confiance, logistique, paiement) et les leviers digitaux mobilisés pour les surmonter.",
    category: "Marketing Digital",
    categoryColor: "bg-green-500",
    university: "Institut des sciences et techniques de la communication — Licence 3",
    pages: 89,
    downloads: 312,
    views: 1730,
  },
  {
    id: 2104,
    title: "Community management et fidélisation client pour les marques ivoiriennes sur les réseaux sociaux",
    author: "Koffi Joëlle",
    date: "Juin 2024",
    excerpt: "Analyse des pratiques de community management des grandes marques ivoiriennes (MTN CI, Orange CI, SGCI) sur Facebook et Instagram, évaluant les stratégies de contenu, la gestion des crises en ligne et leur impact sur la fidélisation.",
    category: "Marketing Digital",
    categoryColor: "bg-green-500",
    university: "Institut des sciences et techniques de la communication — Licence 3",
    pages: 81,
    downloads: 267,
    views: 1560,
  },
  {
    id: 2105,
    title: "Email marketing et CRM dans les banques ivoiriennes : entre personalisation et respect des données",
    author: "Ouattara Hawa",
    date: "Mars 2024",
    excerpt: "Étude des stratégies d'email marketing et de gestion de la relation client (CRM) déployées par les banques ivoiriennes (ECOBANK, SGCI, BNI), analysant le niveau de personnalisation des communications et les enjeux liés à la protection des données.",
    category: "Marketing Digital",
    categoryColor: "bg-green-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 103,
    downloads: 234,
    views: 1390,
  },
  {
    id: 2106,
    title: "Mobile money et marketing digital en Côte d'Ivoire : Orange Money, MTN MoMo et les nouvelles pratiques promotionnelles",
    author: "Bamba Lacina",
    date: "Janvier 2024",
    excerpt: "Analyse des stratégies marketing digitales déployées par les opérateurs de mobile money ivoiriens pour conquérir et fidéliser leurs utilisateurs, interrogeant l'usage des données transactionnelles dans la personnalisation des offres commerciales.",
    category: "Marketing Digital",
    categoryColor: "bg-green-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 119,
    downloads: 421,
    views: 2340,
  },
];

export default function PubMarkDigitalPage() {
  return (
    <div className="px-6 lg:px-8 pt-6 lg:pt-8">
      <div className="mb-8 bg-white border border-gray-200 p-8">
        <div className="flex items-center gap-2 mb-2">
          <TrendingUp className="w-4 h-4 text-green-600" />
          <p className="text-green-600 text-xs font-bold uppercase tracking-widest">
            Pub &amp; Mark · Digital
          </p>
        </div>
        <h2 className="text-2xl font-bold mb-3 leading-tight max-w-xl text-gray-900">
          Mémoires — Marketing Digital
        </h2>
        <p className="text-gray-500 max-w-2xl text-sm leading-relaxed">
          Travaux académiques portant sur le marketing digital, les réseaux sociaux et les stratégies en ligne des marques en Côte d&apos;Ivoire.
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
