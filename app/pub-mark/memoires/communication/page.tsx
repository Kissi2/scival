import MemoryCard, { Memory } from "@/components/MemoryCard";
import { MessageSquare } from "lucide-react";

const memories: Memory[] = [
  {
    id: 2201,
    title: "Communication institutionnelle et gestion de l'image dans les entreprises publiques ivoiriennes",
    author: "Soro Djénéba",
    date: "Octobre 2024",
    excerpt: "Analyse des stratégies de communication institutionnelle déployées par les grandes entreprises publiques ivoiriennes (SODECI, CIE, PETROCI) pour gérer leur image auprès des parties prenantes dans un contexte de réformes et de privatisations.",
    category: "Communication",
    categoryColor: "bg-green-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 131,
    downloads: 412,
    views: 2180,
    featured: true,
  },
  {
    id: 2202,
    title: "Communication de crise dans les organisations ivoiriennes : études de cas (2020–2024)",
    author: "Aka Bernard",
    date: "Août 2024",
    excerpt: "Étude comparative des stratégies de communication de crise déployées par des organisations ivoiriennes (entreprises, ONG, institutions publiques) lors d'incidents médiatiques récents, évaluant leur cohérence, leur rapidité et leur efficacité.",
    category: "Communication",
    categoryColor: "bg-green-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 143,
    downloads: 389,
    views: 2060,
    featured: true,
  },
  {
    id: 2203,
    title: "Relations presse et médias en Côte d'Ivoire : pratiques des attachés de presse",
    author: "Kone Awa",
    date: "Juillet 2024",
    excerpt: "Enquête sur les pratiques professionnelles des attachés de presse ivoiriens, analysant leurs modes de collaboration avec les journalistes, la qualité des communiqués produits et l'évolution du métier dans un environnement médiatique numérisé.",
    category: "Communication",
    categoryColor: "bg-green-500",
    university: "Institut des sciences et techniques de la communication — Licence 3",
    pages: 85,
    downloads: 267,
    views: 1530,
  },
  {
    id: 2204,
    title: "Communication interne et mobilisation des salariés dans les multinationales opérant en Côte d'Ivoire",
    author: "Bah Maimouna",
    date: "Mai 2024",
    excerpt: "Analyse des dispositifs de communication interne (intranet, newsletters, réunions) déployés par les multinationales présentes en Côte d'Ivoire pour mobiliser et fidéliser leurs équipes locales dans un contexte culturel spécifique.",
    category: "Communication",
    categoryColor: "bg-green-500",
    university: "Institut des sciences et techniques de la communication — Licence 3",
    pages: 78,
    downloads: 213,
    views: 1380,
  },
  {
    id: 2205,
    title: "Communication RSE et perception des consommateurs ivoiriens",
    author: "Yao Vanessa",
    date: "Mars 2024",
    excerpt: "Étude de la réception par les consommateurs ivoiriens des campagnes de Responsabilité Sociale des Entreprises (RSE) menées par de grandes marques locales et internationales, interrogeant leur authenticité perçue et leur impact sur l'intention d'achat.",
    category: "Communication",
    categoryColor: "bg-green-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 108,
    downloads: 298,
    views: 1640,
  },
  {
    id: 2206,
    title: "Communication politique en période électorale en Côte d'Ivoire : discours, images et médias",
    author: "Ouattara Tenin",
    date: "Janvier 2024",
    excerpt: "Analyse des stratégies de communication politique des partis ivoiriens lors des élections de 2023 (locales), étudiant les messages, les supports visuels, l'usage des réseaux sociaux et le recours aux consultants en communication.",
    category: "Communication",
    categoryColor: "bg-green-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 126,
    downloads: 376,
    views: 1980,
  },
];

export default function PubMarkCommunicationPage() {
  return (
    <div className="px-6 lg:px-8 pt-6 lg:pt-8">
      <div className="mb-8 bg-white border border-gray-200 p-8">
        <div className="flex items-center gap-2 mb-2">
          <MessageSquare className="w-4 h-4 text-green-600" />
          <p className="text-green-600 text-xs font-bold uppercase tracking-widest">
            Pub &amp; Mark · Communication
          </p>
        </div>
        <h2 className="text-2xl font-bold mb-3 leading-tight max-w-xl text-gray-900">
          Mémoires — Communication
        </h2>
        <p className="text-gray-500 max-w-2xl text-sm leading-relaxed">
          Travaux académiques portant sur la communication institutionnelle, la communication de crise et les relations publiques en Côte d&apos;Ivoire.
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
