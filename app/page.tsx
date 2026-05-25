"use client";

import { useState } from "react";
import MemoryCard from "@/components/MemoryCard";
import Carrousel from "@/components/Carrousel";
import { memories } from "@/lib/memories";
const images = [
  "/assets/projet1.jpeg",
  "/assets/projet2.jpeg",
  "/assets/projet3.jpeg",
  "/assets/projet4.jpeg",
  "/assets/projet5.jpeg",
];

export default function Home() {
  const [filiere, setFiliere] = useState("Tous");

  return (
    <div className="px-6 lg:px-8 pt-6 lg:pt-8">
      <div>
        {/* Messages animés */}
        {/*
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
        </div>*/}

        {/* Carrousel */}
        <div className="mb-8 -mx-6 lg:-mx-8">
          <Carrousel images={images} />
        </div>

        {/* Hero section */}
        { /*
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
        */}



        {/* Filters */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
          <div>
            <h2 className="text-xl font-bold text-[#0f1b2d]">Travaux récents</h2>
            {/* <p className="text-gray-500 text-sm mt-0.5">Licence 3 · Master 2 — Institut des sciences et techniques de la communication</p>*/}
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500">Type de document :</span>
            <div className="relative">
              <select
                value={filiere}
                onChange={(e) => setFiliere(e.target.value)}
                className="appearance-none bg-white border border-gray-200 text-sm text-gray-700 pl-3 pr-8 py-1.5 focus:outline-none focus:border-orange-400 cursor-pointer"
              >
                {["Tous", "Memoire", "Pratiques Professionnelles"].map((f) => (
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
