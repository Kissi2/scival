"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import { Eye, Download, FileText, ArrowLeft, BookOpen, X, ZoomIn } from "lucide-react";
import { memories } from "@/lib/memories";

export default function MemoirePage() {
  const { id } = useParams();
  const router = useRouter();
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const memory = memories.find((m) => m.id === Number(id));

  if (!memory) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <p className="text-gray-500 text-sm">Mémoire introuvable.</p>
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-sm text-orange-500 hover:text-orange-600 font-medium"
        >
          <ArrowLeft className="w-4 h-4" />
          Retour
        </button>
      </div>
    );
  }

  const initials = memory.author
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  const classe = memory.university.split("—")[1]?.trim() ?? memory.university;
  const institution = memory.university.split("—")[0]?.trim();

  return (
    <div className="px-6 lg:px-8 pt-6 lg:pt-8 pb-10">
      {/* Bouton retour + Voir tout */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700 font-medium transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Retour aux mémoires
        </button>
        <button
          onClick={() => router.push("/memoires")}
          className="text-sm font-semibold text-orange-500 hover:text-orange-600 transition-colors"
        >
          Voir tout
        </button>
      </div>

      {/* Layout deux colonnes */}
      <div className="flex flex-col lg:flex-row gap-8 items-stretch">

        {/* ── Colonne gauche : photo + infos ── */}
        <div className="w-full lg:w-72 shrink-0 bg-white border border-gray-200 p-6 flex flex-col items-center gap-5">

          {/* Photo */}
          <div
            className="w-full relative bg-gray-50 flex items-center justify-center overflow-hidden cursor-pointer group"
            style={{ minHeight: 220 }}
            onClick={() => memory.photo && setLightboxOpen(true)}
          >
            {memory.photo ? (
              <>
                <Image
                  src={memory.photo}
                  alt={memory.author}
                  width={260}
                  height={220}
                  className="w-full h-auto object-contain transition-transform duration-200 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-200 flex items-center justify-center">
                  <ZoomIn className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200 drop-shadow-lg" />
                </div>
              </>
            ) : (
              <div className="w-full h-56 flex items-center justify-center bg-gradient-to-br from-[#0f1b2d] to-[#1a3a5c]">
                <span className="text-white text-5xl font-bold">{initials}</span>
              </div>
            )}
          </div>

          {/* Nom */}
          <div className="w-full text-center">
            <p className="text-[#0f1b2d] font-bold text-lg leading-tight">{memory.author}</p>
            <p className="text-gray-400 text-xs mt-0.5">{memory.date}</p>
          </div>

          {/* Classe */}
          <div className="w-full border-t border-gray-100 pt-4 space-y-2">
            <div className="flex items-start gap-2">
              <BookOpen className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
              <div>
                <p className="text-[10px] text-gray-400 uppercase tracking-widest font-semibold">Classe</p>
                <p className="text-sm text-gray-700 font-medium">{classe}</p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <FileText className="w-4 h-4 text-gray-400 shrink-0 mt-0.5" />
              <div>
                <p className="text-[10px] text-gray-400 uppercase tracking-widest font-semibold">Institution</p>
                <p className="text-xs text-gray-500 leading-snug">{institution}</p>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="w-full border-t border-gray-100 pt-4 grid grid-cols-3 gap-2 text-center">
            <div>
              <p className="text-[#0f1b2d] font-bold text-base">{memory.views.toLocaleString("fr-FR")}</p>
              <p className="text-[10px] text-gray-400 uppercase tracking-wide">Vues</p>
            </div>
            <div>
              <p className="text-[#0f1b2d] font-bold text-base">{memory.downloads.toLocaleString("fr-FR")}</p>
              <p className="text-[10px] text-gray-400 uppercase tracking-wide">Téléch.</p>
            </div>
            <div>
              <p className="text-[#0f1b2d] font-bold text-base">{memory.pages}</p>
              <p className="text-[10px] text-gray-400 uppercase tracking-wide">Pages</p>
            </div>
          </div>
        </div>

        {/* ── Colonne droite : introduction + télécharger ── */}
        <div className="flex-1 bg-white border border-gray-200 p-6 lg:p-8 flex flex-col">

          {/* Badge catégorie */}
          <div className="flex items-center gap-2 mb-4">
            <span className={`text-xs font-semibold px-3 py-1 rounded-full text-white ${memory.categoryColor}`}>
              {memory.category}
            </span>
            <span className="text-xs text-gray-400">{memory.date}</span>
          </div>

          {/* Titre */}
          <h1 className="text-[#0f1b2d] font-bold text-xl lg:text-2xl leading-snug mb-6">
            {memory.title}
          </h1>

          {/* Introduction */}
          <div className="flex-1">
            <p className="text-[10px] text-gray-400 uppercase tracking-widest font-semibold mb-4">Introduction</p>
            <div className="space-y-4">
              {(memory.introduction ?? memory.excerpt).split("\n\n").map((para, i) => (
                <p key={i} className="text-gray-600 text-sm leading-relaxed">
                  {para}
                </p>
              ))}
            </div>
          </div>

          {/* Bouton télécharger */}
          <div className="mt-8 pt-6 border-t border-gray-100 flex justify-center">
            <button className="flex items-center gap-2 px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white font-semibold text-sm transition-colors shadow-md shadow-orange-100">
              <Download className="w-4 h-4" />
              Télécharger le document
            </button>
          </div>
        </div>

      </div>
      {/* Lightbox */}
      {lightboxOpen && memory.photo && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            className="absolute top-4 right-4 text-white bg-black/50 hover:bg-black/70 rounded-full p-2 transition-colors"
            onClick={() => setLightboxOpen(false)}
          >
            <X className="w-6 h-6" />
          </button>
          <div
            className="relative max-w-sm max-h-[70vh] w-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={memory.photo}
              alt={memory.author}
              width={900}
              height={700}
              className="w-full h-auto object-contain rounded-lg shadow-2xl"
            />
          </div>
        </div>
      )}
    </div>
  );
}
