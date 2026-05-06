"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Search, Bell, Plus, Home, Newspaper, Clapperboard, Megaphone,
  Radio, PenTool, BookOpen, Briefcase, Layers, ChevronDown, ChevronRight, X,
  Globe, Tv, FileText, Film, Video, Smartphone, MessageSquare, CalendarDays,
  Network, Wifi, Monitor, Palette, Play, Cpu,
} from "lucide-react";

type SubItem = { label: string; href: string; Icon: React.ComponentType<{ className?: string }> };

const memoiresSubCategories: Record<string, SubItem[]> = {
  journalisme: [
    { label: "Web",           href: "/journalisme/memoires/web",    Icon: Globe     },
    { label: "Télé",          href: "/journalisme/memoires/tele",   Icon: Tv        },
    { label: "Presse écrite", href: "/journalisme/memoires/presse", Icon: FileText  },
    { label: "Radio",         href: "/journalisme/memoires/radio",  Icon: Radio     },
  ],
  production: [
    { label: "Télé",          href: "/production/memoires/tele",          Icon: Tv    },
    { label: "Cinéma",        href: "/production/memoires/cinema",        Icon: Film  },
    { label: "Radio",         href: "/production/memoires/radio",         Icon: Radio },
    { label: "Documentaire",  href: "/production/memoires/documentaire",  Icon: Video },
  ],
  "pub-mark": [
    { label: "Publicité",     href: "/pub-mark/memoires/publicite",     Icon: Megaphone    },
    { label: "Digital",       href: "/pub-mark/memoires/digital",       Icon: Smartphone   },
    { label: "Communication", href: "/pub-mark/memoires/communication", Icon: MessageSquare},
    { label: "Événementiel",  href: "/pub-mark/memoires/evenementiel",  Icon: CalendarDays },
  ],
  telecom: [
    { label: "Réseaux",    href: "/telecom/memoires/reseaux",    Icon: Network    },
    { label: "Mobile",     href: "/telecom/memoires/mobile",     Icon: Smartphone },
    { label: "Internet",   href: "/telecom/memoires/internet",   Icon: Wifi       },
    { label: "Multimédia", href: "/telecom/memoires/multimedia", Icon: Monitor    },
  ],
  ain: [
    { label: "Design",     href: "/ain/memoires/design",     Icon: Palette },
    { label: "Animation",  href: "/ain/memoires/animation",  Icon: Play    },
    { label: "Multimédia", href: "/ain/memoires/multimedia", Icon: Monitor },
    { label: "Numérique",  href: "/ain/memoires/numerique",  Icon: Cpu     },
  ],
};

