import Link from "next/link";
import { Tv, Film, Radio, Video, ChevronRight } from "lucide-react";

const categories = [
  {
    slug: "tele",
    label: "Production Télévision",
    icon: Tv,
    description: "Régie TV, réalisation, formats et production pour les chaînes ivoiriennes.",
    count: 6,
  },
  {
    slug: "cinema",
    label: "Cinéma",
    icon: Film,
    description: "Industrie cinématographique, production de films et distribution en CI.",
    count: 6,
  },
  {
    slug: "radio",
    label: "Production Radio",
    icon: Radio,
    description: "Production sonore, habillage antenne et formats radiophoniques.",
    count: 6,
  },
  {
    slug: "documentaire",
    label: "Documentaire",
    icon: Video,
    description: "Documentaire social, nature, historique et webdocumentaire interactif.",
    count: 6,
  },
];

export default function ProductionMemoires() {
  return (
    <div className="p-6 lg:p-8">
      <div className="mb-8 bg-white border border-gray-200 p-8">
        <p className="text-purple-500 text-xs font-bold uppercase tracking-widest mb-2">Production</p>
        <h2 className="text-2xl font-bold mb-3 leading-tight max-w-xl text-gray-900">Mémoires</h2>
        <p className="text-gray-500 max-w-2xl text-sm leading-relaxed">
          Consultez les mémoires de fin d&apos;études des étudiants de la filière Production — Licence 3 &amp; Master 2.
        </p>
      </div>

      <div>
        <div className="mb-6">
          <h2 className="text-xl font-bold text-[#0f1b2d]">Spécialités</h2>
          <p className="text-gray-500 text-sm mt-0.5">Choisissez une spécialité pour consulter les mémoires</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <Link
                key={cat.slug}
                href={`/production/memoires/${cat.slug}`}
                className="group bg-white border border-gray-200 p-6 hover:border-purple-200 hover:shadow-sm transition-all"
              >
                <div className="w-10 h-10 bg-purple-50 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-purple-500" />
                </div>
                <h3 className="font-bold text-gray-900 text-sm mb-1 group-hover:text-purple-500 transition-colors">{cat.label}</h3>
                <p className="text-gray-500 text-xs leading-relaxed mb-3">{cat.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-400">{cat.count} mémoires</span>
                  <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-purple-400 transition-colors" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
