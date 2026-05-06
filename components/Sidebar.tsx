"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  Home,
  Newspaper,
  Clapperboard,
  Megaphone,
  Radio,
  PenTool,
  ChevronDown,
  BookOpen,
  Briefcase,
  Layers,
  LogOut,
  Globe,
  Tv,
  Film,
  Video,
  Smartphone,
  MessageSquare,
  CalendarDays,
  Network,
  Wifi,
  Monitor,
  Palette,
  Play,
  Cpu,
} from "lucide-react";

const filieres = [
  { label: "Journalisme", slug: "journalisme", icon: <Newspaper className="w-5 h-5" /> },
  { label: "Production", slug: "production", icon: <Clapperboard className="w-5 h-5" /> },
  { label: "Télécom", slug: "telecom", icon: <Radio className="w-5 h-5" /> },
  { label: "Pub & Mark", slug: "pub-mark", icon: <Megaphone className="w-5 h-5" /> },
  { label: "AIN", slug: "ain", icon: <PenTool className="w-5 h-5" /> },
];

const memoiresSubCategories: Record<string, { label: string; slug: string; icon: React.ReactNode }[]> = {
  journalisme: [
    { label: "Web", slug: "web", icon: <Globe className="w-3.5 h-3.5" /> },
    { label: "Télé", slug: "tele", icon: <Tv className="w-3.5 h-3.5" /> },
    { label: "Presse écrite", slug: "presse", icon: <Newspaper className="w-3.5 h-3.5" /> },
    { label: "Radio", slug: "radio", icon: <Radio className="w-3.5 h-3.5" /> },
  ],
  production: [
    { label: "Télé", slug: "tele", icon: <Tv className="w-3.5 h-3.5" /> },
    { label: "Cinéma", slug: "cinema", icon: <Film className="w-3.5 h-3.5" /> },
    { label: "Radio", slug: "radio", icon: <Radio className="w-3.5 h-3.5" /> },
    { label: "Documentaire", slug: "documentaire", icon: <Video className="w-3.5 h-3.5" /> },
  ],
  "pub-mark": [
    { label: "Publicité", slug: "publicite", icon: <Megaphone className="w-3.5 h-3.5" /> },
    { label: "Digital", slug: "digital", icon: <Smartphone className="w-3.5 h-3.5" /> },
    { label: "Communication", slug: "communication", icon: <MessageSquare className="w-3.5 h-3.5" /> },
    { label: "Événementiel", slug: "evenementiel", icon: <CalendarDays className="w-3.5 h-3.5" /> },
  ],
  telecom: [
    { label: "Réseaux", slug: "reseaux", icon: <Network className="w-3.5 h-3.5" /> },
    { label: "Mobile", slug: "mobile", icon: <Smartphone className="w-3.5 h-3.5" /> },
    { label: "Internet", slug: "internet", icon: <Wifi className="w-3.5 h-3.5" /> },
    { label: "Multimédia", slug: "multimedia", icon: <Monitor className="w-3.5 h-3.5" /> },
  ],
  ain: [
    { label: "Design", slug: "design", icon: <Palette className="w-3.5 h-3.5" /> },
    { label: "Animation", slug: "animation", icon: <Play className="w-3.5 h-3.5" /> },
    { label: "Multimédia", slug: "multimedia", icon: <Monitor className="w-3.5 h-3.5" /> },
    { label: "Numérique", slug: "numerique", icon: <Cpu className="w-3.5 h-3.5" /> },
  ],
};

