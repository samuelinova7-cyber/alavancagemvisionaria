import React, { useState } from 'react';
import { Chapter } from '../types';
import { 
  ChevronLeft, 
  ChevronRight, 
  Bookmark, 
  CheckCircle2, 
  Share2, 
  Printer, 
  Clock, 
  Sparkles, 
  Lightbulb, 
  Target, 
  Info, 
  AlertTriangle, 
  Scale, 
  ArrowLeft,
  Volume2,
  VolumeX,
  MessageCircle,
  ShieldCheck,
  Send
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface ChapterReaderProps {
  chapter: Chapter;
  totalChapters: number;
  onNextChapter: () => void;
  onPrevChapter: () => void;
  onBackToList: () => void;
  isBookmarked: boolean;
  isCompleted: boolean;
  onToggleBookmark: (id: number) => void;
  onToggleComplete: (id: number) => void;
}

export const ChapterReader: React.FC<ChapterReaderProps> = ({
  chapter,
  totalChapters,
  onNextChapter,
  onPrevChapter,
  onBackToList,
  isBookmarked,
  isCompleted,
  onToggleBookmark,
  onToggleComplete,
}) => {
  const [fontSize, setFontSize] = useState<'sm' | 'base' | 'lg' | 'xl'>('base');
  const [isReadingAloud, setIsReadingAloud] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);

  const fontSizeClasses = {
    sm: 'text-sm leading-relaxed',
    base: 'text-base leading-relaxed',
    lg: 'text-lg leading-loose',
    xl: 'text-xl leading-loose',
  };

  const handleComplete = () => {
    onToggleComplete(chapter.id);
    if (!isCompleted) {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.7 },
        colors: ['#FF007F', '#FF6B35', '#D4A373', '#FFFFFF']
      });
    }
  };

  const handleShare = () => {
    const text = `Estou lendo o ${chapter.numberFormatted}: ${chapter.title} do E-book Alavancagem Visionária por Samuel Shepard Fragoso!`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setCopiedMessage(true);
      setTimeout(() => setCopiedMessage(false), 2500);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const toggleSpeech = () => {
    if (!('speechSynthesis' in window)) return;
    
    if (isReadingAloud) {
      window.speechSynthesis.cancel();
      setIsReadingAloud(false);
    } else {
      window.speechSynthesis.cancel();
      const allText = `${chapter.numberFormatted}: ${chapter.title}. ${chapter.teaser}. ` + 
        chapter.sections.map(s => `${s.subtitle || ''}. ${s.paragraphs.join(' ')}`).join(' ');
      const utterance = new SpeechSynthesisUtterance(allText);
      utterance.lang = 'pt-BR';
      utterance.rate = 1.0;
      utterance.onend = () => setIsReadingAloud(false);
      utterance.onerror = () => setIsReadingAloud(false);
      window.speechSynthesis.speak(utterance);
      setIsReadingAloud(true);
    }
  };

  const chapterWhatsappUrl = `https://wa.me/5541998009320?text=${encodeURIComponent(`Olá Samuel! Estou lendo o ${chapter.numberFormatted}: "${chapter.title}" do livro Alavancagem Visionária e gostaria de tirar dúvidas e consultar estratégias para o meu caso.`)}`;

  return (
    <div className="min-h-[calc(100vh-70px)] bg-[#050811] text-[#F0F2F5] pb-24 relative">
      {/* Top Floating Control Bar */}
      <div className="sticky top-[70px] z-40 bg-[#050811]/95 backdrop-blur-md border-b border-white/10 px-4 sm:px-8 py-3 flex items-center justify-between no-print">
        <button
          onClick={onBackToList}
          className="flex items-center space-x-2 text-xs uppercase tracking-widest text-white/70 hover:text-[#FF007F] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="hidden sm:inline">Voltar ao Índice</span>
        </button>

        <div className="flex items-center space-x-2 font-mono text-xs text-white/50">
          <span className="text-[#FF6B35] font-bold">{chapter.numberFormatted}</span>
          <span>de 34</span>
        </div>

        {/* Reader Customization & Utility Tools */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          {/* Direct WhatsApp Consultation button in top bar */}
          <a
            href={chapterWhatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/20 border border-emerald-500/40 hover:bg-emerald-500 text-emerald-300 hover:text-[#050811] text-xs font-bold transition-all font-mono"
            title="Consultar com Samuel no WhatsApp: (41) 99800-9320"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>Consultar no WhatsApp</span>
          </a>

          {/* Text to speech */}
          <button
            onClick={toggleSpeech}
            className={`p-1.5 rounded border transition-colors ${
              isReadingAloud 
                ? 'bg-[#FF007F]/20 border-[#FF007F] text-[#FF007F]' 
                : 'border-white/10 hover:border-white/30 text-white/70'
            }`}
            title={isReadingAloud ? 'Pausar leitura de voz' : 'Ouvir capítulo'}
          >
            {isReadingAloud ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>

          {/* Font Sizer */}
          <div className="hidden sm:flex items-center space-x-1 border border-white/10 rounded px-1 py-0.5 bg-white/5">
            <button
              onClick={() => setFontSize('sm')}
              className={`px-1.5 py-0.5 text-[10px] font-mono rounded ${fontSize === 'sm' ? 'bg-[#FF007F] text-white' : 'text-white/60 hover:text-white'}`}
            >
              A-
            </button>
            <button
              onClick={() => setFontSize('base')}
              className={`px-1.5 py-0.5 text-xs font-mono rounded ${fontSize === 'base' ? 'bg-[#FF007F] text-white' : 'text-white/60 hover:text-white'}`}
            >
              A
            </button>
            <button
              onClick={() => setFontSize('lg')}
              className={`px-1.5 py-0.5 text-sm font-mono rounded ${fontSize === 'lg' ? 'bg-[#FF007F] text-white' : 'text-white/60 hover:text-white'}`}
            >
              A+
            </button>
          </div>

          {/* Bookmark Button */}
          <button
            onClick={() => onToggleBookmark(chapter.id)}
            className={`p-1.5 rounded border transition-all ${
              isBookmarked
                ? 'bg-[#FF007F]/20 border-[#FF007F] text-[#FF007F]'
                : 'border-white/10 hover:border-white/30 text-white/70'
            }`}
            title={isBookmarked ? 'Remover dos favoritos' : 'Favoritar capítulo'}
          >
            <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
          </button>

          {/* Mark Complete */}
          <button
            onClick={handleComplete}
            className={`flex items-center space-x-1.5 px-2.5 sm:px-3 py-1.5 rounded border text-xs font-semibold transition-all ${
              isCompleted
                ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-400'
                : 'bg-white/5 border-white/10 hover:border-emerald-500/40 text-white/80 hover:text-emerald-300'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{isCompleted ? 'Concluído' : 'Marcar Lido'}</span>
          </button>

          {/* Share */}
          <button
            onClick={handleShare}
            className="p-1.5 rounded border border-white/10 hover:border-white/30 text-white/70 transition-colors relative"
            title="Compartilhar"
          >
            <Share2 className="w-4 h-4" />
            {copiedMessage && (
              <span className="absolute -bottom-8 right-0 text-[10px] bg-[#FF007F] text-white px-2 py-0.5 rounded shadow whitespace-nowrap">
                Copiado!
              </span>
            )}
          </button>

          {/* Print / Export */}
          <button
            onClick={handlePrint}
            className="p-1.5 rounded border border-white/10 hover:border-white/30 text-white/70 transition-colors hidden sm:block"
            title="Imprimir / Salvar PDF"
          >
            <Printer className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Chapter Content Body */}
      <main className="max-w-4xl mx-auto px-4 sm:px-8 py-8 sm:py-12 chapter-container">
        
        {/* Chapter Header Card with Synthwave Framing */}
        <header className="mb-10 p-6 sm:p-10 rounded-lg bg-gradient-to-b from-[#0A0F1E] to-[#050811] border border-white/10 relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#FF007F] blur-[140px] opacity-10 pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-[#FF6347] blur-[120px] opacity-10 pointer-events-none" />
          
          <div className="flex items-center space-x-3 mb-4">
            <span className="px-3 py-1 bg-[#FF007F]/20 border border-[#FF007F]/50 text-[#FF007F] font-mono text-xs font-bold rounded-sm tracking-wider">
              {chapter.numberFormatted}
            </span>
            <span className="text-white/40 font-mono text-xs flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-[#FF6347]" />
              {chapter.readTimeMinutes} min de leitura
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight mb-4 font-display">
            {chapter.title}
          </h1>

          <p className="text-base sm:text-lg text-white/80 font-light leading-relaxed border-l-2 border-[#FF6347] pl-4 italic">
            {chapter.teaser}
          </p>

          {/* Inspirational Quote if Present */}
          {chapter.quote && (
            <div className="mt-6 p-4 rounded bg-white/5 border border-white/10 flex items-start space-x-3">
              <Sparkles className="w-5 h-5 text-[#E0C9A6] shrink-0 mt-0.5" />
              <div>
                <p className="text-sm italic text-[#E0C9A6] leading-relaxed">
                  "{chapter.quote.text}"
                </p>
                <p className="text-[11px] uppercase tracking-wider text-white/50 mt-1 font-semibold">
                  — {chapter.quote.author}
                </p>
              </div>
            </div>
          )}
        </header>

        {/* Content Sections */}
        <div className={`space-y-10 text-white/90 ${fontSizeClasses[fontSize]}`}>
          {chapter.sections.map((section, idx) => (
            <section key={idx} className="space-y-5">
              {section.subtitle && (
                <div className="flex items-center space-x-3 pt-4 border-t border-white/10">
                  <div className="w-2 h-2 rounded-full bg-[#FF007F]" />
                  <h2 className="text-xl sm:text-2xl font-bold text-white tracking-wide font-display">
                    {section.subtitle}
                  </h2>
                </div>
              )}

              {/* Paragraphs */}
              {section.paragraphs.map((p, pIdx) => (
                <p key={pIdx} className="leading-relaxed text-slate-200">
                  {p}
                </p>
              ))}

              {/* Formula Card if present */}
              {section.formula && (
                <div className="my-6 p-6 rounded-lg bg-[#0A0F1E] border border-[#FF007F]/40 shadow-lg shadow-[#FF007F]/10">
                  <div className="flex items-center space-x-2 text-[#FF007F] text-xs font-bold uppercase tracking-wider mb-2">
                    <Scale className="w-4 h-4" />
                    <span>{section.formula.title}</span>
                  </div>
                  <div className="p-3 bg-black/40 rounded border border-white/10 font-mono text-base sm:text-lg text-emerald-400 font-bold text-center tracking-wide mb-3">
                    {section.formula.expression}
                  </div>
                  <p className="text-xs sm:text-sm text-white/70 mb-2">
                    {section.formula.description}
                  </p>
                  <div className="p-3 bg-white/5 rounded text-xs font-mono text-[#E0C9A6]">
                    <strong>Exemplo Prático:</strong> {section.formula.example}
                  </div>
                </div>
              )}

              {/* Data Table if present */}
              {section.table && (
                <div className="my-6 overflow-x-auto rounded-lg border border-white/10 bg-[#0A0F1E]/60 shadow-xl">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead className="bg-[#050811] text-white border-b border-white/10 uppercase tracking-wider font-mono text-[11px]">
                      <tr>
                        {section.table.headers.map((h, hIdx) => (
                          <th key={hIdx} className="p-3.5 font-bold text-[#FF6347]">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5 font-mono">
                      {section.table.rows.map((row, rIdx) => (
                        <tr key={rIdx} className="hover:bg-white/5 transition-colors">
                          {row.map((cell, cIdx) => (
                            <td 
                              key={cIdx} 
                              className={`p-3.5 ${cIdx === 0 ? 'font-bold text-white' : 'text-slate-300'}`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {section.table.caption && (
                    <div className="p-2.5 text-[11px] text-white/40 text-center font-mono border-t border-white/5">
                      {section.table.caption}
                    </div>
                  )}
                </div>
              )}

              {/* Callout Box Variants */}
              {section.callout && (
                <div className={`my-6 p-5 sm:p-6 rounded-lg border relative overflow-hidden ${
                  section.callout.type === 'visionario'
                    ? 'bg-gradient-to-r from-[#FF007F]/15 via-[#0A0F1E] to-[#0A0F1E] border-[#FF007F]/50 shadow-lg shadow-[#FF007F]/15'
                    : section.callout.type === 'alerta-sunset'
                    ? 'bg-gradient-to-r from-[#FF6347]/15 via-[#0A0F1E] to-[#0A0F1E] border-[#FF6347]/50 shadow-lg shadow-[#FF6347]/15'
                    : section.callout.type === 'mercado-sand'
                    ? 'bg-gradient-to-r from-[#D4A373]/15 via-[#0A0F1E] to-[#0A0F1E] border-[#D4A373]/50 shadow-lg shadow-[#D4A373]/15'
                    : section.callout.type === 'regulacao-blue'
                    ? 'bg-gradient-to-r from-cyan-500/15 via-[#0A0F1E] to-[#0A0F1E] border-cyan-500/50 shadow-lg shadow-cyan-500/15'
                    : 'bg-white/5 border-white/15'
                }`}>
                  <div className="flex items-center space-x-2.5 mb-2">
                    {section.callout.type === 'visionario' && <Sparkles className="w-5 h-5 text-[#FF007F]" />}
                    {section.callout.type === 'alerta-sunset' && <AlertTriangle className="w-5 h-5 text-[#FF6347]" />}
                    {section.callout.type === 'mercado-sand' && <Lightbulb className="w-5 h-5 text-[#D4A373]" />}
                    {section.callout.type === 'regulacao-blue' && <Info className="w-5 h-5 text-cyan-400" />}
                    {section.callout.type === 'estudo-caso' && <Target className="w-5 h-5 text-emerald-400" />}
                    
                    <h3 className="font-bold text-sm sm:text-base uppercase tracking-wider text-white font-display">
                      {section.callout.title}
                    </h3>
                  </div>

                  <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                    {section.callout.content}
                  </p>

                  {section.callout.highlightText && (
                    <div className="mt-3 pt-3 border-t border-white/10 text-xs font-mono font-bold text-[#E0C9A6]">
                      ★ {section.callout.highlightText}
                    </div>
                  )}
                </div>
              )}

              {/* Bullet Points */}
              {section.bullets && (
                <ul className="space-y-2.5 my-4">
                  {section.bullets.map((b, bIdx) => (
                    <li key={bIdx} className="flex items-start space-x-3 text-sm sm:text-base">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#FF6347] shrink-0 mt-2" />
                      <span className="text-slate-200">{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        {/* Chapter Takeaways & Practical Action Step */}
        <div className="mt-12 pt-8 border-t-2 border-white/10 space-y-6">
          <div className="p-6 rounded-lg bg-[#0A0F1E] border border-white/10">
            <h3 className="text-sm font-bold uppercase tracking-widest text-[#FF007F] flex items-center gap-2 mb-4 font-mono">
              <CheckCircle2 className="w-4 h-4" />
              Pontos-Chave do Capítulo
            </h3>
            <ul className="space-y-2.5">
              {chapter.keyTakeaways.map((takeaway, tIdx) => (
                <li key={tIdx} className="flex items-start space-x-3 text-xs sm:text-sm text-slate-300">
                  <span className="text-[#FF6347] font-bold font-mono">✓</span>
                  <span>{takeaway}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Action Step Banner */}
          <div className="p-6 rounded-lg bg-gradient-to-r from-[#FF6347]/20 via-[#0A0F1E] to-[#FF007F]/20 border border-[#FF6347]/40 flex items-start space-x-4">
            <div className="p-2.5 rounded bg-[#FF6347] text-white shrink-0 shadow-md">
              <Target className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs uppercase tracking-widest font-bold text-[#E0C9A6] font-mono">
                Plano de Ação Imediato
              </h4>
              <p className="text-sm sm:text-base text-white font-medium mt-1">
                {chapter.actionStep}
              </p>
            </div>
          </div>

          {/* Direct WhatsApp Consultation Card for This Chapter */}
          <div className="p-6 sm:p-7 rounded-xl bg-gradient-to-br from-[#070B19] via-[#0A0F1E] to-emerald-950/30 border-2 border-emerald-500/50 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 blur-[100px] pointer-events-none" />
            
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
              <div className="flex items-start space-x-4">
                {/* Author Thumbnail Photo */}
                <div className="hidden sm:block shrink-0 w-16 h-16 rounded-xl bg-gradient-to-br from-[#FF007F] via-[#FF6347] to-[#D4A373] p-[2px] shadow-lg shadow-[#FF007F]/20 overflow-hidden">
                  <img
                    src="https://res.cloudinary.com/vje6jqtb/image/upload/v1787790299/WhatsApp_Image_2026-08-26_at_9.24.17_PM.jpg"
                    alt="Samuel Shepard Fragoso"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top rounded-[10px]"
                  />
                </div>

                <div className="space-y-2 max-w-xl">
                  <div className="flex items-center space-x-2 text-emerald-400 font-mono text-xs font-bold uppercase tracking-wider">
                    <ShieldCheck className="w-4 h-4" />
                    <span>Consultoria Prática Direta do {chapter.numberFormatted}</span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-white font-display">
                    Quer aplicar a estratégia do {chapter.numberFormatted} no seu caso?
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Tire dúvidas sobre este capítulo, simule seu potencial de alavancagem ou valide sua cota diretamente no WhatsApp com o autor <strong className="text-white">Samuel Shepard Fragoso</strong>.
                  </p>

                  <div className="flex items-center space-x-3 pt-1">
                    <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded border border-emerald-500/30">
                      WhatsApp: (41) 99800-9320
                    </span>
                    <span className="text-[11px] text-white/50 font-mono">
                      Resposta direta e personalizada
                    </span>
                  </div>
                </div>
              </div>

              <div className="shrink-0">
                <a
                  href={chapterWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-6 py-3.5 bg-emerald-500 hover:bg-emerald-400 text-[#050811] font-extrabold text-xs sm:text-sm uppercase tracking-wider rounded-lg shadow-xl shadow-emerald-500/25 flex items-center justify-center gap-2.5 transition-all hover:scale-105"
                >
                  <MessageCircle className="w-5 h-5 fill-[#050811]" />
                  <span>Consultar no WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Chapter Navigation Bar */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 no-print">
          <button
            onClick={onPrevChapter}
            disabled={chapter.id === 1}
            className={`w-full sm:w-auto px-5 py-3 rounded border text-xs uppercase tracking-widest font-bold flex items-center justify-center space-x-2 transition-all ${
              chapter.id === 1
                ? 'opacity-30 border-white/10 cursor-not-allowed text-white/40'
                : 'border-white/20 hover:border-[#FF6347] text-white hover:text-[#FF6347] bg-white/5 hover:bg-white/10'
            }`}
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Capítulo Anterior</span>
          </button>

          <button
            onClick={handleComplete}
            className={`w-full sm:w-auto px-6 py-3 rounded font-bold text-xs uppercase tracking-widest transition-all ${
              isCompleted
                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/50'
                : 'bg-[#FF007F] text-white hover:bg-[#d000d0] shadow-lg shadow-[#FF007F]/20'
            }`}
          >
            {isCompleted ? '✓ Capítulo Concluído' : 'Marcar como Lido'}
          </button>

          <button
            onClick={onNextChapter}
            disabled={chapter.id === totalChapters}
            className={`w-full sm:w-auto px-5 py-3 rounded border text-xs uppercase tracking-widest font-bold flex items-center justify-center space-x-2 transition-all ${
              chapter.id === totalChapters
                ? 'opacity-30 border-white/10 cursor-not-allowed text-white/40'
                : 'border-white/20 hover:border-[#FF007F] text-white hover:text-[#FF007F] bg-white/5 hover:bg-white/10'
            }`}
          >
            <span>Próximo Capítulo</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

      </main>

      {/* Floating WhatsApp Action Button */}
      <a
        href={chapterWhatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-20 md:bottom-8 right-4 md:right-8 z-40 bg-emerald-500 hover:bg-emerald-400 text-[#050811] px-4 py-3 rounded-full shadow-2xl shadow-emerald-500/40 border-2 border-white/20 flex items-center space-x-2 font-mono text-xs font-extrabold hover:scale-105 transition-all no-print group"
        title="Consultar com Samuel no WhatsApp: (41) 99800-9320"
      >
        <MessageCircle className="w-5 h-5 fill-[#050811]" />
        <span className="hidden sm:inline">WhatsApp (41) 99800-9320</span>
        <span className="sm:hidden">Consultar</span>
      </a>
    </div>
  );
};
