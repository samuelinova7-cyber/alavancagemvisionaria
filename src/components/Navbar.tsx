import React from 'react';
import { BookOpen, Calculator, CheckSquare, User, Search, Bookmark, Sparkles, MessageCircle } from 'lucide-react';

interface NavbarProps {
  activeTab: 'home' | 'chapters' | 'calculator' | 'checklist' | 'author';
  setActiveTab: (tab: 'home' | 'chapters' | 'calculator' | 'checklist' | 'author') => void;
  onOpenSearch: () => void;
  bookmarkedCount: number;
  completedCount: number;
  totalChapters: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  onOpenSearch,
  bookmarkedCount,
  completedCount,
  totalChapters,
}) => {
  const progressPercent = Math.round((completedCount / totalChapters) * 100);

  return (
    <header className="sticky top-0 z-50 h-[70px] border-b border-white/10 bg-[#050811]/90 backdrop-blur-md px-4 sm:px-8 flex items-center justify-between transition-all duration-300">
      {/* Brand / Author Identifier */}
      <div 
        onClick={() => setActiveTab('home')}
        className="flex items-center space-x-3 cursor-pointer group select-none"
      >
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#FF007F] via-[#FF6B35] to-[#D4A373] p-[2px] shadow-lg shadow-[#FF007F]/25 group-hover:scale-105 transition-transform duration-300 shrink-0 overflow-hidden">
          <img
            src="https://res.cloudinary.com/vje6jqtb/image/upload/v1787790299/WhatsApp_Image_2026-08-26_at_9.24.17_PM.jpg"
            alt="Samuel Shepard Fragoso Logo"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-top rounded-full"
          />
        </div>
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-xs sm:text-sm font-bold tracking-[0.18em] uppercase text-[#F0F2F5] group-hover:text-[#FF007F] transition-colors">
              Samuel Shepard Fragoso
            </span>
          </div>
          <p className="text-[10px] uppercase tracking-widest text-[#FF6B35] font-semibold hidden sm:block font-mono">
            Método Alavancagem Visionária
          </p>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="hidden md:flex items-center space-x-6 text-[11px] uppercase tracking-widest font-semibold">
        <button
          onClick={() => setActiveTab('home')}
          className={`transition-colors relative py-1 ${
            activeTab === 'home' ? 'text-[#FF007F]' : 'text-white/60 hover:text-white'
          }`}
        >
          Início
          {activeTab === 'home' && (
            <span className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-[#FF007F] to-[#FF6B35]" />
          )}
        </button>

        <button
          onClick={() => setActiveTab('chapters')}
          className={`flex items-center space-x-1.5 transition-colors relative py-1 ${
            activeTab === 'chapters' ? 'text-[#FF007F]' : 'text-white/60 hover:text-white'
          }`}
        >
          <BookOpen className="w-3.5 h-3.5" />
          <span>34 Capítulos</span>
          {activeTab === 'chapters' && (
            <span className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-[#FF007F] to-[#FF6B35]" />
          )}
        </button>

        <button
          onClick={() => setActiveTab('calculator')}
          className={`flex items-center space-x-1.5 transition-colors relative py-1 ${
            activeTab === 'calculator' ? 'text-[#FF007F]' : 'text-white/60 hover:text-white'
          }`}
        >
          <Calculator className="w-3.5 h-3.5 text-[#FF6B35]" />
          <span>Calculadora de Ágio</span>
          {activeTab === 'calculator' && (
            <span className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-[#FF007F] to-[#FF6B35]" />
          )}
        </button>

        <button
          onClick={() => setActiveTab('checklist')}
          className={`flex items-center space-x-1.5 transition-colors relative py-1 ${
            activeTab === 'checklist' ? 'text-[#FF007F]' : 'text-white/60 hover:text-white'
          }`}
        >
          <CheckSquare className="w-3.5 h-3.5 text-[#D4A373]" />
          <span>Checklist</span>
          {activeTab === 'checklist' && (
            <span className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-[#FF007F] to-[#FF6B35]" />
          )}
        </button>

        <button
          onClick={() => setActiveTab('author')}
          className={`flex items-center space-x-1.5 transition-colors relative py-1 ${
            activeTab === 'author' ? 'text-[#FF007F]' : 'text-white/60 hover:text-white'
          }`}
        >
          <User className="w-3.5 h-3.5" />
          <span>O Autor</span>
          {activeTab === 'author' && (
            <span className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-[#FF007F] to-[#FF6B35]" />
          )}
        </button>
      </nav>

      {/* Right Controls: Quick Search & Reading Progress */}
      <div className="flex items-center space-x-2 sm:space-x-3">
        {/* WhatsApp Author Consultation */}
        <a
          href="https://wa.me/5541998009320?text=Ol%C3%A1%20Samuel,%20estou%20no%20app%20Alavancagem%20Vision%C3%A1ria%20e%20gostaria%20de%20uma%20consultoria%20estrat%C3%A9gica."
          target="_blank"
          rel="noopener noreferrer"
          className="hidden sm:flex items-center space-x-1.5 px-2.5 py-1.5 rounded bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 hover:bg-emerald-500 hover:text-[#050811] transition-all text-xs font-mono font-bold"
          title="WhatsApp Samuel Fragoso: (41) 99800-9320"
        >
          <MessageCircle className="w-3.5 h-3.5" />
          <span className="hidden xl:inline">WhatsApp (41) 99800-9320</span>
          <span className="xl:hidden">WhatsApp</span>
        </a>

        <button
          onClick={onOpenSearch}
          className="flex items-center space-x-2 px-3 py-1.5 rounded bg-white/5 border border-white/10 text-white/70 hover:text-white hover:border-[#FF007F]/40 hover:bg-white/10 transition-all text-xs"
          title="Pesquisar capítulos ou termos"
        >
          <Search className="w-3.5 h-3.5 text-[#FF6B35]" />
          <span className="hidden lg:inline text-[11px] font-mono">Buscar...</span>
          <kbd className="hidden lg:inline px-1 py-0.5 text-[9px] bg-white/10 rounded font-mono text-white/50">⌘K</kbd>
        </button>

        {/* Reading Progress Indicator */}
        <div className="hidden sm:flex items-center space-x-2 pl-2 border-l border-white/10">
          <div className="flex flex-col items-end">
            <span className="text-[10px] uppercase font-mono text-white/50">Progresso</span>
            <span className="text-xs font-mono font-bold text-[#FF007F]">{progressPercent}%</span>
          </div>
          <div className="w-12 h-1.5 bg-white/10 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-[#FF007F] to-[#FF6B35] transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Bookmarked Counter */}
        {bookmarkedCount > 0 && (
          <div className="flex items-center space-x-1 px-2 py-1 bg-[#FF007F]/10 border border-[#FF007F]/30 rounded text-[11px] font-mono text-[#FF007F]">
            <Bookmark className="w-3 h-3 fill-current" />
            <span>{bookmarkedCount}</span>
          </div>
        )}
      </div>
    </header>
  );
};