export default function Sidebar() {
  const pathname = usePathname();
  const [openFiliere, setOpenFiliere] = useState<string | null>(
    filieres.find((f) => pathname.startsWith(`/${f.slug}`))?.slug ?? null
  );
  const [openMemoires, setOpenMemoires] = useState<string | null>(
    pathname.includes("/memoires") ? filieres.find((f) => pathname.startsWith(`/${f.slug}`))?.slug ?? null : null
  );

  const toggleFiliere = (slug: string) =>
    setOpenFiliere((prev) => (prev === slug ? null : slug));

  const toggleMemoires = (slug: string) =>
    setOpenMemoires((prev) => (prev === slug ? null : slug));

  return (
    <aside className="fixed left-0 top-0 h-full w-64 bg-white flex flex-col z-40 border-r border-gray-100">
      {/* Logo */}
      <div className="flex items-center gap-3 px-5 py-3.5 border-b border-gray-200 h-16">
        <div className="w-9 h-9 rounded-none bg-orange-500 flex items-center justify-center shadow-md shadow-orange-200">
          <Layers className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="text-gray-900 font-bold text-base tracking-wide">Scival</h1>
          <p className="text-gray-400 text-xs">Institut des sciences et techniques de la communication</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 overflow-y-auto">

        {/* Accueil */}
        <Link
          href="/"
          className={`flex items-center gap-3 px-4 py-2.5 rounded-none text-sm font-medium transition-all duration-150 mb-1 ${
            pathname === "/"
              ? "bg-orange-500 text-white shadow-md shadow-orange-200"
              : "text-gray-500 hover:bg-gray-50 hover:text-gray-700"
          }`}
        >
          <Home className="w-5 h-5 flex-shrink-0" />
          Accueil
        </Link>

        {/* Séparateur filières */}
        <p className="text-gray-400 text-[10px] font-semibold uppercase tracking-widest px-4 mt-5 mb-2">Filières</p>

        {/* Filières */}
        <div className="space-y-0.5">
          {filieres.map((filiere) => {
            const isOpen = openFiliere === filiere.slug;
            const isFilierActive = pathname.startsWith(`/${filiere.slug}`);
            const subCategories = memoiresSubCategories[filiere.slug] ?? [];
            const isMemoiresOpen = openMemoires === filiere.slug;

            return (
              <div key={filiere.slug}>
                <button
                  onClick={() => toggleFiliere(filiere.slug)}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-none text-sm font-medium transition-all duration-150 ${
                    isFilierActive && !isOpen
                      ? "bg-orange-50 text-orange-600"
                      : isOpen
                      ? "bg-gray-50 text-gray-800"
                      : "text-gray-500 hover:bg-gray-50 hover:text-gray-700"
                  }`}
                >
                  <span className="shrink-0">{filiere.icon}</span>
                  <span className="flex-1 text-left">{filiere.label}</span>
                  <ChevronDown
                    className={`w-4 h-4 shrink-0 text-gray-400 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                  />
                </button>

                {/* Sous-items */}
                {isOpen && (
                  <div className="mt-0.5 mb-1 ml-3 space-y-0.5">

                    {/* Mémoire — avec sous-rubriques */}
                    <div>
                      <button
                        onClick={() => toggleMemoires(filiere.slug)}
                        className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-none text-sm font-medium transition-all duration-150 ${
                          pathname.startsWith(`/${filiere.slug}/memoires`)
                            ? isMemoiresOpen
                              ? "text-orange-500"
                              : "bg-orange-500 text-white shadow-sm"
                            : "text-orange-500 hover:bg-gray-50"
                        }`}
                      >
                        <BookOpen className="w-4 h-4 shrink-0" />
                        <span className="flex-1 text-left">Mémoire</span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 shrink-0 transition-transform duration-200 ${isMemoiresOpen ? "rotate-180" : ""}`}
                        />
                      </button>

                      {/* Sous-rubriques mémoires */}
                      {isMemoiresOpen && (
                        <div className="mt-0.5 ml-3 space-y-0.5">
                          {subCategories.map((sub) => {
                            const href = `/${filiere.slug}/memoires/${sub.slug}`;
                            const isActive = pathname === href;
                            return (
                              <Link
                                key={sub.slug}
                                href={href}
                                className={`flex items-center gap-2.5 px-4 py-2 rounded-none text-xs font-medium transition-all duration-150 ${
                                  isActive
                                    ? "bg-orange-500 text-white shadow-sm"
                                    : "text-gray-500 hover:bg-gray-50 hover:text-gray-700"
                                }`}
                              >
                                <span className="shrink-0 text-gray-400">{sub.icon}</span>
                                {sub.label}
                              </Link>
                            );
                          })}
                        </div>
                      )}
                    </div>

                    {/* Pratiques professionnelles */}
                    <Link
                      href={`/${filiere.slug}/pratiques`}
                      className={`flex items-center gap-3 px-4 py-2.5 rounded-none text-sm font-medium transition-all duration-150 ${
                        pathname === `/${filiere.slug}/pratiques`
                          ? "bg-green-500 text-white shadow-sm"
                          : "text-green-600 hover:bg-gray-50"
                      }`}
                    >
                      <Briefcase className="w-4 h-4 shrink-0" />
                      Pratiques professionnelles
                    </Link>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </nav>

      {/* Footer utilisateur */}
      <div className="px-4 py-3 border-t border-gray-100 flex items-center gap-3">
        <div className="w-9 h-9 bg-orange-500 flex items-center justify-center text-white font-bold text-xs shrink-0">
          EK
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-gray-900 text-sm font-semibold truncate">Eunice</p>
          <p className="text-gray-400 text-xs truncate">Connecté</p>
        </div>
        <button className="text-gray-300 hover:text-red-500 transition-colors shrink-0" title="Déconnexion">
          <LogOut className="w-4 h-4" />
        </button>
      </div>
    </aside>
  );
}
