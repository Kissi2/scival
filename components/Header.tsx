"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Search, Bell, Home, Newspaper, Clapperboard, Megaphone,
  Radio, PenTool, BookOpen, Briefcase, Layers, ChevronDown, ChevronRight, X,
  Globe, Tv, FileText, Film, Video, Smartphone, MessageSquare, CalendarDays,
  Network, Wifi, Monitor, Palette, Play, Cpu, Menu, LogIn, Eye, EyeOff,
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
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileFiliere, setMobileFiliere] = useState<string | null>(null);
  const [mobileSub, setMobileSub] = useState<string | null>(null);
  const [showLogin, setShowLogin] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({ username: "", password: "" });
  const [showInscription, setShowInscription] = useState(false);
  const [showRegPassword, setShowRegPassword] = useState(false);
  const [showRegConfirm, setShowRegConfirm] = useState(false);
  const [regForm, setRegForm] = useState({ nom: "", username: "", password: "", confirm: "" });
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

  useEffect(() => {
    setMobileOpen(false);
    setMobileFiliere(null);
    setMobileSub(null);
  }, [pathname]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const close = () => { setOpen(null); setOpenSub(null); };
  const closeMobile = () => {
    setMobileOpen(false);
    setMobileFiliere(null);
    setMobileSub(null);
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 h-16 bg-white border-b border-gray-100 z-40 flex items-center px-4 sm:px-6 gap-3 sm:gap-5">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <div className="w-8 h-8 bg-orange-500 flex items-center justify-center">
            <Layers className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-gray-900 text-base tracking-wide">Scival</span>
        </Link>

        <div className="w-px h-5 bg-gray-200 shrink-0 hidden md:block" />

        {/* Desktop Navigation */}
        <nav ref={navRef} className="hidden md:flex items-center gap-0.5 flex-1 justify-center">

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

        {/* Desktop: Search */}
        <div className="hidden md:flex items-center shrink-0">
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
              <Search className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Desktop: Actions */}
        <div className="hidden md:flex items-center gap-2 shrink-0">
          <button className="relative p-2 text-gray-500 hover:bg-gray-50 transition-colors">
            <Bell className="w-4 h-4" />
            <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-orange-500 rounded-full" />
          </button>

          <button
            onClick={() => setShowLogin(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold transition-colors"
          >
            <LogIn className="w-4 h-4" />
            Connexion
          </button>
        </div>

        {/* Mobile: right side actions */}
        <div className="flex md:hidden items-center gap-1 ml-auto">
          <button
            onClick={() => setSearchOpen(!searchOpen)}
            className="p-2 text-gray-500 hover:bg-gray-50 transition-colors"
          >
            <Search className="w-5 h-5" />
          </button>
          <button
            onClick={() => setMobileOpen(true)}
            className="p-2 text-gray-500 hover:bg-gray-50 transition-colors"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>

      </header>

      {/* Mobile: search bar below header */}
      {searchOpen && (
        <div className="fixed top-16 left-0 right-0 z-40 bg-white border-b border-gray-100 px-4 py-2.5 md:hidden shadow-sm">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            <input
              autoFocus
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Rechercher une mémoire..."
              className="w-full pl-9 pr-9 py-2 text-sm bg-gray-100 border border-transparent focus:outline-none focus:border-orange-400 focus:bg-white transition-all text-gray-700 placeholder:text-gray-400"
            />
            <button
              onClick={() => { setSearchOpen(false); setSearch(""); }}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Mobile: full menu drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/40" onClick={closeMobile} />

          {/* Drawer */}
          <div className="absolute top-0 left-0 h-full w-72 bg-white flex flex-col shadow-xl">

            {/* Drawer header */}
            <div className="flex items-center justify-between px-5 h-16 border-b border-gray-100 shrink-0">
              <Link href="/" className="flex items-center gap-2.5" onClick={closeMobile}>
                <div className="w-8 h-8 bg-orange-500 flex items-center justify-center">
                  <Layers className="w-4 h-4 text-white" />
                </div>
                <span className="font-bold text-gray-900 text-base tracking-wide">Scival</span>
              </Link>
              <button onClick={closeMobile} className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-50 transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable nav */}
            <div className="flex-1 overflow-y-auto px-3 py-4">

              <Link
                href="/"
                onClick={closeMobile}
                className={`flex items-center gap-3 px-4 py-2.5 text-sm font-medium transition-colors mb-1 ${
                  pathname === "/" ? "bg-orange-500 text-white" : "text-gray-600 hover:bg-gray-50 hover:text-gray-800"
                }`}
              >
                <Home className="w-5 h-5" />
                Accueil
              </Link>

              <p className="text-gray-400 text-[10px] font-semibold uppercase tracking-widest px-4 mt-5 mb-2">
                Filières
              </p>

              <div className="space-y-0.5">
                {filieres.map(({ label, slug, icon: Icon }) => {
                  const isFilierActive = pathname.startsWith(`/${slug}`);
                  const isOpen = mobileFiliere === slug;
                  const subs = memoiresSubCategories[slug] ?? [];
                  const isSubOpen = mobileSub === slug;

                  return (
                    <div key={slug}>
                      <button
                        onClick={() => setMobileFiliere(isOpen ? null : slug)}
                        className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm font-medium transition-colors ${
                          isFilierActive && !isOpen
                            ? "bg-orange-50 text-orange-600"
                            : isOpen
                            ? "bg-gray-50 text-gray-800"
                            : "text-gray-500 hover:bg-gray-50 hover:text-gray-700"
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                        <span className="flex-1 text-left">{label}</span>
                        <ChevronDown className={`w-4 h-4 shrink-0 text-gray-400 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
                      </button>

                      {isOpen && (
                        <div className="mt-0.5 mb-1 ml-3 space-y-0.5">

                          {/* Mémoires avec sous-catégories */}
                          <div>
                            <button
                              onClick={() => setMobileSub(isSubOpen ? null : slug)}
                              className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm font-medium transition-colors ${
                                pathname.startsWith(`/${slug}/memoires`)
                                  ? isSubOpen ? "text-orange-500" : "bg-orange-500 text-white"
                                  : "text-orange-500 hover:bg-gray-50"
                              }`}
                            >
                              <BookOpen className="w-4 h-4 shrink-0" />
                              <span className="flex-1 text-left">Mémoire</span>
                              <ChevronDown className={`w-3.5 h-3.5 shrink-0 transition-transform duration-200 ${isSubOpen ? "rotate-180" : ""}`} />
                            </button>

                            {isSubOpen && (
                              <div className="mt-0.5 ml-3 space-y-0.5">
                                {subs.map(({ label: sub, href, Icon: SubIcon }) => (
                                  <Link
                                    key={href}
                                    href={href}
                                    onClick={closeMobile}
                                    className={`flex items-center gap-2.5 px-4 py-2 text-xs font-medium transition-colors ${
                                      pathname === href
                                        ? "bg-orange-500 text-white"
                                        : "text-gray-500 hover:bg-gray-50 hover:text-gray-700"
                                    }`}
                                  >
                                    <SubIcon className="w-3.5 h-3.5 shrink-0" />
                                    {sub}
                                  </Link>
                                ))}
                              </div>
                            )}
                          </div>

                          {/* Pratiques professionnelles */}
                          <Link
                            href={`/${slug}/pratiques`}
                            onClick={closeMobile}
                            className={`flex items-center gap-3 px-4 py-2.5 text-sm font-medium transition-colors ${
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
              </div>
            </div>

            {/* Drawer footer */}
            <div className="px-4 py-3 border-t border-gray-100 shrink-0">
              <button
                onClick={() => { closeMobile(); setShowLogin(true); }}
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold transition-colors"
              >
                <LogIn className="w-4 h-4" />
                Connexion
              </button>
            </div>
          </div>
        </div>
      )}
      {/* Modale connexion */}
      {showLogin && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="bg-white w-full max-w-sm mx-4 shadow-xl">

            {/* Header modale */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <div>
                <h2 className="text-[#0f1b2d] font-bold text-base">Connexion</h2>
                <p className="text-gray-400 text-xs mt-0.5">Accédez à votre espace Scival</p>
              </div>
              <button
                onClick={() => setShowLogin(false)}
                className="text-gray-300 hover:text-gray-600 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Formulaire */}
            <form className="px-6 py-5 space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                  Nom d&apos;utilisateur
                </label>
                <input
                  type="text"
                  value={form.username}
                  onChange={(e) => setForm((f) => ({ ...f, username: e.target.value }))}
                  placeholder="Votre identifiant"
                  className="w-full border border-gray-200 px-3 py-2.5 text-sm text-gray-800 placeholder-gray-300 focus:outline-none focus:border-orange-400 transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                  Mot de passe
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={form.password}
                    onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
                    placeholder="••••••••"
                    className="w-full border border-gray-200 px-3 py-2.5 pr-10 text-sm text-gray-800 placeholder-gray-300 focus:outline-none focus:border-orange-400 transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-300 hover:text-gray-500 transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold text-sm py-2.5 transition-colors"
              >
                Se connecter
              </button>
            </form>

            {/* Lien inscription */}
            <div className="px-6 pb-5 text-center">
              <p className="text-xs text-gray-400">
                Pas encore de compte ?{" "}
                <button
                  type="button"
                  onClick={() => { setShowLogin(false); setShowInscription(true); }}
                  className="text-orange-500 hover:text-orange-600 font-semibold transition-colors"
                >
                  S&apos;inscrire
                </button>
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Modale inscription */}
      {showInscription && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="bg-white w-full max-w-sm mx-4 shadow-xl">

            {/* Header modale */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <div>
                <h2 className="text-[#0f1b2d] font-bold text-base">Créer un compte</h2>
                <p className="text-gray-400 text-xs mt-0.5">Rejoignez la plateforme Scival</p>
              </div>
              <button
                onClick={() => setShowInscription(false)}
                className="text-gray-300 hover:text-gray-600 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Formulaire */}
            <form className="px-6 py-5 space-y-4" onSubmit={(e) => e.preventDefault()}>

              {/* Nom complet */}
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                  Nom complet
                </label>
                <input
                  type="text"
                  value={regForm.nom}
                  onChange={(e) => setRegForm((f) => ({ ...f, nom: e.target.value }))}
                  placeholder="Ex : Kouassi Aya"
                  className="w-full border border-gray-200 px-3 py-2.5 text-sm text-gray-800 placeholder-gray-300 focus:outline-none focus:border-orange-400 transition-colors"
                />
              </div>

              {/* Nom d'utilisateur */}
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                  Nom d&apos;utilisateur
                </label>
                <input
                  type="text"
                  value={regForm.username}
                  onChange={(e) => setRegForm((f) => ({ ...f, username: e.target.value }))}
                  placeholder="Ex : kouassi_aya"
                  className="w-full border border-gray-200 px-3 py-2.5 text-sm text-gray-800 placeholder-gray-300 focus:outline-none focus:border-orange-400 transition-colors"
                />
              </div>

              {/* Mot de passe */}
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                  Mot de passe
                </label>
                <div className="relative">
                  <input
                    type={showRegPassword ? "text" : "password"}
                    value={regForm.password}
                    onChange={(e) => setRegForm((f) => ({ ...f, password: e.target.value }))}
                    placeholder="••••••••"
                    className="w-full border border-gray-200 px-3 py-2.5 pr-10 text-sm text-gray-800 placeholder-gray-300 focus:outline-none focus:border-orange-400 transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowRegPassword((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-300 hover:text-gray-500 transition-colors"
                  >
                    {showRegPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Confirmer mot de passe */}
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                  Confirmer le mot de passe
                </label>
                <div className="relative">
                  <input
                    type={showRegConfirm ? "text" : "password"}
                    value={regForm.confirm}
                    onChange={(e) => setRegForm((f) => ({ ...f, confirm: e.target.value }))}
                    placeholder="••••••••"
                    className={`w-full border px-3 py-2.5 pr-10 text-sm text-gray-800 placeholder-gray-300 focus:outline-none transition-colors ${
                      regForm.confirm && regForm.confirm !== regForm.password
                        ? "border-red-300 focus:border-red-400"
                        : "border-gray-200 focus:border-orange-400"
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowRegConfirm((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-300 hover:text-gray-500 transition-colors"
                  >
                    {showRegConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {regForm.confirm && regForm.confirm !== regForm.password && (
                  <p className="text-red-400 text-xs mt-1">Les mots de passe ne correspondent pas</p>
                )}
              </div>

              <button
                type="submit"
                className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold text-sm py-2.5 transition-colors"
              >
                Créer mon compte
              </button>
            </form>

            {/* Lien connexion */}
            <div className="px-6 pb-5 text-center">
              <p className="text-xs text-gray-400">
                Déjà un compte ?{" "}
                <button
                  type="button"
                  onClick={() => { setShowInscription(false); setShowLogin(true); }}
                  className="text-orange-500 hover:text-orange-600 font-semibold transition-colors"
                >
                  Se connecter
                </button>
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
