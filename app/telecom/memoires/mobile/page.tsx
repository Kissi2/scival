import MemoryCard, { Memory } from "@/components/MemoryCard";
import { Smartphone } from "lucide-react";

const memories: Memory[] = [
  {
    id: 3101,
    title: "Mobile money et inclusion financière en Côte d'Ivoire : Orange Money, MTN MoMo et l'accès aux services financiers",
    author: "Koné Aminata",
    date: "Octobre 2024",
    excerpt: "Analyse de l'impact des services de mobile money sur l'inclusion financière en Côte d'Ivoire, étudiant les profils des utilisateurs, les usages (transferts, paiements, épargne) et les obstacles qui maintiennent une partie de la population en dehors du système.",
    category: "Téléphonie Mobile",
    categoryColor: "bg-cyan-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 141,
    downloads: 567,
    views: 3120,
    featured: true,
  },
  {
    id: 3102,
    title: "Couverture mobile en zones rurales ivoiriennes : défis et politiques d'inclusion numérique",
    author: "Silué Nakognon",
    date: "Août 2024",
    excerpt: "Étude des zones blanches de couverture mobile en Côte d'Ivoire, analysant les initiatives des opérateurs et du gouvernement (plan Côte d'Ivoire Numérique) pour étendre l'accès aux réseaux 3G/4G dans les communes rurales les plus isolées.",
    category: "Téléphonie Mobile",
    categoryColor: "bg-cyan-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 128,
    downloads: 389,
    views: 2040,
    featured: true,
  },
  {
    id: 3103,
    title: "Usage du smartphone et transformation des pratiques sociales chez les jeunes Ivoiriens",
    author: "Ouattara Salimata",
    date: "Juillet 2024",
    excerpt: "Enquête sociologique sur l'impact de la démocratisation du smartphone sur les pratiques sociales, relationnelles et culturelles des 18–30 ans en milieu urbain ivoirien, interrogeant les nouvelles formes de sociabilité numérique et leurs effets sur le lien communautaire.",
    category: "Téléphonie Mobile",
    categoryColor: "bg-cyan-500",
    university: "Institut des sciences et techniques de la communication — Licence 3",
    pages: 86,
    downloads: 312,
    views: 1730,
  },
  {
    id: 3104,
    title: "Applications mobiles de santé en Côte d'Ivoire : adoption, freins et potentiel thérapeutique",
    author: "Zéhi Nathalie",
    date: "Juin 2024",
    excerpt: "Analyse de l'adoption des applications mobiles de santé (téléconsultation, suivi de grossesse, rappels médicaments) par les populations ivoiriennes, évaluant les facteurs favorisant leur usage et les obstacles liés à la connectivité, la langue et la confiance.",
    category: "Téléphonie Mobile",
    categoryColor: "bg-cyan-500",
    university: "Institut des sciences et techniques de la communication — Licence 3",
    pages: 79,
    downloads: 241,
    views: 1460,
  },
  {
    id: 3105,
    title: "Marché du téléphone reconditionné en Côte d'Ivoire : enjeux économiques et environnementaux",
    author: "Bamba Karim",
    date: "Mars 2024",
    excerpt: "Étude du marché des téléphones reconditionnés et d'occasion en Côte d'Ivoire (marchés d'Adjamé, plateformes en ligne), analysant les filières d'approvisionnement, les pratiques commerciales et les questions de déchets électroniques liées à ce secteur.",
    category: "Téléphonie Mobile",
    categoryColor: "bg-cyan-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 104,
    downloads: 278,
    views: 1580,
  },
  {
    id: 3106,
    title: "Régulation du marché mobile ivoirien : rôle de l'ARTCI et protection des consommateurs",
    author: "Gbagbo Serge",
    date: "Janvier 2024",
    excerpt: "Analyse du cadre réglementaire du marché mobile ivoirien, étudiant le rôle et l'efficacité de l'Autorité de Régulation des Télécommunications (ARTCI) dans la protection des consommateurs face aux pratiques abusives des opérateurs (surfacturation, résiliation difficile).",
    category: "Téléphonie Mobile",
    categoryColor: "bg-cyan-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 117,
    downloads: 298,
    views: 1640,
  },
];

export default function TelecomMobilePage() {
  return (
    <div className="px-6 lg:px-8 pt-6 lg:pt-8">
      <div className="mb-8 bg-white border border-gray-200 p-8">
        <div className="flex items-center gap-2 mb-2">
          <Smartphone className="w-4 h-4 text-cyan-600" />
          <p className="text-cyan-600 text-xs font-bold uppercase tracking-widest">
            Télécom · Mobile
          </p>
        </div>
        <h2 className="text-2xl font-bold mb-3 leading-tight max-w-xl text-gray-900">
          Mémoires — Téléphonie Mobile
        </h2>
        <p className="text-gray-500 max-w-2xl text-sm leading-relaxed">
          Travaux académiques portant sur la téléphonie mobile, le mobile money et les usages numériques en Côte d&apos;Ivoire.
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
