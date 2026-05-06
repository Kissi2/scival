import Link from "next/link";
import { Eye, Download, FileText, ChevronRight } from "lucide-react";

export type Memory = {
  id: number;
  title: string;
  author: string;
  date: string;
  excerpt: string;
  category: string;
  categoryColor: string;
  university: string;
  pages: number;
  downloads: number;
  views: number;
  featured?: boolean;
};

export default function MemoryCard({ memory }: { memory: Memory }) {
  return (
    <div className="group bg-white rounded-none border border-gray-200 transition-all duration-300 flex flex-col">

      <div className="p-5 flex flex-col flex-1">
        {/* Category badge */}
        <div className="flex items-center gap-2 mb-3">
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-gray-100 text-gray-600">
            {memory.category}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-[#0f1b2d] font-bold text-base leading-snug mb-2 group-hover:text-orange-500 transition-colors line-clamp-2">
          {memory.title}
        </h3>

        {/* Excerpt */}
        <p className="text-gray-500 text-sm leading-relaxed line-clamp-3 flex-1 mb-4">
          {memory.excerpt}
        </p>

        {/* Author + University */}
        <div className="flex items-center gap-2 mb-4">
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#0f1b2d] to-[#1a3a5c] flex items-center justify-center text-white text-xs font-bold">
            {memory.author.charAt(0)}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium text-gray-700 truncate">{memory.author}</p>
            <p className="text-xs text-gray-400 truncate">{memory.university}</p>
          </div>
          <span className="ml-auto text-xs text-gray-400 whitespace-nowrap">{memory.date}</span>
        </div>

        {/* Stats */}
        <div className="flex items-center gap-4 pt-3 border-t border-gray-100">
          <span className="flex items-center gap-1 text-xs text-gray-400">
            <Eye className="w-3.5 h-3.5" />
            {memory.views.toLocaleString("en-US")}
          </span>
          <span className="flex items-center gap-1 text-xs text-gray-400">
            <Download className="w-3.5 h-3.5" />
            {memory.downloads.toLocaleString("en-US")}
          </span>
          <span className="flex items-center gap-1 text-xs text-gray-400">
            <FileText className="w-3.5 h-3.5" />
            {memory.pages} pages
          </span>

          <Link
            href={`/memoires/${memory.id}`}
            className="ml-auto flex items-center gap-1 text-xs font-semibold text-green-600 hover:text-green-700 transition-colors group/link"
          >
            Lire
            <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
