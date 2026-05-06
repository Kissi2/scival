import MemoryCard, { Memory } from "@/components/MemoryCard";
import { Radio } from "lucide-react";

const memories: Memory[] = [
  {
    id: 401,
    title: "Radio de proximité et développement communautaire en Côte d'Ivoire : le modèle des radios rurales",
    author: "Koné Seydou",
    date: "Octobre 2024",
    excerpt: "Étude du rôle des radios communautaires dans les zones rurales ivoiriennes (Bondoukou, Daloa, Séguéla), analysant leur contribution au développement local, à la diffusion de l'information agricole et à la cohésion sociale.",
    category: "Journalisme Radio",
    categoryColor: "bg-orange-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 109,
    downloads: 378,
    views: 1960,
    featured: true,
  },
  {
    id: 402,
    title: "RFI et BBC Afrique : influence des radios internationales sur l'information ivoirienne",
    author: "Doumbia Fatoumata",
    date: "Août 2024",
    excerpt: "Analyse de l'audience et de l'influence éditoriale de RFI et BBC Afrique auprès des Ivoiriens, interrogeant la dépendance informationnelle vis-à-vis des médias étrangers dans un contexte de fragilité de la presse locale.",
    category: "Journalisme Radio",
    categoryColor: "bg-orange-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 121,
    downloads: 445,
    views: 2420,
    featured: true,
  },
  {
    id: 403,
    title: "Musique et identité culturelle dans les programmes des radios ivoiriennes (2019–2024)",
    author: "Gueu Axelle",
    date: "Juillet 2024",
    excerpt: "Étude des politiques de programmation musicale des radios ivoiriennes (Fréquence 2, NCI Radio, Radio Nostalgie CI) et de leur rôle dans la valorisation de la musique locale face à la domination des productions afrobeats nigérianes.",
    category: "Journalisme Radio",
    categoryColor: "bg-orange-500",
    university: "Institut des sciences et techniques de la communication — Licence 3",
    pages: 82,
    downloads: 234,
    views: 1670,
  },
  {
    id: 404,
    title: "La radio en période électorale en Côte d'Ivoire : pluralisme et équité du temps d'antenne",
    author: "Bah Mamadou",
    date: "Juin 2024",
    excerpt: "Analyse du respect du pluralisme politique et de l'équité des temps d'antenne accordés aux candidats par les stations de radio ivoiriennes lors des scrutins de 2021 (législatives) et 2023 (locales), selon les recommandations du CNCA.",
    category: "Journalisme Radio",
    categoryColor: "bg-orange-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 133,
    downloads: 312,
    views: 1840,
  },
  {
    id: 405,
    title: "Podcast et renouveau de la narration radiophonique ivoirienne",
    author: "Kambou Roselyne",
    date: "Avril 2024",
    excerpt: "Exploration du développement du podcast indépendant en Côte d'Ivoire, de ses créateurs, de ses audiences et de sa capacité à renouveler les codes du journalisme audio face aux formats radiophoniques traditionnels.",
    category: "Journalisme Radio",
    categoryColor: "bg-orange-500",
    university: "Institut des sciences et techniques de la communication — Licence 3",
    pages: 88,
    downloads: 291,
    views: 1590,
  },
  {
    id: 406,
    title: "Radio et langues nationales en Côte d'Ivoire : vers une information inclusive",
    author: "Silué Nahoua",
    date: "Février 2024",
    excerpt: "Étude des émissions d'information diffusées en langues nationales ivoiriennes (dioula, baoulé, guéré, sénoufo) sur les radios publiques et communautaires, et de leur impact sur l'inclusion informationnelle des populations non francophones.",
    category: "Journalisme Radio",
    categoryColor: "bg-orange-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 116,
    downloads: 267,
    views: 1730,
  },
];

export default function JournalismeRadioPage() {
  return (
    <div className="px-6 lg:px-8 pt-6 lg:pt-8">
      <div className="mb-8 bg-white border border-gray-200 p-8">
        <div className="flex items-center gap-2 mb-2">
          <Radio className="w-4 h-4 text-orange-500" />
          <p className="text-orange-500 text-xs font-bold uppercase tracking-widest">
            Journalisme · Radio
          </p>
        </div>
        <h2 className="text-2xl font-bold mb-3 leading-tight max-xl text-gray-900">
          Mémoires — Journalisme Radio
        </h2>
        <p className="text-gray-500 max-w-2xl text-sm leading-relaxed">
          Travaux académiques portant sur la radio, les podcasts et le journalisme audio en Côte d&apos;Ivoire.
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
