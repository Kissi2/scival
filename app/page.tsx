"use client";

import { useState } from "react";
import MemoryCard, { Memory } from "@/components/MemoryCard";

const memories: Memory[] = [
  {
    id: 1,
    title: "Usage des réseaux sociaux dans la diffusion de l'information journalistique en CI",
    author: "Gba Yann",
    date: "Juin 2024",
    excerpt: "Analyse de l'impact de Facebook, Twitter et TikTok sur les pratiques informationnelles des journalistes , avec une étude de cas sur la couverture de l'actualité politique en période électorale.",
    category: "Journalisme",
    categoryColor: "bg-orange-500",
    university: "Institut des sciences et techniques de la communication — Licence 3",
    pages: 89,
    downloads: 412,
    views: 1830,
    featured: true,
  },
  {
    id: 2,
    title: "Stratégies de communication digitale des PME camerounaises sur le marché local",
    author: "Diallo Moussa",
    date: "Juillet 2024",
    excerpt: "Étude des pratiques marketing digital adoptées par les petites et moyennes entreprises de Yaoundé et Douala, évaluant l'efficacité des campagnes sur les plateformes sociales locales.",
    category: "Pub & Marketing",
    categoryColor: "bg-green-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 104,
    downloads: 538,
    views: 2210,
    featured: true,
  },
  {
    id: 3,
    title: "Production audiovisuelle et représentation de la femme dans les séries télévisées africaines",
    author: "Touré Abiba",
    date: "Mai 2024",
    excerpt: "Analyse sémiotique de six séries télévisées produites en Afrique francophone subsaharienne, interrogeant les stéréotypes de genre et les nouvelles formes de représentation féminine à l'écran.",
    category: "Production",
    categoryColor: "bg-purple-500",
    university: "Institut des sciences et techniques de la communication — Licence 3",
    pages: 76,
    downloads: 297,
    views: 1540,
  },
  {
    id: 4,
    title: "Déploiement de la 5G en Afrique centrale : enjeux économiques et fracture numérique",
    author: "Rasaki Olayemi",
    date: "Avril 2024",
    excerpt: "Évaluation des conditions de déploiement de la 5G en cote d'ivoire , en examinant les obstacles infrastructurels, réglementaires et les risques d'aggravation des inégalités numériques.",
    category: "Télécom",
    categoryColor: "bg-cyan-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 118,
    downloads: 621,
    views: 2970,
  },
  {
    id: 5,
    title: "Le podcast comme outil de journalisme narratif : pratiques et audience au Cameroun",
    author: "Klimbié boua",
    date: "Mars 2024",
    excerpt: "Exploration du développement du podcast journalistique ivoirien, des pratiques éditoriales des producteurs indépendants et de la fidélisation des audiences sur les plateformes de streaming.",
    category: "Journalisme",
    categoryColor: "bg-orange-500",
    university: "Institut des sciences et techniques de la communication — Licence 3",
    pages: 93,
    downloads: 384,
    views: 1760,
  },
  {
    id: 6,
    title: "Intelligence artificielle et automatisation dans les salles de rédaction africaines",
    author: "Coulibaly Mac",
    date: "Février 2024",
    excerpt: "Enquête sur l'intégration des outils d'IA (génération de texte, fact-checking automatisé, analyse de données) dans les rédactions d'Afrique centrale et leurs effets sur le métier de journaliste.",
    category: "AIN",
    categoryColor: "bg-indigo-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 131,
    downloads: 745,
    views: 3480,
  },
  {
    id: 7,
    title: "Liberté de la presse et ligne éditoriale dans les quotidiens ivoiriens d'opposition",
    author: "Soro Aminata",
    date: "Septembre 2024",
    excerpt: "Étude des tensions entre liberté éditoriale et pressions politico-économiques dans des quotidiens comme Le Temps et Notre Voie, à travers l'analyse de leur traitement des crises gouvernementales.",
    category: "Journalisme",
    categoryColor: "bg-orange-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 139,
    downloads: 421,
    views: 2180,
  },
  {
    id: 8,
    title: "Monétisation des contenus journalistiques en ligne : stratégies des éditeurs ivoiriens",
    author: "Dago Prisca",
    date: "Janvier 2024",
    excerpt: "Étude comparative des modèles économiques adoptés par Abidjan.net, Koaci.com et Fratmat.info pour rentabiliser leurs contenus numériques dans un contexte de blocage publicitaire croissant.",
    category: "Pub & Marketing",
    categoryColor: "bg-green-500",
    university: "Institut des sciences et techniques de la communication — Licence 3",
    pages: 81,
    downloads: 247,
    views: 1480,
  },
  {
    id: 9,
    title: "Radio de proximité et développement communautaire en Côte d'Ivoire",
    author: "Koné Seydou",
    date: "Octobre 2024",
    excerpt: "Étude du rôle des radios communautaires dans les zones rurales ivoiriennes (Bondoukou, Daloa, Séguéla), analysant leur contribution au développement local et à la cohésion sociale.",
    category: "Journalisme",
    categoryColor: "bg-orange-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 109,
    downloads: 378,
    views: 1960,
  },
  {
    id: 10,
    title: "RTI 1 et la couverture de l'actualité politique ivoirienne : service public ou allégeance ?",
    author: "Aka Christelle",
    date: "Août 2024",
    excerpt: "Analyse du traitement de l'information politique par la RTI lors des élections de 2020 et 2023, interrogeant l'indépendance éditoriale d'une chaîne publique sous financement d'État.",
    category: "Production",
    categoryColor: "bg-purple-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 118,
    downloads: 487,
    views: 2390,
  },
  {
    id: 11,
    title: "Désinformation et réseaux mobiles : propagation des fake news en période électorale en CI",
    author: "Bamba Lacina",
    date: "Novembre 2024",
    excerpt: "Cartographie des chaînes de désinformation actives sur WhatsApp et Telegram en Côte d'Ivoire lors des scrutins de 2023, avec une analyse des mécanismes de viralité et des profils de diffuseurs.",
    category: "AIN",
    categoryColor: "bg-indigo-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 116,
    downloads: 602,
    views: 3210,
  },
  {
    id: 12,
    title: "Identité de marque et communication visuelle des startups tech abidjanaises",
    author: "Yao Franck",
    date: "Octobre 2024",
    excerpt: "Analyse des stratégies de branding visuel adoptées par les startups de la Tech City d'Abidjan, évaluant la cohérence identitaire entre supports digitaux, packaging et communication hors-ligne.",
    category: "Pub & Marketing",
    categoryColor: "bg-green-500",
    university: "Institut des sciences et techniques de la communication — Licence 3",
    pages: 88,
    downloads: 319,
    views: 1750,
  },
  {
    id: 13,
    title: "Production cinématographique en Côte d'Ivoire : financement et distribution des films ivoiriens",
    author: "Gnagne Ahou",
    date: "Juillet 2024",
    excerpt: "État des lieux de l'industrie cinématographique ivoirienne post-FESPACI, examinant les mécanismes de financement public et privé, les circuits de distribution et les perspectives d'accès aux plateformes VOD africaines.",
    category: "Production",
    categoryColor: "bg-purple-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 126,
    downloads: 354,
    views: 2070,
  },
  {
    id: 14,
    title: "Cybersécurité des infrastructures télécom en Afrique de l'Ouest : risques et régulation",
    author: "Doumbia Fatoumata",
    date: "Juin 2024",
    excerpt: "Analyse des vulnérabilités des réseaux télécom d'Afrique de l'Ouest face aux cyberattaques, avec un focus sur les cadres réglementaires de l'ARTCI en Côte d'Ivoire et de l'ARTP au Sénégal.",
    category: "Télécom",
    categoryColor: "bg-cyan-500",
    university: "Institut des sciences et techniques de la communication — Master 2",
    pages: 143,
    downloads: 568,
    views: 2840,
  },
  {
    id: 15,
    title: "Algorithmes de recommandation et bulle informationnelle chez les jeunes Ivoiriens",
    author: "Silué Nahoua",
    date: "Mai 2024",
    excerpt: "Enquête auprès de 250 étudiants ivoiriens sur l'effet des algorithmes de YouTube, Instagram et TikTok dans la formation de leurs opinions politiques et la restriction de leur diversité informationnelle.",
    category: "AIN",
    categoryColor: "bg-indigo-500",
    university: "Institut des sciences et techniques de la communication — Licence 3",
    pages: 97,
    downloads: 433,
    views: 2560,
  },
  {
    id: 16,
    title: "Influence marketing et authenticité : les créateurs de contenu ivoiriens face aux marques",
    author: "Kambou Roselyne",
    date: "Avril 2024",
    excerpt: "Étude des relations contractuelles entre influenceurs ivoiriens (50k–2M abonnés) et marques locales ou internationales, analysant les tensions entre discours authentique et contraintes commerciales.",
    category: "Pub & Marketing",
    categoryColor: "bg-green-500",
    university: "Institut des sciences et techniques de la communication — Licence 3",
    pages: 84,
    downloads: 396,
    views: 2130,
  },
];