const filieres = [
  { label: "Journalisme", slug: "journalisme", icon: Newspaper },
  { label: "Production",  slug: "production",  icon: Clapperboard },
  { label: "Télécom",     slug: "telecom",     icon: Radio },
  { label: "Pub & Mark",  slug: "pub-mark",    icon: Megaphone },
  { label: "AIN",         slug: "ain",         icon: PenTool },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState<string | null>(null);
  const [openSub, setOpenSub] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState("");
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpen(null);
        setOpenSub(null);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const close = () => { setOpen(null); setOpenSub(null); };

  return (
    <header className="fixed top-0 left-0 right-0 h-16 bg-white border-b border-gray-100 z-40 flex items-center px-6 gap-5">

      {/* Logo */}
      <Link href="/" className="flex items-center gap-2.5 shrink-0">
        <div className="w-8 h-8 bg-orange-500 flex items-center justify-center">
          <Layers className="w-4 h-4 text-white" />
        </div>
        <span className="font-bold text-gray-900 text-base tracking-wide">Scival</span>
      </Link>

      <div className="w-px h-5 bg-gray-200 shrink-0" />

      {/* Navigation */}
      <nav ref={navRef} className="flex items-center gap-0.5 flex-1 justify-center">

        {/* Accueil */}
        <Link
          href="/"
          className={`flex items-center gap-1.5 px-3 py-2 text-sm font-medium transition-colors ${
            pathname === "/"
              ? "text-orange-500 bg-orange-50"
              : "text-gray-500 hover:text-gray-800 hover:bg-gray-50"
          }`}
        >
          <Home className="w-4 h-4" />
          Accueil
        </Link>

        {/* Filières */}
        {filieres.map(({ label, slug, icon: Icon }) => {
          const isActive = pathname.startsWith(`/${slug}`);
          const isOpen   = open === slug;
          const subs     = memoiresSubCategories[slug] ?? [];

          return (
            <div key={slug} className="relative">
              <button
                onClick={() => { setOpen(isOpen ? null : slug); setOpenSub(null); }}
                className={`flex items-center gap-1.5 px-3 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "text-orange-500 bg-orange-50"
                    : "text-gray-500 hover:text-gray-800 hover:bg-gray-50"
                }`}
              >
                <Icon className="w-4 h-4" />
                {label}
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
              </button>

              {isOpen && (
                <div className="absolute top-full left-0 mt-1.5 w-52 bg-white border border-gray-100 shadow-lg z-50">

                  {/* Mémoire avec sous-rubriques */}
                  <div className="relative">
                    <button
                      onClick={() => setOpenSub((v) => (v === slug ? null : slug))}
                      className={`w-full flex items-center gap-2.5 px-4 py-2.5 text-sm font-medium transition-colors ${
                        pathname.startsWith(`/${slug}/memoires`)
                          ? "bg-orange-500 text-white"
                          : "text-orange-500 hover:bg-gray-50"
                      }`}
                    >
                      <BookOpen className="w-4 h-4 shrink-0" />
                      Mémoire
                      <ChevronRight
                        className={`w-3.5 h-3.5 ml-auto transition-transform duration-200 ${
                          openSub === slug ? "rotate-90" : ""
                        }`}
                      />
                    </button>

                    {openSub === slug && (
                      <div className="absolute left-full top-0 w-48 bg-white border border-gray-100 shadow-lg z-50">
                        {subs.map(({ label: sub, href, Icon: SubIcon }) => (
                          <Link
                            key={href}
                            href={href}
                            onClick={close}
                            className={`flex items-center gap-2.5 px-4 py-2.5 text-sm font-medium transition-colors ${
                              pathname === href
                                ? "text-orange-500 bg-orange-50"
                                : "text-gray-500 hover:text-orange-500 hover:bg-orange-50"
                            }`}
                          >
                            <SubIcon className="w-4 h-4 shrink-0" />
                            {sub}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Pratiques professionnelles */}
                  <Link
                    href={`/${slug}/pratiques`}
                    onClick={close}
                    className={`flex items-center gap-2.5 px-4 py-2.5 text-sm font-medium transition-colors ${
                      pathname === `/${slug}/pratiques`
                        ? "bg-green-500 text-white"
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
      </nav>

      {/* Search */}
      <div className="flex items-center shrink-0">
        {searchOpen ? (
          <div className="relative flex items-center">
            <Search className="absolute left-3 w-4 h-4 text-gray-400 pointer-events-none" />
            <input
              autoFocus
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Rechercher une mémoire..."
              className="pl-9 pr-8 py-1.5 text-sm bg-gray-100 border border-transparent focus:outline-none focus:border-orange-400 focus:bg-white transition-all w-60 text-gray-700 placeholder:text-gray-400"
            />
            <button
              onClick={() => { setSearchOpen(false); setSearch(""); }}
              className="absolute right-2.5 text-gray-400 hover:text-gray-600"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        ) : (
          <button
            onClick={() => setSearchOpen(true)}
            className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-50 transition-colors"
          >
            <Search className="w-4.5 h-4.5" />
          </button>
        )}
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2 shrink-0">
        <button className="relative p-2 text-gray-500 hover:bg-gray-50 transition-colors">
          <Bell className="w-4.5 h-4.5" />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-orange-500 rounded-full" />
        </button>

        <button className="flex items-center gap-1.5 px-3 py-1.5 text-orange-500 text-sm font-medium border border-orange-500 hover:bg-orange-500 hover:text-white transition-colors">
          <Plus className="w-4 h-4" />
          Déposer
        </button>

        <div className="flex items-center gap-2 cursor-pointer pl-1">
          <div className="w-8 h-8 bg-orange-500 flex items-center justify-center text-white font-bold text-xs shrink-0">
            EK
          </div>
          <div className="leading-tight hidden lg:block">
            <p className="text-sm font-semibold text-gray-900">Eunice</p>
            <p className="text-xs text-gray-400">Connectée</p>
          </div>
        </div>
      </div>
    </header>
  );
}
