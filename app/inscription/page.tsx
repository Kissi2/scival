"use client";

import { useState } from "react";
import Link from "next/link";
import { Layers, Eye, EyeOff, User, UserCircle, Lock } from "lucide-react";

export default function InscriptionPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [form, setForm] = useState({
    nom: "",
    username: "",
    password: "",
    confirm: "",
  });

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">

        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-12 h-12 bg-orange-500 flex items-center justify-center shadow-lg shadow-orange-100 mb-3">
            <Layers className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-[#0f1b2d] font-bold text-xl tracking-wide">Scival</h1>
          <p className="text-gray-400 text-xs mt-1 text-center">
            Institut des sciences et techniques de la communication
          </p>
        </div>

        {/* Carte */}
        <div className="bg-white border border-gray-200 shadow-sm">

          {/* En-tête */}
          <div className="px-8 pt-7 pb-5 border-b border-gray-100">
            <h2 className="text-[#0f1b2d] font-bold text-lg">Créer un compte</h2>
            <p className="text-gray-400 text-xs mt-1">
              Rejoignez la plateforme et accédez aux mémoires académiques
            </p>
          </div>

          {/* Formulaire */}
          <form className="px-8 py-6 space-y-5" onSubmit={(e) => e.preventDefault()}>

            {/* Nom complet */}
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                Nom complet
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300 pointer-events-none" />
                <input
                  type="text"
                  value={form.nom}
                  onChange={set("nom")}
                  placeholder="Ex : Kouassi Aya"
                  className="w-full border border-gray-200 pl-9 pr-3 py-2.5 text-sm text-gray-800 placeholder-gray-300 focus:outline-none focus:border-orange-400 transition-colors"
                />
              </div>
            </div>

            {/* Nom d'utilisateur */}
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                Nom d&apos;utilisateur
              </label>
              <div className="relative">
                <UserCircle className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300 pointer-events-none" />
                <input
                  type="text"
                  value={form.username}
                  onChange={set("username")}
                  placeholder="Ex : kouassi_aya"
                  className="w-full border border-gray-200 pl-9 pr-3 py-2.5 text-sm text-gray-800 placeholder-gray-300 focus:outline-none focus:border-orange-400 transition-colors"
                />
              </div>
            </div>

            {/* Mot de passe */}
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                Mot de passe
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300 pointer-events-none" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={form.password}
                  onChange={set("password")}
                  placeholder="••••••••"
                  className="w-full border border-gray-200 pl-9 pr-10 py-2.5 text-sm text-gray-800 placeholder-gray-300 focus:outline-none focus:border-orange-400 transition-colors"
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

            {/* Confirmer mot de passe */}
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                Confirmer le mot de passe
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300 pointer-events-none" />
                <input
                  type={showConfirm ? "text" : "password"}
                  value={form.confirm}
                  onChange={set("confirm")}
                  placeholder="••••••••"
                  className={`w-full border pl-9 pr-10 py-2.5 text-sm text-gray-800 placeholder-gray-300 focus:outline-none transition-colors ${
                    form.confirm && form.confirm !== form.password
                      ? "border-red-300 focus:border-red-400"
                      : "border-gray-200 focus:border-orange-400"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-300 hover:text-gray-500 transition-colors"
                >
                  {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {form.confirm && form.confirm !== form.password && (
                <p className="text-red-400 text-xs mt-1">Les mots de passe ne correspondent pas</p>
              )}
            </div>

            {/* Bouton */}
            <button
              type="submit"
              className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold text-sm py-3 transition-colors mt-1 shadow-sm shadow-orange-100"
            >
              Créer mon compte
            </button>
          </form>

          {/* Lien connexion */}
          <div className="px-8 pb-6 text-center">
            <p className="text-xs text-gray-400">
              Déjà un compte ?{" "}
              <Link
                href="/"
                className="text-orange-500 hover:text-orange-600 font-semibold transition-colors"
              >
                Se connecter
              </Link>
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