export default function Home() {
  const [filiere, setFiliere] = useState("Tous");

  return (
    <div className="px-6 lg:px-8 pt-6 lg:pt-8">
      <div>
        {/* Messages animés */}
        <div className="flex items-center gap-2.5 mb-4">
          <span className="text-2xl animate-wave">👋🏿</span>
          <div className="relative h-6 flex items-center min-w-50 sm:min-w-70">
            <span className="animate-text1 absolute left-0 text-base font-bold text-gray-900">
              Bienvenue sur Scival
            </span>
            <span className="animate-text2 absolute left-0 text-base font-bold text-orange-500">
              La technologie au service du savoir
            </span>
          </div>
        </div>

        {/* Hero section */}
        <div className="mb-8 bg-white border border-gray-200 p-4 sm:p-8">
          <p className="text-orange-500 text-xs font-bold uppercase tracking-widest mb-2">Institut des sciences et techniques de la communication</p>
          <h2 className="text-xl sm:text-2xl font-bold mb-3 leading-tight max-w-xl text-gray-900">
            Plateforme de valorisation des travaux académiques
          </h2>
          <p className="text-gray-500 max-w-2xl text-sm leading-relaxed">
            Consultez les mémoires et les travaux des étudiants de l&apos;Institut des sciences et techniques de la communication.
            Chaque travail est une contribution au savoir et à l&apos;évolution du continent.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
          <div>
            <h2 className="text-xl font-bold text-[#0f1b2d]">Mémoires récents</h2>
            <p className="text-gray-500 text-sm mt-0.5">Licence 3 · Master 2 — Institut des sciences et techniques de la communication</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500">Filière :</span>
            <div className="relative">
              <select
                value={filiere}
                onChange={(e) => setFiliere(e.target.value)}
                className="appearance-none bg-white border border-gray-200 text-sm text-gray-700 pl-3 pr-8 py-1.5 focus:outline-none focus:border-orange-400 cursor-pointer"
              >
                {["Tous", "Journalisme", "Production", "Pub & Mark", "Télécom", "AIN"].map((f) => (
                  <option key={f} value={f}>{f}</option>
                ))}
              </select>
              <svg className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Cards */}
      <div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mb-8">
          {memories.map((memory) => (
            <MemoryCard key={memory.id} memory={memory} />
          ))}
        </div>

        {/* Load more */}
        <div className="flex justify-center pb-6">
          <button className="px-6 py-3 bg-white border border-gray-200 text-gray-700 font-medium text-sm hover:bg-gray-50 hover:border-gray-300 transition-all shadow-sm">
            Charger plus de mémoires
          </button>
        </div>
      </div>
    </div>
  );
}
