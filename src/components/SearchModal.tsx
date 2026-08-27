import React, { useState, useEffect } from 'react';
import { Chapter } from '../types';
import { Search, X, BookOpen, Clock, ArrowRight, Sparkles } from 'lucide-react';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  chapters: Chapter[];
  onSelectChapter: (id: number) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  chapters,
  onSelectChapter,
}) => {
  const [query, setQuery] = useState('');

  // Keyboard shortcut listener for ESC to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        // toggle handled externally or ensure open
      }
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const results = query.trim()
    ? chapters.filter((ch) => {
        const q = query.toLowerCase();
        return (
          ch.title.toLowerCase().includes(q) ||
          ch.numberFormatted.toLowerCase().includes(q) ||
          ch.teaser.toLowerCase().includes(q) ||
          ch.keyTakeaways.some((t) => t.toLowerCase().includes(q)) ||
          ch.sections.some((s) => s.paragraphs.some((p) => p.toLowerCase().includes(q)))
        );
      })
    : chapters.slice(0, 6); // default show first 6

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="w-full max-w-2xl bg-[#0A0F1E] border border-white/15 rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="p-4 border-b border-white/10 flex items-center space-x-3 bg-[#050811]">
          <Search className="w-5 h-5 text-[#FF007F] shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Pesquise por termo: lance embutido, ágio, imposto, caminhão, R$ 200 mil..."
            className="w-full bg-transparent text-sm text-white placeholder-white/40 focus:outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="text-xs text-white/40 hover:text-white px-1.5 py-0.5 rounded bg-white/5"
            >
              Limpar
            </button>
          )}
          <button
            onClick={onClose}
            className="p-1 rounded text-white/50 hover:text-white hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results List */}
        <div className="p-3 overflow-y-auto space-y-2 flex-1">
          <div className="text-[10px] uppercase font-mono text-white/40 px-2 py-1">
            {query.trim() ? `${results.length} resultados encontrados` : 'Sugestões de leitura'}
          </div>

          {results.length === 0 ? (
            <div className="text-center py-12 text-white/50 text-sm">
              Nenhum capítulo encontrado para "{query}".
            </div>
          ) : (
            results.map((ch) => (
              <div
                key={ch.id}
                onClick={() => {
                  onSelectChapter(ch.id);
                  onClose();
                }}
                className="p-3 rounded-lg bg-white/5 hover:bg-[#FF007F]/10 border border-white/5 hover:border-[#FF007F]/40 cursor-pointer transition-all flex items-center justify-between group"
              >
                <div className="flex items-center space-x-3">
                  <span className="font-mono text-xs text-[#FF6347] font-bold px-1.5 py-0.5 bg-white/5 rounded">
                    {ch.id < 10 ? `0${ch.id}` : ch.id}
                  </span>
                  <div>
                    <h4 className="text-sm font-semibold text-white group-hover:text-[#FF007F] transition-colors">
                      {ch.title}
                    </h4>
                    <p className="text-xs text-white/50 line-clamp-1">
                      {ch.teaser}
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-2 text-white/30 group-hover:text-[#FF007F]">
                  <span className="text-[10px] font-mono">{ch.readTimeMinutes} min</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            ))
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-3 bg-[#050811] border-t border-white/10 flex justify-between items-center text-[10px] font-mono text-white/40">
          <span>Pressione ESC para fechar</span>
          <span className="text-[#E0C9A6]">Alavancagem Visionária</span>
        </div>
      </div>
    </div>
  );
};
