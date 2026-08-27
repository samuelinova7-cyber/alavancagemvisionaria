import React, { useState } from 'react';
import { Chapter, CategoryId } from '../types';
import { categoryDefinitions } from '../data/categoryData';
import { Search, BookOpen, Clock, CheckCircle2, Bookmark, ArrowRight, Sparkles, Filter } from 'lucide-react';

interface ChapterIndexViewProps {
  chapters: Chapter[];
  onSelectChapter: (id: number) => void;
  completedIds: number[];
  bookmarkedIds: number[];
}

export const ChapterIndexView: React.FC<ChapterIndexViewProps> = ({
  chapters,
  onSelectChapter,
  completedIds,
  bookmarkedIds,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>('all');
  const [filterMode, setFilterMode] = useState<'all' | 'completed' | 'bookmarked' | 'unread'>('all');

  const filteredChapters = chapters.filter((chapter) => {
    // Category match
    if (selectedCategory !== 'all' && chapter.category !== selectedCategory) {
      return false;
    }

    // Filter mode match
    if (filterMode === 'completed' && !completedIds.includes(chapter.id)) return false;
    if (filterMode === 'bookmarked' && !bookmarkedIds.includes(chapter.id)) return false;
    if (filterMode === 'unread' && completedIds.includes(chapter.id)) return false;

    // Search query match
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchTitle = chapter.title.toLowerCase().includes(q);
      const matchNumber = chapter.numberFormatted.toLowerCase().includes(q);
      const matchTeaser = chapter.teaser.toLowerCase().includes(q);
      const matchKeyTakeaways = chapter.keyTakeaways.some((t) => t.toLowerCase().includes(q));
      return matchTitle || matchNumber || matchTeaser || matchKeyTakeaways;
    }

    return true;
  });

  return (
    <div className="min-h-[calc(100vh-70px)] bg-[#050811] text-[#F0F2F5] py-8 sm:py-12 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Title Section */}
        <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/10 pb-6">
          <div>
            <div className="flex items-center space-x-2 text-[#FF6347] text-xs font-bold uppercase tracking-widest mb-1 font-mono">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Sumário Geral Completo</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-display">
              Os 34 Capítulos da Alavancagem
            </h1>
            <p className="text-white/60 text-sm sm:text-base mt-1 max-w-2xl">
              Navegue pelos módulos estratégicos, estude casos práticos e acompanhe seu progresso de leitura.
            </p>
          </div>

          {/* Quick Counter */}
          <div className="flex items-center space-x-4 bg-white/5 border border-white/10 p-3 rounded-lg">
            <div className="text-center">
              <span className="block text-lg font-bold font-mono text-[#FF007F]">{completedIds.length}</span>
              <span className="text-[10px] uppercase text-white/50">Lidos</span>
            </div>
            <div className="h-8 w-[1px] bg-white/10" />
            <div className="text-center">
              <span className="block text-lg font-bold font-mono text-[#FF6347]">{bookmarkedIds.length}</span>
              <span className="text-[10px] uppercase text-white/50">Salvos</span>
            </div>
            <div className="h-8 w-[1px] bg-white/10" />
            <div className="text-center">
              <span className="block text-lg font-bold font-mono text-[#E0C9A6]">{chapters.length}</span>
              <span className="text-[10px] uppercase text-white/50">Total</span>
            </div>
          </div>
        </div>

        {/* Search & Category Filter Bar */}
        <div className="mb-8 space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-white/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar por título, termo (ex: ágio, lance embutido, caminhão, tributação)..."
                className="w-full bg-white/5 border border-white/10 rounded-lg pl-10 pr-4 py-2.5 text-sm text-white placeholder-white/40 focus:outline-none focus:border-[#FF007F] focus:ring-1 focus:ring-[#FF007F] transition-all"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-white/40 hover:text-white"
                >
                  Limpar
                </button>
              )}
            </div>

            {/* Status Filter Buttons */}
            <div className="flex items-center space-x-1 border border-white/10 rounded-lg p-1 bg-white/5 overflow-x-auto text-xs font-mono">
              <button
                onClick={() => setFilterMode('all')}
                className={`px-3 py-1.5 rounded transition-colors whitespace-nowrap ${filterMode === 'all' ? 'bg-[#FF007F] text-white font-bold' : 'text-white/60 hover:text-white'}`}
              >
                Todos ({chapters.length})
              </button>
              <button
                onClick={() => setFilterMode('completed')}
                className={`px-3 py-1.5 rounded transition-colors whitespace-nowrap ${filterMode === 'completed' ? 'bg-emerald-600 text-white font-bold' : 'text-white/60 hover:text-white'}`}
              >
                Lidos ({completedIds.length})
              </button>
              <button
                onClick={() => setFilterMode('bookmarked')}
                className={`px-3 py-1.5 rounded transition-colors whitespace-nowrap ${filterMode === 'bookmarked' ? 'bg-[#FF6347] text-white font-bold' : 'text-white/60 hover:text-white'}`}
              >
                Salvos ({bookmarkedIds.length})
              </button>
              <button
                onClick={() => setFilterMode('unread')}
                className={`px-3 py-1.5 rounded transition-colors whitespace-nowrap ${filterMode === 'unread' ? 'bg-white/20 text-white font-bold' : 'text-white/60 hover:text-white'}`}
              >
                Não Lidos ({chapters.length - completedIds.length})
              </button>
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-3 py-1.5 text-xs rounded-full border transition-all whitespace-nowrap font-medium ${
                selectedCategory === 'all'
                  ? 'bg-white/15 border-white text-white shadow-sm'
                  : 'border-white/10 text-white/60 hover:text-white hover:border-white/30'
              }`}
            >
              Todas as Categorias
            </button>
            {categoryDefinitions.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3 py-1.5 text-xs rounded-full border transition-all whitespace-nowrap flex items-center space-x-1.5 ${
                  selectedCategory === cat.id
                    ? 'border-[#FF007F] bg-[#FF007F]/20 text-[#FF007F] font-semibold'
                    : 'border-white/10 text-white/60 hover:text-white hover:border-white/30'
                }`}
              >
                <span>{cat.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Chapters Grid Display */}
        {filteredChapters.length === 0 ? (
          <div className="text-center py-16 bg-white/5 border border-white/10 rounded-lg p-8">
            <BookOpen className="w-12 h-12 text-white/30 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-white mb-1">Nenhum capítulo encontrado</h3>
            <p className="text-sm text-white/50 max-w-md mx-auto">
              Nenhum resultado corresponde à busca "{searchQuery}" com os filtros aplicados.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
                setFilterMode('all');
              }}
              className="mt-4 px-4 py-2 bg-[#FF007F] text-white text-xs font-bold uppercase tracking-wider rounded"
            >
              Limpar Todos os Filtros
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {filteredChapters.map((chapter) => {
              const isCompleted = completedIds.includes(chapter.id);
              const isBookmarked = bookmarkedIds.includes(chapter.id);
              const categoryObj = categoryDefinitions.find((c) => c.id === chapter.category);

              return (
                <div
                  key={chapter.id}
                  onClick={() => onSelectChapter(chapter.id)}
                  className="bg-gradient-to-b from-[#0A0F1E] to-[#050811] border border-white/10 hover:border-[#FF007F]/60 rounded-lg p-5 sm:p-6 transition-all duration-300 hover:scale-[1.01] hover:shadow-xl hover:shadow-[#FF007F]/10 cursor-pointer flex flex-col justify-between group relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-28 h-28 bg-gradient-to-bl from-white/5 to-transparent pointer-events-none group-hover:from-[#FF007F]/10 transition-colors" />

                  {/* Top Bar inside card */}
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-mono text-xs font-bold text-[#FF6347] bg-[#FF6347]/10 border border-[#FF6347]/30 px-2 py-0.5 rounded">
                        {chapter.numberFormatted}
                      </span>
                      
                      <div className="flex items-center space-x-2">
                        {isBookmarked && (
                          <Bookmark className="w-3.5 h-3.5 text-[#FF007F] fill-[#FF007F]" />
                        )}
                        {isCompleted && (
                          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                        )}
                        <span className="text-[11px] font-mono text-white/40 flex items-center gap-1">
                          <Clock className="w-3 h-3 text-[#E0C9A6]" />
                          {chapter.readTimeMinutes} min
                        </span>
                      </div>
                    </div>

                    <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-[#FF007F] transition-colors leading-snug mb-2 font-display">
                      {chapter.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-white/60 line-clamp-3 leading-relaxed mb-4">
                      {chapter.teaser}
                    </p>
                  </div>

                  {/* Card Bottom Meta */}
                  <div className="pt-4 border-t border-white/5 flex items-center justify-between text-xs">
                    <span className="text-[10px] uppercase font-mono tracking-wider text-[#E0C9A6]">
                      {categoryObj?.name.split(':')[0]}
                    </span>

                    <span className="flex items-center space-x-1 font-semibold text-[#FF007F] group-hover:translate-x-1 transition-transform">
                      <span className="text-[11px] uppercase tracking-wider">Ler</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
