import React, { useState, useEffect } from 'react';
import { allChapters } from './data/chaptersData';
import { Navbar } from './components/Navbar';
import { HeroCover } from './components/HeroCover';
import { ChapterReader } from './components/ChapterReader';
import { ChapterIndexView } from './components/ChapterIndexView';
import { FinancialCalculator } from './components/FinancialCalculator';
import { ChecklistViewer } from './components/ChecklistViewer';
import { AuthorView } from './components/AuthorView';
import { SearchModal } from './components/SearchModal';
import { BookOpen, Calculator, CheckSquare, User, Home } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'chapters' | 'calculator' | 'checklist' | 'author'>('home');
  const [selectedChapterId, setSelectedChapterId] = useState<number | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Persistence for bookmarks and completed chapters
  const [bookmarkedIds, setBookmarkedIds] = useState<number[]>(() => {
    const saved = localStorage.getItem('visionaria_bookmarks');
    return saved ? JSON.parse(saved) : [];
  });

  const [completedIds, setCompletedIds] = useState<number[]>(() => {
    const saved = localStorage.getItem('visionaria_completed');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('visionaria_bookmarks', JSON.stringify(bookmarkedIds));
  }, [bookmarkedIds]);

  useEffect(() => {
    localStorage.setItem('visionaria_completed', JSON.stringify(completedIds));
  }, [completedIds]);

  // Global Keyboard shortcuts: ⌘K or Ctrl+K for search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleSelectChapter = (id: number) => {
    setSelectedChapterId(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToList = () => {
    setSelectedChapterId(null);
    setActiveTab('chapters');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNextChapter = () => {
    if (selectedChapterId && selectedChapterId < allChapters.length) {
      setSelectedChapterId(selectedChapterId + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrevChapter = () => {
    if (selectedChapterId && selectedChapterId > 1) {
      setSelectedChapterId(selectedChapterId - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleToggleBookmark = (id: number) => {
    if (bookmarkedIds.includes(id)) {
      setBookmarkedIds(bookmarkedIds.filter((item) => item !== id));
    } else {
      setBookmarkedIds([...bookmarkedIds, id]);
    }
  };

  const handleToggleComplete = (id: number) => {
    if (completedIds.includes(id)) {
      setCompletedIds(completedIds.filter((item) => item !== id));
    } else {
      setCompletedIds([...completedIds, id]);
    }
  };

  const currentChapter = selectedChapterId
    ? allChapters.find((c) => c.id === selectedChapterId) || allChapters[0]
    : null;

  return (
    <div className="min-h-screen bg-[#050811] text-[#F0F2F5] flex flex-col font-sans selection:bg-[#FF007F] selection:text-white">
      {/* Top Main Navigation (Hidden on Cover page for clean full-page cover view) */}
      {(selectedChapterId || activeTab !== 'home') && (
        <Navbar
          activeTab={selectedChapterId ? 'chapters' : activeTab}
          setActiveTab={(tab) => {
            setSelectedChapterId(null);
            setActiveTab(tab);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onOpenSearch={() => setIsSearchOpen(true)}
          bookmarkedCount={bookmarkedIds.length}
          completedCount={completedIds.length}
          totalChapters={allChapters.length}
        />
      )}

      {/* Main Content Body */}
      <div className="flex-1">
        {selectedChapterId && currentChapter ? (
          <ChapterReader
            chapter={currentChapter}
            totalChapters={allChapters.length}
            onNextChapter={handleNextChapter}
            onPrevChapter={handlePrevChapter}
            onBackToList={handleBackToList}
            isBookmarked={bookmarkedIds.includes(currentChapter.id)}
            isCompleted={completedIds.includes(currentChapter.id)}
            onToggleBookmark={handleToggleBookmark}
            onToggleComplete={handleToggleComplete}
          />
        ) : activeTab === 'home' ? (
          <HeroCover
            onStartReading={() => handleSelectChapter(1)}
            onSelectChapter={handleSelectChapter}
            onOpenCalculator={() => setActiveTab('calculator')}
            onViewAuthor={() => setActiveTab('author')}
            onOpenIndex={() => setActiveTab('chapters')}
            completedIds={completedIds}
            chapters={allChapters}
          />
        ) : activeTab === 'chapters' ? (
          <ChapterIndexView
            chapters={allChapters}
            onSelectChapter={handleSelectChapter}
            completedIds={completedIds}
            bookmarkedIds={bookmarkedIds}
          />
        ) : activeTab === 'calculator' ? (
          <FinancialCalculator />
        ) : activeTab === 'checklist' ? (
          <ChecklistViewer />
        ) : activeTab === 'author' ? (
          <AuthorView onStartReading={() => handleSelectChapter(1)} />
        ) : null}
      </div>

      {/* Global Search Modal */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        chapters={allChapters}
        onSelectChapter={handleSelectChapter}
      />

      {/* Mobile Bottom Navigation Bar */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full z-40 bg-[#070B19]/95 backdrop-blur-lg border-t border-white/10 flex items-center justify-around py-2 px-1 text-[10px] font-mono no-print">
        <button
          onClick={() => {
            setSelectedChapterId(null);
            setActiveTab('home');
          }}
          className={`flex flex-col items-center space-y-1 p-1.5 transition-colors ${
            !selectedChapterId && activeTab === 'home' ? 'text-[#FF007F] font-bold' : 'text-white/60'
          }`}
        >
          <Home className="w-4 h-4" />
          <span>Início</span>
        </button>

        <button
          onClick={() => {
            setSelectedChapterId(null);
            setActiveTab('chapters');
          }}
          className={`flex flex-col items-center space-y-1 p-1.5 transition-colors ${
            selectedChapterId || activeTab === 'chapters' ? 'text-[#FF007F] font-bold' : 'text-white/60'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>Capítulos</span>
        </button>

        <button
          onClick={() => {
            setSelectedChapterId(null);
            setActiveTab('calculator');
          }}
          className={`flex flex-col items-center space-y-1 p-1.5 transition-colors ${
            !selectedChapterId && activeTab === 'calculator' ? 'text-[#FF6347] font-bold' : 'text-white/60'
          }`}
        >
          <Calculator className="w-4 h-4" />
          <span>Ágio</span>
        </button>

        <button
          onClick={() => {
            setSelectedChapterId(null);
            setActiveTab('checklist');
          }}
          className={`flex flex-col items-center space-y-1 p-1.5 transition-colors ${
            !selectedChapterId && activeTab === 'checklist' ? 'text-[#D4A373] font-bold' : 'text-white/60'
          }`}
        >
          <CheckSquare className="w-4 h-4" />
          <span>Checklist</span>
        </button>

        <button
          onClick={() => {
            setSelectedChapterId(null);
            setActiveTab('author');
          }}
          className={`flex flex-col items-center space-y-1 p-1.5 transition-colors ${
            !selectedChapterId && activeTab === 'author' ? 'text-[#FF007F] font-bold' : 'text-white/60'
          }`}
        >
          <User className="w-4 h-4" />
          <span>Autor</span>
        </button>
      </nav>
    </div>
  );
}
